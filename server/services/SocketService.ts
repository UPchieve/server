import socketio, { Socket } from 'socket.io'
import * as SessionHoldsService from './SessionHoldsService'
import * as SessionOfferService from './SessionOfferService'
import { debounce, difference, intersection } from 'lodash'
import type { RemoteSocket } from 'socket.io'
import logger from '../logger'
import { Ulid, Uuid } from '../models/pgUtils'
import { getUnfulfilledSessions } from '../models/Session/queries'
import getSessionRoom from '../utils/get-session-room'
import { ProgressReport } from '../services/ProgressReportsService'
import { ProgressReportAnalysisTypes } from '../models/ProgressReports'
import * as SessionService from '../services/SessionService'
import { UserContactInfo } from '../models/User'
import { secondsInMs } from '../utils/time-utils'
import { toCurrentSessionPublic } from '../contracts/sessions.mappers'
import { SUBJECTS } from '../constants'
import { VolunteerPublicProfileInfoShared } from '../models/Volunteer/types'
import { SessionJoinError } from '../models/Errors'
import * as StudentRepo from '../models/Student/queries'
import * as SessionRepo from '../models/Session/queries'
import * as VolunteerRepo from '../models/Volunteer/queries'
import { isVolunteersShareOnlineStatusEnabled } from './FeatureFlagService'
import type { VolunteerStatus } from '../types/users'
import {
  SessionOfferClosedEvent,
  SessionOfferEvent,
} from '../types/socket-types'
import { CheckIn, LeaveQueueReason } from './SessionOfferService/types'
import type { SessionTranslationEvent } from './SessionTranslationService'

/**
 * This room receives broadcasts of unfulfilled sessions.
 * Only allowed for approved volunteers.
 */
export const APPROVED_VOLUNTEERS_ROOM = 'volunteers'
const SESSION_LIST_DEBOUNCE_MS = 250
const SESSION_LIST_MAX_WAIT_MS = 1000
const VOLUNTEER_STATUS_ROOM_PREFIX = 'coach-status:'

// TODO: Remove class wrapper.
class SocketService {
  private static instance: SocketService
  private io: socketio.Server
  private sessionListRun = 0
  private lastSentSessionListRun = 0

  private constructor(io: socketio.Server) {
    this.io = io
  }

  // Allow singleton use of SocketService
  static getInstance(io?: socketio.Server): SocketService {
    if (!SocketService.instance) {
      if (!io) throw new Error('SocketService has not been initialized')
      SocketService.instance = new SocketService(io)
    }
    return SocketService.instance
  }

  async joinSession(socket: Socket, user: UserContactInfo, sessionId: Uuid) {
    logger.info('Joining session', { userId: user.id, sessionId })
    try {
      await SessionService.ensureCanJoinSession(user, sessionId)
    } catch (error) {
      logger.error('User cannot join session', {
        userId: user.id,
        sessionId,
        err: JSON.stringify(error),
      })
      // A transient failure changes nothing: a concurrent join of this session
      // may have succeeded, and the client retries.
      if (error instanceof SessionJoinError) {
        // A recovered socket is restored into its old room before this join runs.
        await socket.leave(getSessionRoom(sessionId))
        // The client may have joined another session while this join was pending.
        if (socket.data.sessionId === sessionId) delete socket.data.sessionId
      }
      throw error
    }

    const sessionRoom = getSessionRoom(sessionId)
    logger.info('Got session room. Joining to the room now.', {
      sessionRoom,
      sessionId,
    })
    await socket.join(sessionRoom)
    socket.data.sessionId = sessionId

    /**
     * @NOTE we want to get the user joined to the session as quick as possible
     * so we purposely don't await here. they are fine to finish in the background
     */
    this.emitSessionChange(sessionId).catch((error: unknown) => {
      logger.error('Failed to emit session change after join', {
        userId: user.id,
        sessionRoom,
        err: error,
      })
    })
    this.emitSessionPresence(user.id, sessionRoom, true).catch(
      (error: unknown) => {
        logger.error('Failed to emit session presence after join', {
          userId: user.id,
          sessionRoom,
          err: error,
        })
      }
    )
  }

  async leaveSession(socket: Socket, user: UserContactInfo, sessionId: Uuid) {
    const sessionRoom = getSessionRoom(sessionId)
    await socket.leave(sessionRoom)
    delete socket.data.sessionId

    this.emitSessionPresence(user.id, sessionRoom, false).catch(
      (error: unknown) => {
        logger.error('Failed to emit session presence after leave', {
          userId: user.id,
          sessionRoom,
          err: error,
        })
      }
    )
  }

  async emitSessionPresence(
    userId: string,
    roomName: string,
    hasJoined: boolean
  ) {
    logger.info('Emitting session presence: Fetching sockets', {
      userId,
      roomName,
      hasJoined,
    })
    const sessionSocketIds = await this.getAllSocketIdsInRoom(roomName)
    const userSocketIds = await this.getAllSocketIdsInRoom(userId)
    logger.info('Emitting session presence: Got back sockets', {
      userId,
      roomName,
      hasJoined,
      userSocketIds,
      sessionSocketIds,
    })

    if (hasJoined) {
      // Emit to self if partner is connected to the session or not.
      // If there are any sockets in the session room that are not this user's,
      // we can assume the partner is in the room.
      const partnerSocketsInSession = difference(
        sessionSocketIds,
        userSocketIds
      )
      this.io
        .to(userId)
        .emit('sessions/partner:in-session', !!partnerSocketsInSession.length)
    }

    // Emit to partner whether in the room.
    // If there are any sockets in the session for this user, they are in
    // the room.
    const userSocketsInSession = intersection(sessionSocketIds, userSocketIds)
    this.io
      .to(roomName)
      .except(userId)
      .emit('sessions/partner:in-session', !!userSocketsInSession.length)
  }

  emitLeftQueue(userId: string, reason: LeaveQueueReason): void {
    this.io.to(userId).emit('queue:left', { reason })
  }

  emitJoinedQueue(userId: string, joinedAt: Date): void {
    this.io.to(userId).emit('queue:joined', { joinedAt })
  }

  emitCheckIn(userId: string, checkIn: CheckIn): void {
    this.io.to(userId).emit('queue:check-in', checkIn)
  }

  emitCheckedIn(userId: string): void {
    this.io.to(userId).emit('queue:checked-in')
  }

  // Sends a volunteer's updated shared info to the student in their session
  emitSharedInfo(
    sessionId: Ulid,
    volunteerId: Ulid,
    publicProfileStats: VolunteerPublicProfileInfoShared
  ): void {
    this.io
      .to(getSessionRoom(sessionId))
      .except(volunteerId)
      .emit('sessions/partner:public-profile-stats-updated', publicProfileStats)
  }

  private async broadcastSessionList(): Promise<void> {
    const run = ++this.sessionListRun
    const sessions = await SessionOfferService.withoutSessionsBeingOffered(
      await getUnfulfilledSessions()
    )
    const coachHoldEligibilities =
      await SessionHoldsService.getEligibleOnlineCoaches()
    const withHolds = []
    for (const session of sessions) {
      // Only the requested tutor can accept, so skip general tutor holds
      if (session.isExclusive) {
        withHolds.push({
          ...session,
          subject: session.subTopic,
          studentId: session.student.id,
          holds: [],
        })
        continue
      }
      const s = await SessionHoldsService.attachHoldData(
        {
          id: session.id,
          subject: session.subTopic as SUBJECTS,
          createdAt: session.createdAt,
          studentId: session.student.id,
        },
        coachHoldEligibilities
      )
      withHolds.push({
        ...session,
        ...s,
      })
    }
    // abort if a newer run emitted while we were awaiting data
    if (run < this.lastSentSessionListRun) return

    this.io.in(APPROVED_VOLUNTEERS_ROOM).emit('sessions', withHolds)
    this.lastSentSessionListRun = run
  }

  /**
   * Debounce calls to broadcastSessionList per subway server to prevent hammering
   * the db and rebuilding the list on every request. this should help when a bunch
   * of requests come in all at once (e.g. class presentations).
   *
   * Broadcasts at most once per SESSION_LIST_DEBOUNCE_MS and at least once per
   * SESSION_LIST_MAX_WAIT_MS per instance of subway
   */
  private updateSessionList = debounce(
    () => {
      // The rejection has no caller to propagate to once deferred, so it must
      // be swallowed here or it becomes an unhandled rejection.
      this.broadcastSessionList().catch((error: unknown) => {
        logger.error('Failed to broadcast session list', { err: error })
      })
    },
    SESSION_LIST_DEBOUNCE_MS,
    { maxWait: SESSION_LIST_MAX_WAIT_MS }
  )

  async emitSessionChange(sessionId: Ulid): Promise<void> {
    const session = await SessionService.getCurrentSessionById(sessionId)
    await SessionService.addVolunteerPublicProfileStatsTo(session)
    const sessionParticipants = [session.student.id]
    if (session.volunteer?.id) {
      sessionParticipants.push(session.volunteer.id)
      void this.notifyVolunteerPresenceStatusChanged(session.volunteer.id)
    }
    this.io
      .in(sessionParticipants)
      .timeout(secondsInMs(5))
      .emit('session-change', toCurrentSessionPublic(session))

    this.updateSessionList()
  }

  async emitTutorBotMessage(sessionId: Ulid, messageData: any): Promise<void> {
    const socketRoom = getSessionRoom(sessionId)
    this.io.in(socketRoom).emit('tutorBotConversationMessage', messageData)
  }

  emitSessionTranslation(translation: SessionTranslationEvent) {
    this.io
      .in(getSessionRoom(translation.sessionId))
      .emit('sessionTranslation', translation)
  }

  emitSessionOffer(volunteerId: Ulid, offer: SessionOfferEvent) {
    this.io.to(volunteerId).emit('session-offer', offer)
  }

  emitSessionOfferClosed(volunteerId: Ulid, closed: SessionOfferClosedEvent) {
    this.io.to(volunteerId).emit('session-offer:closed', closed)
  }

  async emitProgressReportProcessedToUser(
    userId: Ulid,
    data: {
      report: ProgressReport
      subject: string
      sessionId?: Ulid
      analysisType: ProgressReportAnalysisTypes
    }
  ) {
    this.io.to(userId).emit('progress-report:processed:overview', data)
  }

  async emitUserLiveMediaBannedEvents(
    userId: string,
    sessionId: string
  ): Promise<void> {
    this.io
      .to(getSessionRoom(sessionId))
      .except(userId)
      .emit('sessions:partner-banned-from-live-media')
    this.io.to(userId).emit('sessions:banned-from-live-media')
  }

  async emitModerationInfractionEvent(
    userId: string,
    data: {
      isBanned: boolean
      infraction: string[]
      source: string
      occurredAt: Date
      stopStreamImmediatelyReasons: string[]
    }
  ): Promise<void> {
    this.io.to(userId).emit('moderation-infraction', data)
  }

  async emitPotentialInfractionToPartnerEvent(
    sessionId: string,
    currentUserId: string,
    data: {
      infraction: string[]
      source: string
      occurredAt: Date
    }
  ) {
    const context = {
      ...data,
      sessionId,
      partner: currentUserId,
    }
    logger.info('sent potentialPartnerModerationInfraction event', context)
    this.io
      .to(getSessionRoom(sessionId))
      .except(currentUserId)
      .emit('potentialPartnerModerationInfraction', context)
  }

  // TODO: Remove once no longer have legacy mobile app.
  bump(
    socket: socketio.Socket,
    data: {
      endedAt?: Date
      volunteer?: Ulid
      student: Ulid
      sessionId: Ulid
      userId: Ulid
    },
    err: Error
  ): void {
    logger.error('User could not join session', {
      err,
      userId: data.userId,
      sessionId: data.sessionId,
    })
    socket.emit('bump', data, err.toString())
  }

  emitVolunteerStatusChanged(volunteerId: string): void {
    this.io
      .to(`${VOLUNTEER_STATUS_ROOM_PREFIX}${volunteerId}`)
      .emit('coaches:status-changed')
  }

  async notifyVolunteerPresenceStatusChanged(
    volunteerId: string
  ): Promise<void> {
    try {
      const sharing = await VolunteerRepo.getVolunteersSharingOnlineStatus([
        volunteerId,
      ])
      if (sharing.length) this.emitVolunteerStatusChanged(volunteerId)
    } catch (err) {
      logger.error('Failed to notify volunteer status change', {
        err,
        volunteerId,
      })
    }
  }

  // Find users who still have a tab connected
  // A failed check means we don't know their status, rather than that they're offline
  async getConnectedUserIds(userIds: string[]): Promise<Set<string>> {
    if (!userIds.length) return new Set()
    const sockets = await this.io.in(userIds).timeout(2000).fetchSockets()
    return new Set(userIds.filter((id) => sockets.some((s) => s.rooms.has(id))))
  }

  private async getAllSocketIdsInRoom(roomName: string): Promise<string[]> {
    const sockets = await this.getAllSocketsInRoom(roomName)
    return sockets.map((socket) => socket.id)
  }

  private async getAllSocketsInRoom(
    roomName: string
  ): Promise<RemoteSocket<any, any>[]> {
    try {
      return await this.io.in(roomName).timeout(2000).fetchSockets()
    } catch (error) {
      logger.error('Failed to fetch sockets', { err: error, roomName })
      return []
    }
  }

  async leaveVolunteerStatusRooms(socket: Socket): Promise<void> {
    await Promise.all(
      this.getVolunteerStatusRooms(socket).map((room) => socket.leave(room))
    )
  }

  async joinVolunteerStatusRooms(
    socket: Socket,
    studentId: Uuid
  ): Promise<void> {
    // Join status rooms for coaches this student has worked with
    const volunteers = await StudentRepo.getPastVolunteersByStudentId(studentId)
    // The student may have disconnected while we were loading their coaches
    if (!socket.connected) return
    await socket.join(
      volunteers.map(
        (volunteer) => `${VOLUNTEER_STATUS_ROOM_PREFIX}${volunteer.volunteerId}`
      )
    )
  }

  private getVolunteerStatusRooms(socket: Socket): string[] {
    return [...socket.rooms].filter((room) =>
      room.startsWith(VOLUNTEER_STATUS_ROOM_PREFIX)
    )
  }

  async getVolunteerStatusesForSocket(socket: Socket) {
    const volunteerIds = this.getVolunteerStatusRooms(socket).map((room) =>
      room.slice(VOLUNTEER_STATUS_ROOM_PREFIX.length)
    )
    return this.getVolunteerStatuses(volunteerIds)
  }

  async getVolunteerStatuses(
    volunteerIds: string[]
  ): Promise<Record<string, VolunteerStatus>> {
    // Only coaches who opted in to sharing their status, and have the flag on,
    // are reported at all
    const optedInIds =
      await VolunteerRepo.getVolunteersSharingOnlineStatus(volunteerIds)
    const flagEnabled = await Promise.all(
      optedInIds.map((id) => isVolunteersShareOnlineStatusEnabled(id))
    )
    const sharingIds = optedInIds.filter((_, i) => flagEnabled[i])
    if (!sharingIds.length) {
      return {}
    }

    const [connected, inSessions] = await Promise.all([
      this.getConnectedUserIds(sharingIds),
      SessionRepo.getVolunteersInSessions(),
    ])
    const volunteersInSessions = new Set(inSessions)
    const statuses: Record<string, VolunteerStatus> = {}
    for (const volunteerId of sharingIds) {
      if (volunteersInSessions.has(volunteerId)) {
        statuses[volunteerId] = 'in-session'
      } else if (connected.has(volunteerId)) {
        statuses[volunteerId] = 'online'
      } else {
        statuses[volunteerId] = 'offline'
      }
    }
    return statuses
  }
}

export default SocketService

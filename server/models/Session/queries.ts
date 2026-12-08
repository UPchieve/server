import { TransactionClient, getClient, getRoClient } from '../../db'
import * as pgQueries from './pg.queries'
import { getSessionEditorActivity } from '../SessionEditorActivity/queries'
import { getDbUlid, makeSomeRequired, ensureWriteOk } from '../pgUtils'
import { RepoCreateError, RepoReadError, RepoUpdateError } from '../Errors'
import moment from 'moment'
import {
  GetSessionByIdResult,
  UserSessionStats,
  UserSessionsFilter,
  VolunteerLastSessionEndedAt,
  VolunteerSessionCount,
  MessageType,
  SessionActivity,
  OngoingSession,
} from './types'
import 'moment-timezone'
import {
  USER_BAN_TYPES,
  USER_ROLES,
  USER_ROLES_TYPE,
  UserSessionFlags,
  USER_SESSION_METRICS,
} from '../../constants'
import { UserActionAgent } from '../UserAction'
import { getFeedbackBySessionId } from '../Feedback/queries'
import { Feedback, StudentCounselingFeedback } from '../Feedback'
import { isPgId } from '../../utils/type-utils'
import {
  getSessionNotificationsWithSessionId,
  SessionNotification,
} from '../Notification'
import {
  getPresessionSurveyResponse,
  getPostsessionSurveyResponse,
  PostsessionSurveyResponse,
  SimpleSurveyResponse,
  getSessionRating,
} from '../Survey'
import config from '../../config'
import type { SessionHistoryFilter } from '../../services/SessionService'
import type { SessionUserRole } from '../../types/users'
import type {
  MessageForFrontend,
  CurrentSession,
  CurrentSessionUser,
  SessionDetail,
} from '../../types/session'
import type { Uuid } from '../../types/shared'

export type NotificationData = {
  // old name for volunteerId for legacy compatibility
  volunteer: Uuid
  type: string
  method: string
  wasSuccessful: boolean
  messageId?: string
  priorityGroup: string
}
export async function addSessionNotification(
  sessionId: Uuid,
  notification: NotificationData
): Promise<void> {
  try {
    const result = await pgQueries.addNotification.run(
      {
        ...notification,
        messageCarrierId: notification.messageId,
        sessionId,
        id: getDbUlid(),
      },
      getClient()
    )
    ensureWriteOk(result)
  } catch (err) {
    throw new RepoCreateError(err)
  }
}

export type UnfulfilledSessions = {
  id: Uuid
  _id: Uuid
  student: {
    id: Uuid
    firstname: string
    isTestUser: boolean
    isShadowBanned: boolean
  }
  subTopic: string
  createdAt: Date
  type: string
  volunteer?: Uuid
  subjectDisplayName: string
  requestedVolunteerId?: Uuid
  isExclusive: boolean
}

type CurrentSessionRow = {
  id: Uuid
  studentId: Uuid
  volunteerId?: Uuid
  subTopic: string
  subject: string
  subjectDisplayName: string
  type: string
  topic: string
  volunteerJoinedAt?: Date
  endedAt?: Date
  endedBy?: Uuid
  shadowbanned?: boolean
  toolType: string
  studentBannedFromLiveMedia?: boolean
  volunteerBannedFromLiveMedia?: boolean
  volunteerLanguages?: string[]
  requestedVolunteerId?: Uuid
  openedToAllAt?: Date
  createdAt: Date
}

function toCurrentSession(
  row: CurrentSessionRow
): Omit<CurrentSession, 'student' | 'volunteer' | 'messages'> {
  return {
    _id: row.id,
    id: row.id,
    studentId: row.studentId,
    volunteerId: row.volunteerId ?? undefined,
    subTopic: row.subTopic,
    subject: row.subject,
    subjectDisplayName: row.subjectDisplayName,
    type: row.type,
    topic: row.topic,
    volunteerJoinedAt: row.volunteerJoinedAt ?? undefined,
    endedAt: row.endedAt ?? undefined,
    endedBy: row.endedBy ?? undefined,
    shadowbanned: row.shadowbanned ?? undefined,
    toolType: row.toolType,
    studentBannedFromLiveMedia: row.studentBannedFromLiveMedia ?? false,
    volunteerBannedFromLiveMedia: row.volunteerBannedFromLiveMedia ?? false,
    volunteerLanguages: row.volunteerLanguages ?? undefined,
    requestedVolunteerId: row.requestedVolunteerId ?? undefined,
    openedToAllAt: row.openedToAllAt ?? undefined,
    createdAt: row.createdAt,
  }
}

// sessions that have not yet been fulfilled by a volunteer
export async function getUnfulfilledSessions(
  tc: TransactionClient = getClient()
): Promise<UnfulfilledSessions[]> {
  try {
    const result = await pgQueries.getUnfilledSessions.run(
      {
        start: moment().subtract(1, 'day').toDate(),
      },
      tc
    )

    return result.map((session) => {
      const s = makeSomeRequired(session, [
        'id',
        'subTopic',
        'type',
        'createdAt',
        'studentId',
        'studentFirstName',
        'studentTestUser',
        'isFirstTimeStudent',
        'subjectDisplayName',
      ])
      return {
        ...s,
        _id: s.id,
        isExclusive: !!s.requestedVolunteerId && !s.openedToAllAt,
        student: {
          id: s.studentId,
          firstname: s.studentFirstName,
          isTestUser: s.studentTestUser,
          isShadowBanned: s.studentBanType === USER_BAN_TYPES.SHADOW,
          currentGradeName: s.currentGradeName,
        },
      }
    })
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getSessionById(
  sessionId: Uuid,
  tc: TransactionClient = getClient()
): Promise<GetSessionByIdResult> {
  try {
    const result = await pgQueries.getSessionById.run({ sessionId }, tc)
    if (!result.length) throw new RepoReadError('Session not found')
    return makeSomeRequired(result[0], [
      'id',
      'studentId',
      'subjectId',
      'subject',
      'subjectDisplayName',
      'topic',
      'hasWhiteboardDoc',
      'reviewed',
      'toReview',
      'timeTutored',
      'createdAt',
      'updatedAt',
      'reported',
      'flags',
      'toolType',
    ])
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function updateSessionFlagsById(
  sessionId: Uuid,
  flags: (USER_SESSION_METRICS | UserSessionFlags)[],
  client: TransactionClient = getClient()
): Promise<void> {
  if (!flags.length) return
  try {
    const result = await pgQueries.insertSessionFlagsById.run(
      { sessionId, flags },
      client
    )
    ensureWriteOk(result, { sessionId })
  } catch (err) {
    throw new RepoUpdateError(err)
  }
}

export async function updateSessionReviewedStatusById(
  sessionId: Uuid,
  reviewed: boolean,
  toReview: boolean
): Promise<void> {
  try {
    const result = await pgQueries.updateSessionReviewedStatusById.run(
      {
        sessionId,
        reviewed,
        toReview,
      },
      getClient()
    )
    ensureWriteOk(result)
  } catch (err) {
    throw new RepoUpdateError(err)
  }
}

export type SessionsToReview = {
  id: Uuid
  _id: Uuid
  createdAt: Date
  endedAt?: Date
  volunteer?: Uuid
  volunteerFirstName?: string
  totalMessages: number
  type: string
  subTopic: string
  studentFirstName: string
  isReported: boolean
  flags?: string[]
  reviewReasons?: string[]
  toReview: boolean
  studentRating?: number
  studentCounselingFeedback?: StudentCounselingFeedback
}

export async function getSessionsToReview(
  limit: number,
  offset: number,
  filterBy: {
    studentFirstName?: string
  } = {}
): Promise<SessionsToReview[]> {
  try {
    const result = await pgQueries.getSessionsToReview.run(
      { limit, offset, withStudentFirstName: filterBy.studentFirstName },
      getClient()
    )
    return Promise.all(
      result.map(async (v) => {
        const temp = makeSomeRequired(v, [
          'createdAt',
          'id',
          'isReported',
          'studentFirstName',
          'subTopic',
          'toReview',
          'totalMessages',
          'type',
        ])
        const studentRating = await getSessionRating(
          temp.id,
          USER_ROLES.STUDENT
        )
        return {
          ...temp,
          studentCounselingFeedback: temp.studentCounselingFeedback as
            | StudentCounselingFeedback
            | undefined,
          studentRating,
          _id: temp.id,
        }
      })
    )
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getTotalTimeTutoredForDateRange(
  volunteerId: Uuid,
  start: Date,
  end: Date,
  tc?: TransactionClient
): Promise<number> {
  try {
    const result = await pgQueries.getTotalTimeTutoredForDateRange.run(
      { volunteerId, start, end },
      tc || getClient()
    )
    if (!(result.length && result[0].total)) return 0
    // manually parse out incoming bigint to number
    return Number(makeSomeRequired(result[0], ['total']).total)
  } catch (error) {
    throw new RepoReadError(error)
  }
}

export async function getActiveSessionsWithVolunteers(): Promise<Uuid[]> {
  try {
    const result = await pgQueries.getActiveSessionVolunteers.run(
      undefined,
      getClient()
    )
    return result.map((v) => makeSomeRequired(v, ['volunteerId']).volunteerId)
  } catch (error) {
    throw new RepoReadError(error)
  }
}

export async function updateSessionReported(
  sessionId: Uuid,
  reportReason: string,
  reportMessage: string,
  reportingUserId: Uuid,
  reportedUserId: Uuid
): Promise<void> {
  try {
    const result = await pgQueries.updateSessionReported.run(
      {
        id: getDbUlid(),
        sessionId,
        reportReason,
        reportMessage,
        reportingUserId,
        reportedUserId,
      },
      getClient()
    )
    ensureWriteOk(result)
  } catch (err) {
    throw new RepoUpdateError(err)
  }
}

export async function updateSessionTimeTutored(
  sessionId: Uuid,
  timeTutored: number
): Promise<void> {
  try {
    const result = await pgQueries.updateSessionTimeTutored.run(
      { sessionId, timeTutored },
      getClient()
    )
    ensureWriteOk(result)
  } catch (err) {
    throw new RepoUpdateError(err)
  }
}

export async function updateSessionQuillDoc(
  sessionId: Uuid,
  quillDoc: string
): Promise<void> {
  try {
    const result = await pgQueries.updateSessionQuillDoc.run(
      { sessionId, quillDoc },
      getClient()
    )
    ensureWriteOk(result)
  } catch (err) {
    throw new RepoUpdateError(err)
  }
}

export async function updateSessionHasWhiteboardDoc(
  sessionId: Uuid,
  hasWhiteboardDoc: boolean
): Promise<void> {
  try {
    const result = await pgQueries.updateSessionHasWhiteboardDoc.run(
      { sessionId, hasWhiteboardDoc },
      getClient()
    )
    ensureWriteOk(result)
  } catch (err) {
    throw new RepoUpdateError(err)
  }
}

export async function updateSessionToEnd(
  sessionId: Uuid,
  endedAt: Date,
  endedBy: Uuid | null,
  tc: TransactionClient = getClient()
): Promise<CurrentSession> {
  try {
    const [updated] = await pgQueries.updateSessionToEnd.run(
      { sessionId, endedAt, endedBy },
      tc
    )
    if (!updated.id)
      throw new Error(
        'Failure in updateSessionToEnd: Did not get back updated session'
      )

    // TODO: Remove this once the frontend no longer expects a session
    // from the response
    const session = await getCurrentSessionBySessionId(updated.id, tc)
    if (!session)
      throw new Error(
        `Failed to find session ${updated.id} after updating to end`
      )

    return session
  } catch (err) {
    throw new RepoUpdateError(err)
  }
}

export async function getLongRunningSessions(
  start: Date,
  end: Date
): Promise<Uuid[]> {
  try {
    const result = await pgQueries.getLongRunningSessions.run(
      { start, end },
      getClient()
    )
    return result.map((v) => makeSomeRequired(v, ['id']).id)
  } catch (error) {
    throw new RepoReadError(error)
  }
}

export type PublicSessionUser = {
  _id: Uuid
  firstName: string
}
export type PublicSession = {
  _id: Uuid
  createdAt: Date
  endedAt: Date
  type: string
  subTopic: string
  student: PublicSessionUser
  volunteer: PublicSessionUser
}

export async function getPublicSessionById(
  sessionId: Uuid
): Promise<PublicSession | undefined> {
  try {
    const result = await pgQueries.getPublicSessionById.run(
      { sessionId },
      getClient()
    )
    if (!result.length) return
    const rawRow = makeSomeRequired(result[0], [
      'createdAt',
      'endedAt',
      'id',
      'studentFirstName',
      'studentId',
      'subTopic',
      'type',
      'volunteerFirstName',
      'volunteerId',
    ])
    return {
      ...rawRow,
      _id: rawRow.id,
      student: {
        _id: rawRow.studentId,
        firstName: rawRow.studentFirstName,
      },
      volunteer: {
        _id: rawRow.volunteerId,
        firstName: rawRow.volunteerFirstName,
      },
    }
  } catch (error) {
    throw new RepoReadError(error)
  }
}

export type SessionByIdWithStudentAndVolunteer = {
  createdAt: Date
  volunteerJoinedAt?: Date
  endedAt?: Date
  endedBy?: Uuid
  feedbacks?: Feedback // need this to display legacy feedback from before context sharing
  surveyResponses: {
    presessionSurvey: SimpleSurveyResponse[]
    studentPostsessionSurvey: PostsessionSurveyResponse[]
    volunteerPostsessionSurvey: PostsessionSurveyResponse[]
  }
  userAgent?: Partial<UserActionAgent>
  type: string
  subTopic: string
  quillDoc?: string
  _id: Uuid
  id: Uuid
  reviewReasons?: string[]
  reportReason?: string
  reportMessage?: string
  timeTutored: number
  notifications?: SessionNotification[]
  photos?: string[]
  student: CurrentSessionUser
  volunteer?: CurrentSessionUser
  messages: MessageForFrontend[]
  toReview: boolean
  toolType: string
}

type SessionMessageRow = {
  user: Uuid
  contents: string
  createdAt: Date
}

function toSessionMessage(row: SessionMessageRow): MessageForFrontend {
  return {
    user: row.user,
    contents: row.contents,
    createdAt: row.createdAt,
  }
}

// TODO: Change name to getSessionMessages
export async function getMessagesForFrontend(
  sessionId: Uuid,
  tc: TransactionClient = getClient()
): Promise<MessageForFrontend[]> {
  try {
    const result = (
      await pgQueries.getSessionMessagesForFrontend.run({ sessionId }, tc)
    ).map((v) =>
      makeSomeRequired(v, ['contents', 'createdAt', 'id', 'sessionId', 'user'])
    )
    const voiceResult = (
      await pgQueries.getSessionVoiceMessagesForFrontend.run({ sessionId }, tc)
    ).map((v) => makeSomeRequired(v, ['createdAt', 'id', 'sessionId', 'user']))
    const transcriptResult = (
      await pgQueries.getSessionAudioTranscriptMessagesForFrontend.run(
        { sessionId },
        tc
      )
    ).map((v) =>
      makeSomeRequired(v, ['createdAt', 'id', 'message', 'sessionId', 'user'])
    )

    // insert voice messages
    const merged: SessionMessageRow[] = result
      .concat(
        voiceResult.map((r) => ({
          ...r,
          type: 'voice',
          // TODO: Voice messages should use `transcript` instead of ID for its content.
          contents: r.id,
        }))
      )
      .concat(
        transcriptResult.map((t) => ({
          ...t,
          type: 'audio-transcription',
          contents: t.message,
        }))
      )
      .sort((a, b) => {
        return Number(a.createdAt) - Number(b.createdAt)
      })

    return merged.map(toSessionMessage)
  } catch (error) {
    throw new RepoReadError(error)
  }
}

/**
 * Returns an ordered array of session chat, audio, and transcript messages, as well as
 * zwibbler and quill activity tracking entries. We use this to compute AbsentStudent and
 * AbsentVolunteer session.flags and session.time_tutored.
 */
export async function getSessionActivity(
  sessionId: Uuid,
  tc: TransactionClient = getClient()
): Promise<SessionActivity[]> {
  try {
    const messages = await getMessagesForFrontend(sessionId, tc)
    const editorActivityResult = await getSessionEditorActivity(sessionId, tc)

    return [
      ...messages,
      ...editorActivityResult.map((sa) => ({ ...sa, user: sa.userId })),
    ].sort((a, b) => {
      return Number(a.createdAt) - Number(b.createdAt)
    })
  } catch (error) {
    throw new RepoReadError(error)
  }
}

export async function getSessionByIdWithStudentAndVolunteer(
  sessionId: Uuid
): Promise<SessionByIdWithStudentAndVolunteer> {
  try {
    const client = getClient()
    const sessionResult = await pgQueries.getSessionForAdminView.run(
      { sessionId },
      client
    )
    if (!sessionResult.length) throw new Error('Session not found')
    const session = makeSomeRequired(sessionResult[0], [
      'createdAt',
      'id',
      'studentId',
      'subTopic',
      'timeTutored',
      'toReview',
      'toolType',
      'type',
    ])
    const { student, volunteer } = await getSessionUsers(
      session.id,
      session.studentId,
      session.volunteerId,
      client
    )
    const messages = await getMessagesForFrontend(sessionId, client)
    const feedbacks = await getFeedbackBySessionId(sessionId, client) // need this to display legacy feedback from before context sharing
    const presessionSurvey = await getPresessionSurveyResponse(
      sessionId,
      client
    )
    const studentPostsessionSurvey = await getPostsessionSurveyResponse(
      sessionId,
      USER_ROLES.STUDENT,
      client
    )
    const volunteerPostsessionSurvey = await getPostsessionSurveyResponse(
      sessionId,
      USER_ROLES.VOLUNTEER,
      client
    )
    const notifications = await getSessionNotificationsWithSessionId(
      sessionId,
      client
    )

    return {
      ...session,
      student,
      volunteer,
      messages,
      feedbacks,
      surveyResponses: {
        presessionSurvey,
        studentPostsessionSurvey,
        volunteerPostsessionSurvey,
      },
      _id: session.id,
      notifications,
    }
  } catch (err) {
    throw new RepoReadError(err)
  }
}

type CreateSessionPayload = {
  studentId: Uuid
  subject: string
  isShadowBanned: boolean
  requestedVolunteerId?: Uuid
}

export async function createSession(
  data: CreateSessionPayload,
  tc: TransactionClient
): Promise<CurrentSession> {
  try {
    const [created] = await pgQueries.createSession.run(
      {
        id: getDbUlid(),
        studentId: data.studentId,
        subject: data.subject,
        shadowbanned: data.isShadowBanned,
        requestedVolunteerId: data.requestedVolunteerId,
      },
      tc
    )
    if (!created) throw new RepoCreateError('Failed to create new session.')

    const session = await getCurrentSessionBySessionId(created.id, tc)
    if (!session)
      throw new Error(`Failed to find session ${created.id} after creation`)

    return session
  } catch (err) {
    throw new RepoCreateError(err)
  }
}

export async function getCurrentSessionIdByVolunteerId(
  volunteerId: Uuid,
  tc: TransactionClient = getRoClient()
): Promise<Uuid | undefined> {
  try {
    const [row] = await pgQueries.getCurrentSessionIdByVolunteerId.run(
      { volunteerId },
      tc
    )
    return row?.id
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getCurrentSessionByUserId(
  userId: Uuid,
  tc: TransactionClient = getClient()
): Promise<CurrentSession | undefined> {
  try {
    const [row] = await pgQueries.getCurrentSessionByUserId.run({ userId }, tc)
    if (!row) return undefined

    const session = makeSomeRequired(row, [
      'id',
      'subTopic',
      'subject',
      'subjectDisplayName',
      'type',
      'topic',
      'createdAt',
      'studentId',
      'shadowbanned',
      'toolType',
    ])
    const messages = await getMessagesForFrontend(session.id, tc)
    const { student, volunteer } = await getSessionUsers(
      session.id,
      session.studentId,
      session.volunteerId,
      tc
    )
    return {
      ...toCurrentSession(session),
      student,
      volunteer,
      messages,
    }
  } catch (error) {
    throw new RepoReadError(error)
  }
}

export async function getCurrentSessionBySessionId(
  sessionId: Uuid,
  tc: TransactionClient = getClient()
): Promise<CurrentSession | undefined> {
  try {
    const [row] = await pgQueries.getCurrentSessionBySessionId.run(
      { sessionId },
      tc
    )
    if (!row) return undefined

    const session = makeSomeRequired(row, [
      'id',
      'subTopic',
      'subject',
      'subjectDisplayName',
      'type',
      'topic',
      'createdAt',
      'studentId',
      'toolType',
    ])
    const messages = await getMessagesForFrontend(session.id, tc)
    const { student, volunteer } = await getSessionUsers(
      session.id,
      session.studentId,
      session.volunteerId,
      tc
    )
    return {
      ...toCurrentSession(session),
      student,
      volunteer,
      messages,
    }
  } catch (error) {
    throw new RepoReadError(error)
  }
}

export type MessageInfoByMessageId = {
  contents: string
  createdAt: Date
  senderId: string
  sentAfterSession: boolean
  sessionEndedAt: Date
  sessionId: string
  studentEmail: string
  studentFirstName: string
  studentUserId: string
  volunteerEmail: string
  volunteerFirstName: string
  volunteerUserId: string
}

export async function getMessageInfoByMessageId(
  messageId: Uuid
): Promise<MessageInfoByMessageId | undefined> {
  const client = await getClient()
  try {
    const result = await pgQueries.getMessageInfoByMessageId.run(
      { messageId },
      client
    )
    if (result.length)
      return makeSomeRequired(result[0], [
        'contents',
        'createdAt',
        'senderId',
        'sentAfterSession',
        'sessionEndedAt',
        'sessionId',
        'studentEmail',
        'studentFirstName',
        'studentUserId',
        'volunteerEmail',
        'volunteerFirstName',
        'volunteerUserId',
      ])
  } catch (error) {
    throw new RepoReadError(error)
  }
}

export type LatestSession = {
  id: string
  createdAt: Date
  studentId: string
  volunteerId?: string
  endedByUserId?: string
  timeTutored?: number
  endedAt?: Date
}
export async function getLatestSession(
  userId: Uuid,
  role: SessionUserRole
): Promise<LatestSession | undefined> {
  try {
    const result = await pgQueries.getLatestSession.run(
      { userId, role },
      getClient()
    )
    if (!result.length) return
    return makeSomeRequired(result[0], ['id', 'createdAt', 'studentId'])
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function updateSessionVolunteerById(
  sessionId: Uuid,
  volunteerId: Uuid,
  tc?: TransactionClient
): Promise<void> {
  try {
    await pgQueries.updateSessionVolunteerById.run(
      { sessionId, volunteerId },
      tc ?? getClient()
    )
  } catch (err) {
    throw new RepoUpdateError(err)
  }
}

export async function addMessageToSessionById(
  sessionId: Uuid,
  senderId: Uuid,
  contents: string
): Promise<string> {
  try {
    const result = await pgQueries.insertNewMessage.run(
      { id: getDbUlid(), sessionId, senderId, contents },
      getClient()
    )
    if (!result.length) throw new RepoCreateError('Insert did not return ok')
    return makeSomeRequired(result[0], ['id']).id
  } catch (err) {
    throw new RepoUpdateError(err)
  }
}

export type SessionsWithAvgWaitTimePerDayAndHour = {
  averageWaitTime: number
  day: number
  hour: number
}
export async function getSessionsWithAvgWaitTimePerDayAndHour(
  start: Date,
  end: Date
): Promise<SessionsWithAvgWaitTimePerDayAndHour[]> {
  try {
    const result = await pgQueries.getSessionsWithAvgWaitTimePerDayAndHour.run(
      { start, end },
      getClient()
    )
    return result.map((v) =>
      makeSomeRequired(v, ['averageWaitTime', 'day', 'hour'])
    )
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export type SessionVolunteerRating = {
  id: Uuid
  sessionRating?: number
}
export async function getSessionsVolunteerRating(
  volunteerId: Uuid
): Promise<SessionVolunteerRating[]> {
  try {
    const result = await pgQueries.getSessionsForReferCoworker.run(
      { volunteerId },
      getClient()
    )
    return Promise.all(
      result.map(async (row) => {
        const session = makeSomeRequired(row, ['id'])
        const sessionVolunteerRating: SessionVolunteerRating = {
          id: session.id,
        }
        if (session.volunteerFeedback) {
          const rating = await getSessionRating(
            session.id,
            USER_ROLES.VOLUNTEER
          )
          sessionVolunteerRating.sessionRating = rating
        }

        return sessionVolunteerRating
      })
    )
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export type UserForFirstSession = {
  id: Uuid
  firstName: string
  email: string
}
export async function getStudentForEmailFirstSession(
  sessionId: Uuid
): Promise<UserForFirstSession | undefined> {
  try {
    const result = await pgQueries.getStudentForEmailFirstSession.run(
      {
        sessionId: isPgId(sessionId) ? sessionId : undefined,
        mongoSessionId: isPgId(sessionId) ? undefined : sessionId,
      },
      getClient()
    )
    if (!result.length) return
    const ret = makeSomeRequired(result[0], ['email', 'firstName', 'id'])
    ret.email = ret.email.toLowerCase()
    return ret
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getVolunteerForEmailFirstSession(
  sessionId: Uuid
): Promise<UserForFirstSession | undefined> {
  try {
    const result = await pgQueries.getVolunteerForEmailFirstSession.run(
      {
        sessionId: isPgId(sessionId) ? sessionId : undefined,
        mongoSessionId: isPgId(sessionId) ? undefined : sessionId,
      },
      getClient()
    )
    if (!result.length) return
    const ret = makeSomeRequired(result[0], ['email', 'firstName', 'id'])
    ret.email = ret.email.toLowerCase()
    return ret
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export type AdminFilterUser = {
  firstname: string
  isBanned: boolean
  isShadowBanned?: boolean
  isTestUser: boolean
  totalPastSessions: number
}
export type AdminFilteredSessions = {
  id: Uuid
  _id: Uuid
  createdAt: Date
  endedAt: Date
  volunteerFirstName?: string
  volunteerEmail?: string
  volunteer?: AdminFilterUser
  totalMessages: number
  type: string
  subTopic: string
  student: AdminFilterUser
  studentFirstName: string
  studentRating?: number
  volunteerRating?: number
  reviewReasons: string[]
}
export type AdminFilterOptions = {
  messageCount: number | undefined
  sessionLength: number | undefined
  reported: boolean | undefined
  showBannedUsers: boolean | undefined
  volunteerRating: number | undefined
  studentRating: number | undefined
  showTestUsers: boolean | undefined
  firstTimeStudent: boolean | undefined
  firstTimeVolunteer: boolean | undefined
}

export async function getSessionsForAdminFilter(
  start: Date,
  end: Date,
  limit: number,
  offset: number,
  options: AdminFilterOptions
): Promise<AdminFilteredSessions[]> {
  try {
    const sessionResult = await pgQueries.getSessionsForAdminFilter.run(
      { start, end, limit, offset, ...options },
      getClient()
    )
    const sessions = sessionResult.map((v) =>
      makeSomeRequired(v, [
        'createdAt',
        'endedAt',
        'id',
        'studentEmail',
        'studentFirstName',
        'studentTestUser',
        'studentTotalPastSessions',
        'subTopic',
        'totalMessages',
        'type',
      ])
    )
    const sessionsInfo = sessions.map(async (session) => {
      const studentRating = await getSessionRating(
        session.id,
        USER_ROLES.STUDENT
      )
      const volunteerRating = await getSessionRating(
        session.id,
        USER_ROLES.VOLUNTEER
      )
      let volunteer = undefined
      if (
        session.volunteerFirstName &&
        session.volunteerEmail &&
        !!session.volunteerBanType &&
        !!session.volunteerTestUser &&
        !!session.volunteerTotalPastSessions
      ) {
        volunteer = {
          firstname: session.volunteerFirstName,
          isBanned: session.volunteerBanType === USER_BAN_TYPES.COMPLETE,
          isTestUser: session.volunteerTestUser,
          totalPastSessions: session.volunteerTotalPastSessions,
        }
        session.volunteerEmail = session.volunteerEmail.toLowerCase()
      }

      const student = {
        firstname: session.studentFirstName,
        isBanned: session.studentBanType === USER_BAN_TYPES.COMPLETE,
        isShadowBanned: session.studentBanType === USER_BAN_TYPES.SHADOW,
        isTestUser: session.studentTestUser,
        totalPastSessions: session.studentTotalPastSessions,
      }

      return {
        ...session,
        studentRating,
        volunteerRating,
        student,
        volunteer,
        reviewReasons: session.reviewReasons || [],
        _id: session.id,
      }
    })
    return Promise.all(sessionsInfo)
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function updateSessionReviewReasonsById(
  sessionId: Uuid,
  reviewReasons: UserSessionFlags[],
  // Use this property to override the reviewed status of a session
  reviewed?: boolean,
  client?: TransactionClient
): Promise<void> {
  try {
    const dbClient = client ?? getClient()
    if (reviewReasons.length) {
      const insertReviewReasonsResult =
        await pgQueries.insertSessionReviewReasons.run(
          { sessionId, reviewReasons },
          dbClient
        )
      if (!insertReviewReasonsResult.length)
        throw new Error(
          'Query to insert session review reasons did not return any results'
        )
    }

    const updateSessionResult = await pgQueries.updateSessionToReview.run(
      { sessionId, reviewed },
      dbClient
    )
    ensureWriteOk(updateSessionResult)
  } catch (err) {
    throw new RepoCreateError(err)
  }
}

export async function updateSessionFailedJoinsById(
  sessionId: Uuid,
  userId: Uuid,
  reason: string
): Promise<void> {
  try {
    const result = await pgQueries.insertSessionFailedJoin.run(
      { sessionId, userId, reason },
      getClient()
    )
    ensureWriteOk(result)
  } catch (err) {
    throw new RepoUpdateError(err)
  }
}

export async function updateSessionPhotoKey(
  sessionId: Uuid,
  photoKey: string
): Promise<void> {
  try {
    const result = await pgQueries.insertSessionPhotoKey.run(
      { sessionId, photoKey },
      getClient()
    )
    ensureWriteOk(result)
  } catch (err) {
    throw new RepoUpdateError(err)
  }
}

export type SessionsForVolunteerHourSummary = {
  sessionId: Uuid
  createdAt: Date
  endedAt: Date
  timeTutored: number
  subject: string
  topic: string
  volunteerJoinedAt: Date
}

export async function getSessionsForVolunteerHourSummary(
  volunteerId: Uuid,
  start: Date,
  end: Date
): Promise<SessionsForVolunteerHourSummary[]> {
  try {
    const result = await pgQueries.getSessionsForVolunteerHourSummary.run(
      { volunteerId, start, end },
      getClient()
    )
    if (result.length)
      return result.map((row) =>
        makeSomeRequired(row, [
          'createdAt',
          'endedAt',
          'sessionId',
          'subject',
          'timeTutored',
          'topic',
          'volunteerJoinedAt',
        ])
      )
    return []
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export type SessionForSessionHistory = {
  id: Uuid
  topic: string
  topicIconLink: string
  subject: string
  createdAt: Date
  timeTutored: number
  isFavorited: boolean
  studentId: Uuid
  studentFirstName: string
  volunteerId: Uuid
  volunteerFirstName: string
}
export async function getFilteredSessionHistory(
  userId: Uuid,
  filter: SessionHistoryFilter = {}
): Promise<SessionForSessionHistory[]> {
  try {
    const params = {
      userId,
      minSessionLength: config.minSessionLength,
      studentFirstName: filter.studentFirstName || null,
      volunteerFirstName: filter.volunteerFirstName || null,
      subjectName: filter.subjectName || null,
      studentId: filter.studentId || null,
      volunteerId: filter.volunteerId || null,
    }
    const result = await pgQueries.getFilteredSessionHistory.run(
      params,
      getRoClient()
    )
    if (result.length)
      return result.map((v) =>
        makeSomeRequired(v, [
          'createdAt',
          'id',
          'isFavorited',
          'studentFirstName',
          'studentId',
          'subject',
          'timeTutored',
          'topic',
          'topicIconLink',
          'volunteerFirstName',
          'volunteerId',
        ])
      )
    return []
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getFilteredSessionHistoryTotalCount(
  userId: Uuid,
  filter: SessionHistoryFilter = {}
): Promise<number> {
  try {
    const params = {
      userId,
      minSessionLength: config.minSessionLength,
      studentFirstName: filter.studentFirstName || null,
      volunteerFirstName: filter.volunteerFirstName || null,
      subjectName: filter.subjectName || null,
      studentId: filter.studentId || null,
      volunteerId: filter.volunteerId || null,
    }
    const result = await pgQueries.getFilteredSessionHistoryTotalCount.run(
      params,
      getRoClient()
    )
    if (result.length) {
      return result[0].count ?? 0
    }
    return 0
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getVolunteerFirstSessionDate(
  volunteerId: Uuid
): Promise<Date | undefined> {
  try {
    const result = await pgQueries.getVolunteerFirstSessionDate.run(
      {
        volunteerId,
        minSessionLength: config.minSessionLength,
      },
      getRoClient()
    )
    if (result.length) {
      return makeSomeRequired(result[0], []).firstSessionDate
    }
    return undefined
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export type SessionForSessionRecap = {
  id: Uuid
  topic: string
  topicIconLink: string
  subject: string
  subjectKey: string
  createdAt: Date
  endedAt: Date
  timeTutored: number
  isFavorited: boolean
  studentId: Uuid
  studentFirstName: string
  volunteerId: Uuid
  volunteerFirstName: string
  quillDoc?: string
  hasWhiteboardDoc: boolean
  messages?: MessageForFrontend[]
  feedbackFromStudent?: {
    howMuchDidYourCoachPushYouToDoYourBestWorkToday?: number
    howSupportiveWasYourCoachToday?: number
  }
}

export async function getSessionRecap(
  sessionId: Uuid
): Promise<SessionForSessionRecap> {
  const client = await getRoClient()
  try {
    const sessionResult = await pgQueries.getSessionRecap.run(
      { sessionId },
      client
    )
    if (!sessionResult.length) throw new RepoReadError('Session not found')

    const session = makeSomeRequired(sessionResult[0], [
      'createdAt',
      'endedAt',
      'hasWhiteboardDoc',
      'id',
      'isFavorited',
      'studentFirstName',
      'studentId',
      'subject',
      'subjectKey',
      'timeTutored',
      'topic',
      'topicIconLink',
      'volunteerFirstName',
      'volunteerId',
    ])
    const messages = await getMessagesForFrontend(sessionId, client)

    return { ...session, messages }
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function isInSessionHistory(
  sessionId: Uuid,
  studentId: Uuid,
  unsavedTimeTutored?: number
): Promise<boolean> {
  try {
    // Primary client: the check runs seconds after ended_at is written, which a replica may not have yet.
    const result = await pgQueries.getFilteredSessionHistoryTotalCount.run(
      {
        userId: studentId,
        sessionId,
        unsavedTimeTutored,
        minSessionLength: config.minSessionLength,
      },
      getClient()
    )
    return !!result[0]?.count
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function sessionHasBannedParticipant(
  sessionId: Uuid
): Promise<boolean> {
  const client = await getClient()
  try {
    const result = await pgQueries.sessionHasBannedParticipant.run(
      { sessionId },
      client
    )
    return !!result.length
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export type UserSessions = {
  id: Uuid
  createdAt: Date
  subjectName: string
  topicName: string
  toolType: string
  quillDoc?: string
  studentId: string
  volunteerId?: string
}

export type UserSessionsWithMessages = UserSessions & {
  messages: MessageForFrontend[]
}

export async function getUserSessionsByUserId( // @TODO Make a service function and updated usages to call the service.
  userId: Uuid,
  filter: UserSessionsFilter = {
    start: undefined,
    end: undefined,
    subject: undefined,
    topic: undefined,
    sessionId: undefined,
  }
): Promise<UserSessions[]> {
  try {
    const result = await pgQueries.getUserSessionsByUserId.run(
      {
        userId,
        start: filter.start,
        end: filter.end,
        subject: filter.subject,
        topic: filter.topic,
        sessionId: filter.sessionId,
      },
      getClient()
    )
    return result.map((v) =>
      makeSomeRequired(v, [
        'createdAt',
        'id',
        'studentId',
        'subjectName',
        'toolType',
        'topicName',
      ])
    )
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getUserSessionStats(
  userId: Uuid
): Promise<UserSessionStats> {
  try {
    const result = await pgQueries.getUserSessionStats.run(
      {
        userId,
        minSessionLength: config.minSessionLength,
      },
      getClient()
    )
    const userSessionStats: UserSessionStats = {}
    for (const subject of result.map((v) =>
      makeSomeRequired(v, [
        'subjectName',
        'topicName',
        'totalHelped',
        'totalRequested',
      ])
    )) {
      const { subjectName, topicName, totalRequested, totalHelped } = subject
      userSessionStats[subjectName] = {
        totalRequested,
        totalHelped,
        topicName,
      }
    }
    return userSessionStats
  } catch (err) {
    throw new RepoReadError(err)
  }
}

type SessionUserRow = {
  id: Uuid
  createdAt: Date
  firstname: string
  firstName: string
  pastSessions?: Uuid[]
  pastSessionsByRole: {
    asStudent: Uuid[]
    asVolunteer: Uuid[]
  }
  gradeLevel?: string
}

function toCurrentSessionUser(row: SessionUserRow): CurrentSessionUser {
  return {
    _id: row.id,
    id: row.id,
    createdAt: row.createdAt,
    firstname: row.firstname,
    firstName: row.firstName,
    pastSessions: row.pastSessions ?? [], // deprecated in favor of the below property
    pastSessionsByRole: row.pastSessionsByRole,
    gradeLevel: row.gradeLevel,
  }
}

export async function getSessionUsers( // exported for testing
  sessionId: Uuid,
  sessionStudentId: Uuid,
  sessionVolunteerId: Uuid = '',
  tc: TransactionClient = getClient()
): Promise<{ student: CurrentSessionUser; volunteer?: CurrentSessionUser }> {
  const userResult = await pgQueries.getSessionUsers.run({ sessionId }, tc)
  const users = userResult.map((v) => {
    const camelCased = makeSomeRequired(v, [
      'createdAt',
      'firstname',
      'firstName',
      'id',
    ])
    return {
      ...camelCased,
      pastSessions: camelCased?.pastSessions ?? [],
      pastSessionsByRole: {
        asStudent: camelCased?.pastSessionsAsStudent ?? [],
        asVolunteer: camelCased?.pastSessionsAsVolunteer ?? [],
      },
    }
  })
  let student, volunteer
  for (const u of users) {
    if (u.id === sessionStudentId) student = u
    if (sessionVolunteerId && u.id === sessionVolunteerId) volunteer = u
  }
  if (!student)
    throw new RepoReadError(`Did not find student for session ${sessionId}`)

  return {
    student: toCurrentSessionUser(student),
    volunteer: volunteer ? toCurrentSessionUser(volunteer) : undefined,
  }
}

export async function getStudentSessionDetails(
  studentId: Uuid
): Promise<SessionDetail[]> {
  try {
    const sessionDetails = await pgQueries.getStudentSessionDetails.run(
      { studentId },
      getClient()
    )
    return sessionDetails.map((s) =>
      makeSomeRequired(s, [
        'createdAt',
        'endedAt',
        'firstName',
        'id',
        'lastName',
        'messageCount',
        'name',
      ])
    )
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function insertTutorBotSessionMessage(
  sessionId: Uuid,
  message: string,
  userType: 'student' | 'bot'
) {
  try {
    const result = await pgQueries.insertTutorBotSessionMessage.run(
      {
        id: getDbUlid(),
        sessionId,
        message,
        userType,
      },
      getClient()
    )
    if (!result) {
      throw new Error('Failed to insert tutor bot session message')
    }
    return result[0]
  } catch (err) {
    throw new RepoCreateError(err)
  }
}

export async function getSessionTranscriptItems(sessionId: Uuid) {
  try {
    const result = await pgQueries.getSessionTranscript.run(
      {
        sessionId,
      },
      getClient()
    )
    return result.map((row) => {
      const camelCased = makeSomeRequired(row, [
        'createdAt',
        'message',
        'messageId',
        'messageType',
        'role',
        'userId',
      ])
      return {
        ...camelCased,
        messageType: camelCased.messageType as MessageType,
        role: camelCased.role as USER_ROLES_TYPE,
      }
    })
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getUniqueStudentsHelpedCount(
  userId: Uuid,
  minSessionLength: number
) {
  try {
    const result = await pgQueries.getUniqueStudentsHelpedCount.run(
      {
        userId,
        minSessionLength,
      },
      getClient()
    )
    return makeSomeRequired(result[0], ['total']).total
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function isSessionFulfilled(sessionId: Uuid): Promise<boolean> {
  const result = await pgQueries.isSessionFulfilled.run(
    { sessionId },
    getClient()
  )
  return makeSomeRequired(result[0], ['isFulfilled']).isFulfilled
}

export async function getVolunteersInSessions(): Promise<Uuid[]> {
  const result = await pgQueries.getVolunteersInSessions.run(
    undefined,
    getClient()
  )
  return result.map((r) => makeSomeRequired(r, ['volunteerId']).volunteerId)
}

/** volunteers in a session, or requested by a student still waiting for them */
export async function getVolunteersInOrRequestedForSessions(): Promise<Uuid[]> {
  const result = await pgQueries.getVolunteersInOrRequestedForSessions.run(
    undefined,
    getClient()
  )
  return result.map((r) => makeSomeRequired(r, ['volunteerId']).volunteerId)
}

export async function getLastSessionEndedAtByVolunteerIds(
  volunteerIds: Uuid[],
  minSessionLength: number
): Promise<VolunteerLastSessionEndedAt[]> {
  if (!volunteerIds.length) return []
  const result = await pgQueries.getLastSessionEndedAtByVolunteerIds.run(
    { volunteerIds, minSessionLength },
    getClient()
  )

  return result.map((r) => makeSomeRequired(r, ['volunteerId', 'endedAt']))
}

export async function getSessionCountsSinceByVolunteerIds(
  volunteerIds: Uuid[],
  since: Date,
  minSessionLength: number
): Promise<VolunteerSessionCount[]> {
  if (!volunteerIds.length) return []
  const result = await pgQueries.getSessionCountsSinceByVolunteerIds.run(
    { volunteerIds, since, minSessionLength },
    getClient()
  )

  return result.map((r) => makeSomeRequired(r, ['volunteerId', 'sessionCount']))
}

export async function getSessionFlagsBySessionId(sessionId: Uuid) {
  const result = await pgQueries.getSessionFlagsBySessionId.run(
    { sessionId },
    getClient()
  )

  return result.map((r) => makeSomeRequired(r, ['name', 'sessionFlagId']))
}

export async function updateSessionLastSeen(
  sessionId: Uuid,
  userId: Uuid
): Promise<void> {
  try {
    const result = await pgQueries.updateSessionLastSeen.run(
      { sessionId, userId },
      getClient()
    )
    ensureWriteOk(result)
  } catch (err) {
    if (err instanceof RepoUpdateError) throw err
    throw new RepoUpdateError(err)
  }
}

export async function sessionsWithUnreadDMs(
  userId: Uuid,
  minTimeTutored: number
): Promise<Uuid[]> {
  try {
    const result = await pgQueries.sessionsWithUnreadDMs.run(
      { userId, minTimeTutored },
      getClient()
    )
    return result.map((r) => makeSomeRequired(r, ['id']).id)
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function openSessionToAll(sessionId: Uuid): Promise<boolean> {
  try {
    const rows = await pgQueries.openSessionToAll.run(
      { sessionId },
      getClient()
    )
    return rows.length > 0
  } catch (err) {
    throw new RepoUpdateError(err)
  }
}

export async function getOngoingMatchedSessions(): Promise<OngoingSession[]> {
  try {
    const results = await pgQueries.getOngoingMatchedSessions.run(
      undefined,
      getRoClient()
    )
    return results.map((row) =>
      makeSomeRequired(row, ['id', 'subjectDisplayName', 'durationMinutes'])
    )
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getPendingReviewCount() {
  try {
    const [row] = await pgQueries.getPendingReviewCount.run(
      undefined,
      getClient()
    )
    return makeSomeRequired(row, ['count']).count
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function countStudentsServed(year: number): Promise<number> {
  try {
    const result = await pgQueries.countStudentsServed.run(
      { year },
      getRoClient()
    )
    const count = result[0].count
    if (count === null) {
      throw new Error('Students served count came back null')
    }
    return count
  } catch (err) {
    throw new RepoReadError(err)
  }
}

import * as SessionmeetingsService from '../services/SessionMeetingService'
import * as SessionHoldsService from '../services/SessionHoldsService'
import moment from 'moment'
import { v4 as uuidv4 } from 'uuid'
import * as cache from '../cache'
import { Ulid, Uuid } from '../models/pgUtils'
import config from '../config'
import {
  ACCOUNT_USER_ACTIONS,
  EVENTS,
  HOURS_UTC,
  SESSION_REPORT_REASON,
  SESSION_USER_ACTIONS,
  USER_BAN_REASONS,
  USER_BAN_TYPES,
  USER_ROLES,
  UserSessionFlags,
  USER_SESSION_METRICS,
  UTC_TO_HOUR_MAPPING,
} from '../constants'
import logger from '../logger'
import { DAYS } from '../constants'
import {
  LookupError,
  NotAllowedError,
  SessionJoinError,
  UnauthorizedFeature,
} from '../models/Errors'
import * as NotificationRepo from '../models/Notification'
import { PushToken } from '../models/PushToken'
import { getPushTokensByUserId } from '../models/PushToken'
import * as TranscriptMessagesRepo from '../models/SessionAudioTranscriptMessages/queries'
import {
  LatestSession,
  SessionByIdWithStudentAndVolunteer,
  SessionsToReview,
  SessionTranscript,
  updateSessionFlagsById,
  updateSessionReviewReasonsById,
} from '../models/Session'
import * as SessionRepo from '../models/Session'
import * as StudentRepo from '../models/Student'
import { UserContactInfo } from '../models/User'
import * as UserRepo from '../models/User'
import {
  createAccountAction,
  createSessionAction,
  getSessionRequestedUserAgentFromSessionId,
} from '../models/UserAction'
import * as sessionUtils from '../utils/session-utils'
import { asFactory, asOptional, asString } from '../utils/type-utils'
import * as AnalyticsService from './AnalyticsService'
import { captureEvent } from './AnalyticsService'
import * as AssignmentsService from './AssignmentsService'
import * as AwsService from './AwsService'
import * as AzureService from './AzureService'
import * as PhotoDnaService from './PhotoDnaService'
import * as PushTokenService from './PushTokenService'
import * as NotifyVolunteerService from './NotifyVolunteerService'
import * as VolunteerRepo from '../models/Volunteer'
import * as VolunteerService from './VolunteerService'
import QueueService from './QueueService'
import * as QuillDocService from './QuillDocService'
import SocketService from './SocketService'
import * as WhiteboardService from './WhiteboardService'
import { getUserAgentInfo } from '../utils/parse-user-agent'
import {
  getSessionSubjectAndTopic,
  getSubjectAndTopic,
  SessionWithSubjectAndTopic,
} from '../models/Subjects'
import { TransactionClient, runInTransaction, getClient } from '../db'
import * as SessionAudioRepo from '../models/SessionAudio'
import { SessionMessageType } from '../router/api/sockets'
import * as TeacherService from './TeacherService'
import { getSessionSummaryByUserType } from './SessionSummariesService'
import {
  computeSessionFlags,
  processReportMetrics,
} from './SessionFlagsService'
import * as SurveyService from './SurveyService'
import type { SessionUserRole } from '../types/users'
import * as FeatureFlagsService from './FeatureFlagService'
import type { CurrentSession } from '../types/session'
import { hoursInSeconds, minutesInMs, secondsInMs } from '../utils/time-utils'
import * as ModerationService from './ModerationService'
import * as SessionOfferService from './SessionOfferService'
import * as SessionTranslationService from './SessionTranslationService'
import * as PresenceService from './PresenceService'
import { PRACTICE_SESSION_SUBJECT } from '../constants/subjects'

export async function reviewSession(data: unknown) {
  const { sessionId, reviewed, toReview } =
    sessionUtils.asReviewSessionData(data)
  return SessionRepo.updateSessionReviewedStatusById(
    sessionId,
    reviewed,
    toReview
  )
}

// TODO: Use cursor pagination.
export async function sessionsToReview(
  data: unknown,
  filterBy: { studentFirstName?: string }
): Promise<{
  sessions: SessionsToReview[]
  isLastPage: boolean
}> {
  const page = asString(data)
  const pageNum = parseInt(page) || 1
  const PER_PAGE = 15
  const skip = (pageNum - 1) * PER_PAGE

  const sessions = await SessionRepo.getSessionsToReview(
    PER_PAGE,
    skip,
    filterBy
  )
  const isLastPage = sessions.length < PER_PAGE
  return { sessions, isLastPage }
}

export async function getTimeTutoredForDateRange(
  volunteerId: Ulid,
  fromDate: Date,
  toDate: Date,
  tc?: TransactionClient
): Promise<number> {
  return await SessionRepo.getTotalTimeTutoredForDateRange(
    volunteerId,
    fromDate,
    toDate,
    tc
  )
}

export async function handleDmReporting(
  sessionId: Ulid,
  sessionFlags: UserSessionFlags[],
  client: TransactionClient = getClient()
): Promise<void> {
  await runInTransaction(async (tc: TransactionClient) => {
    await markSessionForReview(sessionId, sessionFlags, tc)
  }, client)
}

export async function reportSession(user: UserContactInfo, data: unknown) {
  const { sessionId, reportReason, reportMessage, source } =
    sessionUtils.asReportSessionData(data)
  const session = await SessionRepo.getSessionById(sessionId)
  // Only matched sessions can be reported
  if (!session.volunteerId) {
    throw new sessionUtils.ReportSessionError('Unable to report this session')
  }
  if (
    !sessionUtils.isSessionParticipant(
      session.studentId,
      session.volunteerId,
      user.id
    )
  ) {
    throw new sessionUtils.ReportSessionError(
      'Only session participants can report a session'
    )
  }

  const reportedBy = user
  const isSessionVolunteer = reportedBy.id === session.volunteerId
  const reportedUserId = isSessionVolunteer
    ? session.studentId
    : session.volunteerId
  await SessionRepo.updateSessionReported(
    sessionId,
    reportReason,
    reportMessage,
    reportedBy.id,
    reportedUserId
  )

  // Autoban users if a session is reported from the recap page (DMs),
  // but never immediately ban for student safety concerns.
  const isBanReason =
    reportReason !== SESSION_REPORT_REASON.STUDENT_SAFETY &&
    (reportReason === SESSION_REPORT_REASON.STUDENT_RUDE || source === 'recap')
  if (isBanReason) {
    if (reportedUserId === session.studentId) {
      await UserRepo.banUserById(
        reportedUserId,
        USER_BAN_TYPES.COMPLETE,
        USER_BAN_REASONS.SESSION_REPORTED
      )
      await createAccountAction({
        userId: reportedUserId,
        action: ACCOUNT_USER_ACTIONS.BANNED,
        sessionId: session.id,
        banReason: reportReason,
      })
      AnalyticsService.captureEvent(reportedUserId, EVENTS.ACCOUNT_BANNED, {
        event: EVENTS.ACCOUNT_BANNED,
        sessionId: session.id,
        banReason: USER_BAN_REASONS.SESSION_REPORTED,
      })
    }

    if (source === 'recap') {
      const sessionFlags = isSessionVolunteer
        ? [UserSessionFlags.coachReportedStudentDm]
        : [UserSessionFlags.studentReportedCoachDm]
      handleDmReporting(sessionId, sessionFlags)
    }
  }

  await processReportMetrics(sessionId)

  // Queue up job to send reporting alert emails
  const emailData = {
    userId: reportedUserId,
    reportedBy: user.email,
    reportReason,
    reportMessage,
    isBanReason,
    sessionId,
  }

  if (session.endedAt) {
    await QueueService.add('EmailSessionReported', { delay: 0 }, emailData)
  } else {
    await cache.save(`${sessionId}-reported`, JSON.stringify(emailData))
  }
}

export async function didSessionEnd(sessionId: Uuid) {
  const session = await SessionRepo.getSessionById(sessionId)
  return !!session.endedAt
}

export async function endSession(
  sessionId: Uuid,
  endedBy: Uuid | null = null,
  isAdmin: boolean = false,
  socketService?: SocketService,
  identifiers?: sessionUtils.RequestIdentifier
): Promise<CurrentSession> {
  const reqIdentifiers = identifiers
    ? sessionUtils.asRequestIdentifiers(identifiers)
    : undefined

  const session = await getCurrentSessionById(sessionId)
  if (session.endedAt) {
    throw new sessionUtils.EndSessionError(
      `Can't end session: ${sessionId} b/c it ended already`
    )
  }
  if (
    !isAdmin &&
    !sessionUtils.isSessionParticipant(
      session.student.id,
      session.volunteer?.id,
      endedBy ? endedBy : null
    )
  )
    throw new sessionUtils.EndSessionError(
      'Only session participants can end a session'
    )

  const endedSession = await runInTransaction(async (tc: TransactionClient) => {
    const endedSession = await SessionRepo.updateSessionToEnd(
      session.id,
      new Date(),
      // NOTE: endedBy is sometimes null when the session is ended by a worker job
      //        due to the session being unmatched for an extended period of time
      endedBy,
      tc
    )

    await AssignmentsService.updateStudentAssignmentAfterSession(
      session.student.id,
      sessionId,
      tc
    )

    if (endedBy && reqIdentifiers)
      await createSessionAction(
        {
          userId: endedBy,
          sessionId: sessionId,
          ...getUserAgentInfo(reqIdentifiers?.userAgent),
          ipAddress: reqIdentifiers.ip,
          action: SESSION_USER_ACTIONS.ENDED,
        },
        tc
      )

    return {
      ...session,
      ...endedSession,
    }
  })

  if (endedSession.volunteerId) {
    await SessionOfferService.maybeRejoinQueue(endedSession.volunteerId)
  }

  await SessionHoldsService.clearSessionHolds(sessionId)
  try {
    await SessionOfferService.onOfferWithdrawn(sessionId)
  } catch (err) {
    logger.error('Failed to withdraw session offer after end session', {
      err,
      sessionId,
    })
  }

  if (socketService) {
    try {
      await socketService.emitSessionChange(sessionId)
    } catch (err) {
      logger.error(`Failed to emit session change after end session`, {
        err,
        sessionId: session.id,
      })
    }
  }

  try {
    await SessionmeetingsService.endMeeting(sessionId)
  } catch (err) {
    logger.error(`Failed to end session meeting`, {
      err,
      sessionId: session.id,
    })
  }

  await QueueService.add(
    'DetectSessionLanguages',
    { delay: 0 },
    {
      sessionId,
    }
  )

  await QueueService.add(
    'ProcessSessionEnded',
    { delay: 0, jobId: `ProcessSessionEnded:${sessionId}` },
    {
      sessionId,
    }
  )

  return endedSession
}

export async function processSessionReported(sessionId: Ulid) {
  try {
    await QueueService.add(
      'EmailSessionReported',
      { delay: 0 },
      JSON.parse(await cache.get(`${sessionId}-reported`))
    )
    await cache.remove(`${sessionId}-reported`)
  } catch (err) {
    // We don't care if the key is not found, since it means
    // that the session wasn't reported.
    if (!(err instanceof cache.KeyNotFoundError)) throw err
  }
}

export async function processSessionTranscript(sessionId: Ulid) {
  try {
    await QueueService.add(
      'ModerateSessionTranscript',
      {
        delay: minutesInMs(2),
        /* attempt to delay until the whiteboard is uploaded to storage */
        attempts: 3,
        backoff: { type: 'exponential', delay: secondsInMs(15) },
      },
      { sessionId }
    )
  } catch (err) {
    throw new Error(
      `Failed to enqueue ModerateSessionTranscript job for session ${sessionId}, err=${err}`
    )
  }
}

async function calculateTimeTutoredGivenFlags(
  session: SessionRepo.GetSessionByIdResult,
  flags: string[]
): Promise<number> {
  if (
    flags.includes(USER_SESSION_METRICS.absentStudent) ||
    flags.includes(USER_SESSION_METRICS.absentVolunteer)
  )
    return 0
  return sessionUtils.calculateTimeTutored(session)
}

export async function processCalculateMetrics(sessionId: Ulid) {
  const session = await SessionRepo.getSessionById(sessionId)
  const timeTutored = await calculateTimeTutoredGivenFlags(
    session,
    session.flags
  )
  await SessionRepo.updateSessionTimeTutored(sessionId, timeTutored)
}

// Sent once per participant, however the session ended, so each side can be
// analyzed as its own person. Unmatched sessions only send the student's event.
// high-line's SESSION_ENDED is separate: it records the user who clicked End.
export async function processSessionEndedAnalytics(sessionId: Ulid) {
  const session = await SessionRepo.getSessionById(sessionId)
  const properties = {
    sessionId: session.id,
    studentId: session.studentId,
    volunteerId: session.volunteerId ?? null,
    subject: session.subject,
    topic: session.topic,
    timeTutoredMs: session.timeTutored ?? 0,
  }
  captureEvent(session.studentId, EVENTS.SESSION_CLOSED, {
    ...properties,
    role: 'student',
  })
  if (session.volunteerId)
    captureEvent(session.volunteerId, EVENTS.SESSION_CLOSED, {
      ...properties,
      role: 'volunteer',
    })
}

export async function processFirstSessionCongratsEmail(sessionId: Ulid) {
  const session =
    await SessionRepo.getSessionByIdWithStudentAndVolunteer(sessionId)
  const fifteenMinutes = 1000 * 60 * 15
  const isLongSession = session.timeTutored
    ? session.timeTutored >= fifteenMinutes
    : false
  const sendStudentFirstSessionCongrats =
    session.student.pastSessionsByRole.asStudent.length === 1 && isLongSession
  const sendVolunteerFirstSessionCongrats =
    session.volunteer?.pastSessionsByRole.asVolunteer.length === 1 &&
    isLongSession
  // send at 11 am EST tomorrow
  const hourToSendTomorrowInMS = moment()
    .utc()
    .startOf('day')
    .add(1, 'day')
    .add(15, 'hour')
    .toDate()
    .getTime()
  const nowInMS = new Date().getTime()
  const delay = hourToSendTomorrowInMS - nowInMS
  if (sendStudentFirstSessionCongrats)
    await QueueService.add(
      'EmailStudentFirstSessionCongrats',
      { delay },
      {
        sessionId: session.id,
      }
    )
  if (sendVolunteerFirstSessionCongrats) {
    await QueueService.add(
      'EmailVolunteerFirstSessionCongrats',
      { delay },
      {
        sessionId: session.id,
      }
    )
  }
}

export async function addDocEditorVersionTo(session: {
  id: Ulid
  toolType: string
  docEditorVersion?: number
}): Promise<void> {
  if (sessionUtils.isSubjectUsingDocumentEditor(session.toolType)) {
    session.docEditorVersion = await QuillDocService.getDocEditorVersion(
      session.id
    )
  }
}

export async function storeAndDeleteQuillDoc(sessionId: Uuid): Promise<void> {
  const quillDoc = await QuillDocService.getCurrentSessionDocEditor(sessionId)
  if (quillDoc)
    await SessionRepo.updateSessionQuillDoc(sessionId, JSON.stringify(quillDoc))
  await QuillDocService.deleteDoc(sessionId)
}

export async function storeAndDeleteWhiteboardDoc(sessionId: Ulid) {
  const whiteboardDoc = await WhiteboardService.getDocIfExist(sessionId)
  if (!whiteboardDoc)
    return logger.info(
      `No whiteboard doc for session ${sessionId} found when attempting to store it`
    )
  const hasWhiteboardDoc = await WhiteboardService.uploadedToStorage(
    sessionId,
    whiteboardDoc
  )
  await SessionRepo.updateSessionHasWhiteboardDoc(sessionId, hasWhiteboardDoc)
  await WhiteboardService.deleteDoc(sessionId)
}

export async function processSessionEditors(sessionId: Ulid) {
  const session = await SessionRepo.getSessionById(sessionId)
  if (sessionUtils.isSubjectUsingDocumentEditor(session.toolType)) {
    await storeAndDeleteQuillDoc(sessionId)
  } else {
    await storeAndDeleteWhiteboardDoc(sessionId)
  }
}

export async function processEmailVolunteer(sessionId: Ulid) {
  const session = await getCurrentSessionById(sessionId)
  if (session.volunteer?.pastSessionsByRole.asVolunteer.length === 1) {
    await QueueService.add(
      'SendNationalTutorCertificateEmail',
      { delay: 0 },
      {
        userId: session.volunteer?.id,
      }
    )
  }

  if (session.volunteer?.pastSessionsByRole.asVolunteer.length === 10) {
    await QueueService.add(
      'EmailVolunteerTenSessionMilestone',
      { delay: 0 },
      {
        volunteerId: session.volunteer.id,
      }
    )
  }
}

/**
 * The worker runs this function every 2 hours at minute 0
 *
 * Get open sessions that were started longer ago than staleThreshold (ms)
 * but no later than the staleThreshold - cron job schedule time
 *
 * Defaults to 12 hours old
 */
export async function getStaleSessions(staleThreshold = 43200000) {
  const cutoffDate = Date.now() - staleThreshold
  const cronJobScheduleTime = 1000 * 60 * 60 * 2 // 2 hours
  const lastCheckedCreatedAtTime = new Date(cutoffDate - cronJobScheduleTime)

  return SessionRepo.getLongRunningSessions(
    lastCheckedCreatedAtTime,
    new Date(cutoffDate)
  )
}

export async function storeSessionPhotoKey(sessionId: Uuid) {
  const sessionPhotoKey = uuidv4()
  await SessionRepo.updateSessionPhotoKey(sessionId, sessionPhotoKey)
  return sessionPhotoKey
}

async function ensureSessionImageUploadAllowed(
  userId: Uuid,
  context: Record<string, unknown>
) {
  if (await FeatureFlagsService.blockSessionImageUpload(userId)) {
    throw new UnauthorizedFeature({
      message:
        'User attempting to upload image while session image upload is blocked',
      context: { userId, ...context },
    })
  }
}

export async function getImageAndUploadUrl(data: unknown, userId: Uuid) {
  const sessionId = asString(data)
  await ensureSessionImageUploadAllowed(userId, { sessionId })
  const sessionPhotoKey = await storeSessionPhotoKey(sessionId)
  const uploadUrl = await AwsService.getSessionPhotoUploadUrl(sessionPhotoKey)
  const bucketName = config.awsS3.sessionPhotoBucket
  const imageUrl = `https://${bucketName}.s3.amazonaws.com/${sessionPhotoKey}`
  return { uploadUrl, imageUrl }
}

export async function adminFilteredSessions(data: unknown) {
  const {
    showBannedUsers,
    showTestUsers,
    minSessionLength,
    sessionActivityFrom,
    sessionActivityTo,
    minMessagesSent,
    studentRating,
    volunteerRating,
    firstTimeStudent,
    firstTimeVolunteer,
    isReported,
    page,
  } = sessionUtils.asAdminFilteredSessionsData(data)
  const PER_PAGE = 15
  const pageNum = parseInt(page) || 1
  const skip = (pageNum - 1) * PER_PAGE
  const oneDayInMS = 1000 * 60 * 60 * 24
  const estTimeOffset = 1000 * 60 * 60 * 4

  // Add a day to the sessionActivityTo to make it inclusive for the activity range: [sessionActivityFrom, sessionActivityTo]
  const inclusiveSessionActivityTo = new Date(
    new Date(sessionActivityTo).getTime() + oneDayInMS + estTimeOffset
  )
  const offsetSessionActivityFrom = new Date(
    new Date(sessionActivityFrom).getTime() + estTimeOffset
  )

  const sessions = await SessionRepo.getSessionsForAdminFilter(
    offsetSessionActivityFrom,
    inclusiveSessionActivityTo,
    PER_PAGE,
    skip,
    {
      firstTimeStudent: !!firstTimeStudent,
      firstTimeVolunteer: !!firstTimeVolunteer,
      showTestUsers: !!showTestUsers,
      showBannedUsers: !!showBannedUsers,
      reported: !!isReported,
      messageCount: minMessagesSent ? Number(minMessagesSent) : undefined,
      sessionLength: minSessionLength ? Number(minSessionLength) : undefined,
      volunteerRating: volunteerRating ? Number(volunteerRating) : undefined,
      studentRating: studentRating ? Number(studentRating) : undefined,
    }
  )
  const isLastPage = sessions.length < PER_PAGE
  return { sessions, isLastPage }
}

export async function adminSessionView(
  data: unknown
): Promise<SessionByIdWithStudentAndVolunteer> {
  const sessionId = asString(data)
  const session =
    await SessionRepo.getSessionByIdWithStudentAndVolunteer(sessionId)

  if (
    sessionUtils.isSubjectUsingDocumentEditor(session.toolType) &&
    !session.endedAt
  ) {
    const quillDoc = await QuillDocService.getDoc(sessionId)
    session.quillDoc = JSON.stringify(quillDoc)
  }

  const sessionUserAgent =
    await getSessionRequestedUserAgentFromSessionId(sessionId)
  const bucket: keyof typeof config.awsS3 = 'sessionPhotoBucket'

  let sessionPhotos = []
  if (sessionUtils.isSubjectUsingDocumentEditor(session.toolType)) {
    const photos = await AzureService.getSasUrlsInFolder(
      config.appStorageAccountName,
      config.appStorageAccountAccessKey,
      config.sessionsStorageContainer,
      `${sessionId}/images/`,
      { permissions: ['r'], expiresInSeconds: 10 * 60 }
    )
    sessionPhotos = photos.map((photo) => photo.url)
  } else
    sessionPhotos = await AwsService.getObjects(bucket, session.photos || [])

  return {
    ...session,
    userAgent: sessionUserAgent,
    photos: sessionPhotos,
  }
}

export async function startSession(
  user: UserContactInfo,
  data: sessionUtils.StartSessionData & {
    presessionSurvey?: SurveyService.SaveSurveyAndSubmissions
  }
): Promise<CurrentSession> {
  const {
    subject,
    topic,
    assignmentId,
    presessionSurvey,
    docEditorVersion,
    userAgent,
    ip,
    requestedVolunteerId,
  } = data

  const subjectAndTopic = await getSubjectAndTopic(subject, topic)
  if (!subjectAndTopic) {
    throw new sessionUtils.StartSessionError({
      message: `Invalid topic and subject combination`,
      clientMessage: 'Whoops, that subject and topic combination is wrong!',
      context: { userId: user.id, topic, subject },
    })
  }

  if (user.roleContext.isActiveRole('volunteer')) {
    throw new sessionUtils.StartSessionError({
      message: 'Volunteer attempting to create session',
      clientMessage: 'A coach cannot create a new session.',
      context: { userId: user.id },
    })
  }

  const isUserBanned = user.banType === USER_BAN_TYPES.COMPLETE
  if (isUserBanned) {
    throw new sessionUtils.StartSessionError({
      message: 'Complete-banned student attempting to create session',
      context: { userId: user.id },
    })
  }

  const currentSession = await SessionRepo.getCurrentSessionByUserId(user.id)
  if (currentSession) {
    throw new sessionUtils.StartSessionError({
      message: 'Student with active session attempting to create session',
      clientMessage: 'You already have an active session!',
      context: { userId: user.id, sessionId: currentSession.id },
    })
  }

  if (requestedVolunteerId) {
    const volunteer = await VolunteerRepo.getVolunteerContactInfoById(
      requestedVolunteerId,
      { banned: false, deactivated: false, testUser: false }
    )
    if (!volunteer) {
      throw new sessionUtils.StartSessionError({
        message: 'Requested volunteer unavailable',
        clientMessage: 'Your requested coach is not available right now.',
        context: { userId: user.id, requestedVolunteerId },
      })
    }
    if (
      !(await VolunteerService.canRequestSubjectWithVolunteer(
        requestedVolunteerId,
        subject
      ))
    ) {
      throw new sessionUtils.StartSessionError({
        message: 'Requested volunteer cannot tutor this subject',
        clientMessage:
          'This coach is not available for that subject. Please choose another subject.',
        context: { userId: user.id, requestedVolunteerId, subject },
      })
    }
    const activeVolunteerIds =
      await SessionRepo.getActiveSessionsWithVolunteers()
    if (activeVolunteerIds.includes(requestedVolunteerId)) {
      throw new sessionUtils.StartSessionError({
        message: 'Requested volunteer in another session',
        clientMessage: 'Your requested coach is currently in another session.',
        context: { userId: user.id, requestedVolunteerId },
      })
    }
  }

  const isOffering =
    !requestedVolunteerId &&
    subject !== PRACTICE_SESSION_SUBJECT &&
    user.banType !== USER_BAN_TYPES.SHADOW &&
    !(await StudentRepo.isTestUser(user.id)) &&
    (await FeatureFlagsService.isSessionOffersEnabled(user.id))

  const newSession = await runInTransaction(async (tc: TransactionClient) => {
    const newSession = await SessionRepo.createSession(
      {
        studentId: user.id,
        subject,
        isShadowBanned: user.banType === USER_BAN_TYPES.SHADOW,
        requestedVolunteerId,
      },
      tc
    )

    if (assignmentId) {
      await AssignmentsService.linkSessionToAssignment(
        user.id,
        newSession.id,
        assignmentId,
        tc
      )
    }

    if (presessionSurvey) {
      await SurveyService.saveUserSurvey(
        user.id,
        { ...presessionSurvey, sessionId: newSession.id },
        tc
      )
    }

    await createSessionAction(
      {
        userId: user.id,
        sessionId: newSession.id,
        ...getUserAgentInfo(userAgent),
        ipAddress: ip,
        action: SESSION_USER_ACTIONS.REQUESTED,
      },
      tc
    )

    return newSession
  })

  let isBeingOffered = false
  if (isOffering)
    isBeingOffered = await SessionOfferService.hideFromSessionList(newSession)

  await saveSessionToCache({
    sessionId: newSession.id,
    topicId: subjectAndTopic.topicId,
    subjectId: subjectAndTopic.subjectId,
    topicName: subjectAndTopic.topicName,
    subjectName: subjectAndTopic.subjectName,
  })

  // TODO: Remove after midtown clean-up.
  if (
    sessionUtils.isSubjectUsingDocumentEditor(subjectAndTopic.toolType) &&
    docEditorVersion === 2
  ) {
    // Save doc editor version before `beginRegularNotifications` to avoid
    // a client calling `currentSession` and looking for this value before it's set.
    await QuillDocService.ensureDocumentUpdateExists(newSession.id)
  }

  const isZwibserveEnabled = await FeatureFlagsService.isZwibserveEnabled(
    user.id
  )
  if (isZwibserveEnabled) {
    await cache.sadd(config.cacheKeys.zwibserveSessions, newSession.id)
  }

  if (isBeingOffered) await SessionOfferService.makeInitialOffer(newSession)

  const isUserShadowBanned = user.banType === USER_BAN_TYPES.SHADOW
  if (!isUserShadowBanned) {
    if (requestedVolunteerId) {
      await NotifyVolunteerService.notifyRequestedVolunteer(
        newSession,
        requestedVolunteerId
      )
    } else if (!isBeingOffered) {
      await NotifyVolunteerService.beginRegularNotifications(newSession)
      await PresenceService.expectPassiveCoachesToRespondTo(newSession)
    }
  }

  await QueueService.add(
    'EndUnmatchedSession',
    {
      delay: minutesInMs(45),
      jobId: `EndUnmatchedSession:${newSession.id}`,
    },
    {
      sessionId: newSession.id,
    }
  )

  return {
    ...newSession,
    docEditorVersion,
  }
}

// TODO: Remove after midtown clean-up.
export async function checkSession(data: unknown) {
  const sessionId = asString(data)
  const session = await SessionRepo.getSessionById(sessionId)
  return session.id
}

export async function currentSession(userId: Uuid) {
  const session = await SessionRepo.getCurrentSessionByUserId(userId)
  if (session) {
    await addDocEditorVersionTo(session)
    if (session.studentId === userId)
      await addVolunteerPublicProfileStatsTo(session)
  }
  return session
}

export async function addVolunteerPublicProfileStatsTo(
  session: CurrentSession
): Promise<void> {
  if (!session.volunteer) return
  try {
    session.volunteer.publicProfileStats =
      await VolunteerService.getInfoSharedWithStudents(session.volunteer.id)
  } catch (err) {
    logger.error('Failed to fetch volunteer shared info for session', {
      err,
      volunteerId: session.volunteer.id,
      sessionId: session.id,
    })
  }
}

// TODO: Make sure all callers of SessionRepo.getSessionById call this function instead
export async function getSessionById(
  sessionId: Uuid,
  tc?: TransactionClient
  // TODO: Create a domain type for `Session` based on usage
): Promise<SessionRepo.GetSessionByIdResult> {
  return SessionRepo.getSessionById(sessionId, tc)
}

export async function getCurrentSessionById(
  sessionId: Uuid,
  tc?: TransactionClient
): Promise<CurrentSession> {
  const session = await SessionRepo.getCurrentSessionBySessionId(sessionId, tc)
  if (!session) throw new Error(`Session data for ${sessionId} not found`)
  await addDocEditorVersionTo(session)
  return session
}

export async function getRecapSessionForDms(
  sessionId: Uuid,
  userId: Ulid,
  isTeacher: boolean
) {
  const session = await getCurrentSessionById(sessionId)
  await ensureCanViewSessionRecap(session, userId, isTeacher)
  return session
}

export async function getLatestSession(
  userId: Ulid,
  role: SessionUserRole
): Promise<LatestSession | undefined> {
  return await SessionRepo.getLatestSession(userId, role)
}

export async function sessionTimedOut(user: UserContactInfo, data: unknown) {
  const { sessionId, timeout, ip, userAgent } =
    sessionUtils.asSessionTimedOutData(data)
  await createSessionAction({
    userId: user.id,
    sessionId: sessionId,
    ...getUserAgentInfo(userAgent),
    ipAddress: ip,
    action:
      timeout === 15
        ? SESSION_USER_ACTIONS.TIMED_OUT_15_MINS
        : SESSION_USER_ACTIONS.TIMED_OUT_45_MINS,
  })
}

export async function publicSession(data: unknown) {
  const sessionId = asString(data)
  return SessionRepo.getPublicSessionById(sessionId)
}

export async function getSessionNotifications(data: unknown) {
  const sessionId = asString(data)
  return NotificationRepo.getSessionNotificationsWithSessionId(sessionId)
}

async function translateEarlierMessages(sessionId: Uuid) {
  try {
    const translations =
      await SessionTranslationService.translateEarlierMessages(sessionId)
    for (const translation of translations)
      SocketService.getInstance().emitSessionTranslation(translation)
  } catch (err) {
    logger.error('Failed to send earlier translations', { err, sessionId })
  }
}

export async function joinSession(
  user: UserContactInfo,
  sessionId: Ulid,
  data: {
    ipAddress?: string
    userAgent?: string
    joinedFrom?: string
  }
): Promise<CurrentSession> {
  const session = await ensureCanJoinSession(user, sessionId)

  const sessionAnalyticsData = {
    userId: user.id,
    sessionId: session.id,
    ...getUserAgentInfo(data.userAgent ? data.userAgent : ''),
    ipAddress: data.ipAddress,
  }

  const isVolunteer = user.roleContext.isActiveRole('volunteer')
  const isInitialVolunteerJoin = isVolunteer && !session.volunteerId
  if (isInitialVolunteerJoin) {
    const exclusiveTo = sessionUtils.getRequestedVolunteerIdIfWaiting(session)
    const wasExclusiveRequest = !!exclusiveTo
    const wasRequestedVolunteer = exclusiveTo === user.id

    await ensureVolunteerHasNoOpenSession(user.id, session.id)

    try {
      await SessionRepo.updateSessionVolunteerById(session.id, user.id)
      const { volunteerId } = await SessionRepo.getSessionById(session.id)
      if (volunteerId !== user.id)
        throw new Error('Another volunteer joined first')
      session.volunteerId = user.id
    } catch (err) {
      throw new SessionJoinError({
        message: 'A volunteer has already joined the session',
        clientMessage: VOLUNTEER_ALREADY_JOINED_MESSAGE,
        clientTitle: VOLUNTEER_ALREADY_JOINED_TITLE,
        context: { sessionId: session.id, joiningUserId: user.id },
        cause: err,
      })
    }

    void translateEarlierMessages(session.id)

    try {
      await SessionOfferService.onSessionJoined(session.id, user.id)
    } catch (err) {
      logger.error('Failed to close session offer after join', {
        err,
        userId: user.id,
        sessionId: session.id,
      })
    }

    try {
      await SocketService.getInstance().emitSessionChange(session.id)
    } catch (err) {
      logger.error(`Failed to emit session change after volunteer join`, {
        err,
        userId: user.id,
        sessionId: session.id,
      })
    }

    // Check if this session or this volunteer are part of any session holds, and clear them if so.
    await SessionHoldsService.clearSessionHolds(session.id) // @TODO: Also emit events here.
    await SocketService.getInstance().emitSessionChange(session.id)

    try {
      await createSessionAction({
        ...sessionAnalyticsData,
        action: SESSION_USER_ACTIONS.JOINED,
      })
      // Only attach exclusive metadata when this join actually converted an
      // exclusive request. Keeps the regular SESSION_JOINED / SESSION_MATCHED
      // event shape identical to pre-experiment so PostHog's property
      // catalog doesn't get experiment-bloat on the broader events.
      const exclusiveProps = wasExclusiveRequest
        ? { wasExclusiveRequest: true, wasRequestedVolunteer }
        : {}
      captureEvent(user.id, EVENTS.SESSION_JOINED, {
        sessionId: session.id,
        joinedFrom: data.joinedFrom || '',
        ...exclusiveProps,
      })
      captureEvent(session.studentId, EVENTS.SESSION_MATCHED, {
        sessionId: session.id,
        ...exclusiveProps,
      })
    } catch (error) {
      logger.error(`Failed to log session join actions.`, {
        err: error,
        userId: user.id,
        sessionId: session.id,
      })
    }

    try {
      const pushTokens = await getPushTokensByUserId(session.studentId)
      if (pushTokens && pushTokens.length > 0) {
        const tokens = pushTokens.map((token: PushToken) => token.token)
        await PushTokenService.sendVolunteerJoined(
          session.id,
          session.topic,
          session.subject,
          tokens
        )
      }
    } catch (error) {
      logger.error(`Failed to send FCM notifications to student.`, {
        err: error,
        studentId: session.studentId,
        userId: user.id,
        sessionId: session.id,
      })
    }
  }

  const isStudent = user.roleContext.isActiveRole('student')
  if (!isInitialVolunteerJoin || isStudent) {
    try {
      await createSessionAction({
        ...sessionAnalyticsData,
        action: SESSION_USER_ACTIONS.REJOINED,
      })
      captureEvent(user.id, EVENTS.SESSION_REJOINED, {
        event: EVENTS.SESSION_REJOINED,
        sessionId: session.id,
      })
    } catch (error) {
      logger.error(`Failed to log session rejoined session actions`, {
        err: error,
        userId: user.id,
        sessionId: session.id,
      })
    }
  }

  return session
}

const VOLUNTEER_ALREADY_JOINED_MESSAGE =
  'Another volunteer has already joined this session. Thanks for trying, we really appreciate it!'
const VOLUNTEER_ALREADY_JOINED_TITLE = 'Session Fulfilled'

const VOLUNTEER_IN_ANOTHER_SESSION_MESSAGE =
  'You already have a session open. Select OK, then use the banner at the top of the page to return to it or end it.'
const VOLUNTEER_IN_ANOTHER_SESSION_TITLE = 'Already in a session'

const FAILED_JOIN_REASONS = {
  SESSION_HAS_ALREADY_ENDED: 'SESSION_HAS_ALREADY_ENDED',
  STUDENT_CAN_NOT_BE_VOLUNTEER: 'STUDENT_CAN_NOT_BE_VOLUNTEER',
  SESSION_ALREADY_HAS_A_VOLUNTEER: 'SESSION_ALREADY_HAS_A_VOLUNTEER',
  CAN_NOT_BE_YOUR_OWN_VOLUNTEER: 'CAN_NOT_BE_YOUR_OWN_VOLUNTEER',
  VOLUNTEER_IN_ANOTHER_SESSION: 'VOLUNTEER_IN_ANOTHER_SESSION',
} as const

const SESSION_JOIN_ERROR_CODES = {
  SESSION_ENDED: 'SESSION_ENDED',
} as const

async function ensureVolunteerHasNoOpenSession(
  volunteerId: Ulid,
  sessionId: Ulid
) {
  const openSessionId = await SessionRepo.getCurrentSessionIdByVolunteerId(
    volunteerId,
    getClient()
  )
  if (!openSessionId || openSessionId === sessionId) return

  await SessionRepo.updateSessionFailedJoinsById(
    sessionId,
    volunteerId,
    FAILED_JOIN_REASONS.VOLUNTEER_IN_ANOTHER_SESSION
  )
  throw new SessionJoinError({
    message: 'Volunteer with an open session attempting to join another',
    clientMessage: VOLUNTEER_IN_ANOTHER_SESSION_MESSAGE,
    clientTitle: VOLUNTEER_IN_ANOTHER_SESSION_TITLE,
    context: { sessionId, joiningUserId: volunteerId, openSessionId },
  })
}

// TODO(alex.lindsay): Audit all these session join failure reasons and failure state.
export async function ensureCanJoinSession(
  user: UserContactInfo,
  sessionId: Ulid
): Promise<CurrentSession> {
  const session = await getCurrentSessionById(sessionId)
  const isStudent = user.roleContext.isActiveRole('student')
  const isVolunteer = user.roleContext.isActiveRole('volunteer')

  const sessionUserIds = [
    session.studentId,
    session.volunteerId,
    user.id,
  ].filter((id) => !!id) as Ulid[]
  const banStatuses = await UserRepo.getUsersBanStatuses(sessionUserIds)

  // Sessions containing complete-banned users may not be joined by anyone
  if (banStatuses.some((status) => status.banType === 'complete')) {
    throw new SessionJoinError({
      message: 'Attempting to join session with complete-banned user',
      context: { banStatuses, sessionId, joiningUserId: user.id },
    })
  }

  const isShadowBanned = (id?: Ulid): boolean => {
    return (
      !!id &&
      banStatuses.some(
        (status) => status.id === id && status.banType === 'shadow'
      )
    )
  }

  const hasShadowBannedVolunteer = isVolunteer && isShadowBanned(user.id)
  if (hasShadowBannedVolunteer) {
    throw new SessionJoinError({
      message: 'Shadow-banned volunteer attempting to join session',
      context: { sessionId, joiningUserId: user.id },
    })
  }

  // Allow shadow-banned students to create sessions.
  // Only admins may join these sessions.
  const hasShadowBannedStudent = isShadowBanned(session.studentId)
  if (hasShadowBannedStudent && isVolunteer && !user.roleContext.isAdmin()) {
    throw new SessionJoinError({
      message: 'Volunteer attempting to join session of shadow-banned student',
      context: { sessionId, joiningUserId: user.id },
    })
  }

  if (session.endedAt) {
    await SessionRepo.updateSessionFailedJoinsById(
      session.id,
      user.id,
      FAILED_JOIN_REASONS.SESSION_HAS_ALREADY_ENDED
    )

    throw new SessionJoinError({
      message: 'Attempting to join ended session',
      clientMessage: isVolunteer
        ? 'The student has already ended this session. Thanks for trying, we really appreciate it!'
        : 'This session has ended. You can request a new session on the dashboard!',
      clientTitle: 'Session Ended',
      code: sessionUtils.isSessionParticipant(
        session.studentId,
        session.volunteerId,
        user.id
      )
        ? SESSION_JOIN_ERROR_CODES.SESSION_ENDED
        : undefined,
      context: { sessionId, joiningUserId: user.id },
    })
  }

  if (isStudent && session.studentId !== user.id) {
    await SessionRepo.updateSessionFailedJoinsById(
      session.id,
      user.id,
      FAILED_JOIN_REASONS.STUDENT_CAN_NOT_BE_VOLUNTEER
    )
    throw new SessionJoinError({
      message: "Student attempting to join session another student's session",
      clientMessage: `Whoops! You can't join another student's session.`,
      context: { sessionId, joiningUserId: user.id },
    })
  }

  if (isVolunteer && !user.approved) {
    throw new SessionJoinError({
      message: 'Un-approved volunteer attempting to join session',
      clientMessage:
        'Your account must be approved before you can join a session.',
      context: { sessionId, joiningUserId: user.id },
    })
  }

  const pendingRequestedVolunteerId =
    sessionUtils.getRequestedVolunteerIdIfWaiting(session)
  if (
    isVolunteer &&
    pendingRequestedVolunteerId &&
    pendingRequestedVolunteerId !== user.id
  ) {
    throw new SessionJoinError({
      message: 'Session is reserved for another tutor',
      clientMessage:
        'This student is waiting for another tutor. Please choose another session.',
      clientTitle: 'Session Unavailable',
      context: { sessionId, joiningUserId: user.id },
    })
  }

  if (isVolunteer && session.volunteerId && session.volunteerId !== user.id) {
    await SessionRepo.updateSessionFailedJoinsById(
      session.id,
      user.id,
      FAILED_JOIN_REASONS.SESSION_ALREADY_HAS_A_VOLUNTEER
    )
    throw new SessionJoinError({
      message: 'A volunteer has already joined the session',
      clientMessage: VOLUNTEER_ALREADY_JOINED_MESSAGE,
      clientTitle: VOLUNTEER_ALREADY_JOINED_TITLE,
      context: { sessionId, joiningUserId: user.id },
    })
  }

  if (isVolunteer && session.studentId === user.id) {
    await SessionRepo.updateSessionFailedJoinsById(
      session.id,
      user.id,
      FAILED_JOIN_REASONS.CAN_NOT_BE_YOUR_OWN_VOLUNTEER
    )
    throw new SessionJoinError({
      message: 'User attempting to join own session as both student and coach',
      clientMessage: 'You cannot join your own session!',
      context: { sessionId, joiningUserId: user.id },
    })
  }

  return session
}

// TODO: we don't know the shape of the user coming from a socket. user is provided from the client at the moment
export async function saveMessage(
  user: any,
  createdAt: Date,
  data: {
    sessionId: Ulid
    message: string
    type?: SessionMessageType
    saidAt?: Date // @TODO Improve typing to handle different types of messages
  }
): Promise<string> {
  const { sessionId, message } = sessionUtils.asSaveMessageData(data)
  const session = await SessionRepo.getSessionById(sessionId)
  if (
    !sessionUtils.isSessionParticipant(
      session.studentId,
      session.volunteerId,
      asString(user.id)
    )
  )
    throw new Error('Only session participants are allowed to send messages')

  if (data.type === 'audio-transcription') {
    return await TranscriptMessagesRepo.insertSessionAudioTranscriptMessage({
      userId: user.id,
      sessionId,
      message,
      saidAt: data.saidAt!,
    })
  } else {
    return await SessionRepo.addMessageToSessionById(
      sessionId,
      user.id,
      message
    )
  }
}

export async function generateWaitTimeHeatMap(startDate: Date, endDate: Date) {
  const heatMap = sessionUtils.createEmptyHeatMap()
  const map = await SessionRepo.getSessionsWithAvgWaitTimePerDayAndHour(
    startDate,
    endDate
  )

  for (const entry of map) {
    const day = moment().weekday(entry.day).format('dddd')
    const hour = UTC_TO_HOUR_MAPPING[entry.hour as HOURS_UTC]
    heatMap[day as DAYS][hour] = entry.averageWaitTime
  }

  return heatMap
}

export async function generateAndStoreWaitTimeHeatMap(
  startDate: Date,
  endDate: Date
): Promise<sessionUtils.HeatMap> {
  const heatMap = await generateWaitTimeHeatMap(startDate, endDate)
  await cache.save(
    config.cacheKeys.waitTimeHeatMapAllSubjects,
    JSON.stringify(heatMap)
  )
  return heatMap
}

export async function getWaitTimeHeatMap( // @TODO Move to RealtimeStatsService
  user: UserContactInfo
): Promise<sessionUtils.HeatMap> {
  if (user.roleContext.isActiveRole('student'))
    throw new NotAllowedError('Only volunteers may view the heat map')
  try {
    const heatMap = await cache.get(config.cacheKeys.waitTimeHeatMapAllSubjects)
    return JSON.parse(heatMap)
  } catch (err) {
    if (err instanceof cache.KeyNotFoundError) {
      const lastMonday = moment()
        .utc()
        .startOf('isoWeek')
        .subtract(1, 'week')
        .toDate()
      const lastSunday = moment()
        .utc()
        .endOf('isoWeek')
        .subtract(1, 'week')
        .toDate()
      const heatMap = await generateAndStoreWaitTimeHeatMap(
        lastMonday,
        lastSunday
      )
      return heatMap
    }
    throw err
  }
}

export const asSessionHistoryFilter = asFactory<SessionHistoryFilter>({
  studentFirstName: asOptional(asString),
  volunteerFirstName: asOptional(asString),
  studentId: asOptional(asString),
  subjectName: asOptional(asString),
  volunteerId: asOptional(asString),
})
export type SessionHistoryFilter = {
  studentFirstName?: string
  volunteerFirstName?: string
  studentId?: Ulid
  subjectName?: string
  volunteerId?: Ulid
}

export async function getSessionHistory(
  userId: Ulid,
  filter: SessionHistoryFilter
) {
  return SessionRepo.getFilteredSessionHistory(userId, filter)
}

export async function getTotalSessionHistory(
  userId: Ulid,
  filter: SessionHistoryFilter = {}
) {
  return SessionRepo.getFilteredSessionHistoryTotalCount(userId, filter)
}

export async function getVolunteerFirstSessionDate(volunteerId: Ulid) {
  return SessionRepo.getVolunteerFirstSessionDate(volunteerId)
}

async function ensureCanViewSessionRecap(
  session: { studentId: Ulid; volunteerId?: Ulid },
  userId: Ulid,
  isTeacher: boolean
): Promise<void> {
  if (!isTeacher) {
    if (
      !sessionUtils.isSessionParticipant(
        session.studentId,
        session.volunteerId,
        userId
      )
    ) {
      throw new NotAllowedError(
        'Only session participants are allowed to view this session'
      )
    }
  } else {
    const studentsInClasses =
      await TeacherService.getAllStudentsForTeacher(userId)

    if (!studentsInClasses.includes(session.studentId)) {
      throw new NotAllowedError(
        'Teacher can only view sessions for students in their classes'
      )
    }
  }
}

export async function getSessionRecap(
  sessionId: Ulid,
  userId: Ulid,
  isTeacher: boolean
): Promise<SessionRepo.SessionForSessionRecap> {
  const session = await SessionRepo.getSessionRecap(sessionId)
  await ensureCanViewSessionRecap(session, userId, isTeacher)

  return session
}

export async function isEligibleForSessionRecap(
  sessionId: Ulid
): Promise<boolean> {
  if (await SessionRepo.sessionHasBannedParticipant(sessionId)) return false
  const session = await SessionRepo.getSessionById(sessionId)
  // time_tutored reads 0 until ProcessSessionEnded stores it, and the chat asks
  // a few seconds after the end, so work out the value the job will store.
  const unsavedTimeTutored =
    session.timeTutored === 0
      ? await calculateTimeTutoredGivenFlags(session, [
          // Stored flags keep an absence that messages sent after the end
          // would hide from a recompute.
          ...session.flags,
          ...(await computeSessionFlags(session)),
        ])
      : undefined
  return SessionRepo.isInSessionHistory(
    session.id,
    session.studentId,
    unsavedTimeTutored
  )
}

export enum DmIneligibilityReason {
  SessionHasBannedParticipant = 'SessionHasBannedParticipant',
  NotSessionParticipant = 'NotSessionParticipant',
  Other = 'Other',
}
export async function isRecapDmsAvailable(
  sessionId: Ulid,
  userId: Ulid
): Promise<{ eligible: boolean; ineligibleReason?: DmIneligibilityReason }> {
  const hasBannedParticipant =
    await SessionRepo.sessionHasBannedParticipant(sessionId)
  if (hasBannedParticipant)
    return {
      eligible: false,
      ineligibleReason: DmIneligibilityReason.SessionHasBannedParticipant,
    }
  const session = await SessionRepo.getSessionById(sessionId)
  const volunteerId = session.volunteerId
  const studentId = session.studentId
  if (!volunteerId || !studentId) {
    logger.warn(
      'isRecapDmsAvailable: Bad state - session is missing either student or volunteer',
      {
        sessionId,
        volunteerId,
        studentId,
      }
    )
    return { eligible: false, ineligibleReason: DmIneligibilityReason.Other }
  }
  const isVolunteer = userId === volunteerId
  const isStudent = userId === studentId
  if (!isVolunteer && !isStudent)
    return {
      eligible: false,
      ineligibleReason: DmIneligibilityReason.NotSessionParticipant,
    }

  return { eligible: true }
}

export async function isSessionStudentDmsEnabled(
  sessionId: Ulid,
  userId: Ulid
): Promise<boolean> {
  const session = await SessionRepo.getSessionById(sessionId)
  if (
    !sessionUtils.isSessionParticipant(
      session.studentId,
      session.volunteerId,
      userId
    )
  ) {
    throw new NotAllowedError(
      'Only session participants are allowed to view this session'
    )
  }
  return FeatureFlagsService.isDirectMessagesEnabled(session.studentId)
}

export async function getStudentSessionDetails(
  studentId: Ulid,
  teacherId: Ulid
) {
  const sessions = await SessionRepo.getStudentSessionDetails(studentId)

  if (!(await FeatureFlagsService.getSessionSummaryFeatureFlag(teacherId))) {
    return sessions
  } else {
    const sessionsWithSummaries = []

    for (const session of sessions) {
      const sessionSummary = await getSessionSummaryByUserType(
        session.id,
        USER_ROLES.TEACHER
      )
      sessionsWithSummaries.push({ ...session, summary: sessionSummary })
    }

    return sessionsWithSummaries
  }
}

function isQualifiedFallIncentiveSession(
  session: SessionRepo.FallIncentiveSession
) {
  const tenMinutes = 1000 * 60 * 10
  return (
    !session.flags.includes(USER_SESSION_METRICS.absentStudent) &&
    !session.flags.includes(USER_SESSION_METRICS.absentVolunteer) &&
    session.timeTutored > tenMinutes &&
    session.totalMessages >= 15 &&
    !session.reported
  )
}

export async function isSessionQualifiedForFallIncentive(
  sessionId: Ulid
): Promise<boolean> {
  const session = await SessionRepo.getSessionById(sessionId)
  const messages = await SessionRepo.getMessagesForFrontend(sessionId)
  return isQualifiedFallIncentiveSession({
    ...session,
    totalMessages: messages.length,
  })
}

export async function updateSessionAudio(
  sessionId: string,
  updates: SessionAudioRepo.UpdateSessionAudioPayload
): Promise<SessionAudioRepo.SessionAudio> {
  const updated = await SessionAudioRepo.updateSessionAudio({
    sessionId,
    ...updates,
  })
  if (!updated)
    throw new LookupError('Audio does not exist for the given session')
  return updated
}

export async function getSessionTranscript(
  sessionId: string
): Promise<SessionTranscript> {
  const messages = await SessionRepo.getSessionTranscriptItems(sessionId)
  return {
    sessionId,
    messages,
  }
}

export async function markSessionForReview(
  sessionId: string,
  sessionFlags: UserSessionFlags[],
  tc: TransactionClient = getClient()
): Promise<void> {
  await runInTransaction(async (tc: TransactionClient) => {
    await updateSessionFlagsById(sessionId, sessionFlags, tc)
    await updateSessionReviewReasonsById(sessionId, sessionFlags, false, tc)
  }, tc)
}

export async function isSessionFulfilled(sessionId: Uuid): Promise<boolean> {
  return SessionRepo.isSessionFulfilled(sessionId)
}

export async function getVolunteersInSessions(): Promise<Set<Ulid>> {
  const volunteers = await SessionRepo.getVolunteersInSessions()
  return new Set(volunteers)
}

export async function addSessionSmsNotification(
  sessionId: Uuid,
  volunteerId: Uuid,
  priorityGroupName: string = '',
  messageCarrierId?: string
) {
  await SessionRepo.addSessionNotification(sessionId, {
    wasSuccessful: !!messageCarrierId,
    messageId: messageCarrierId,
    volunteer: volunteerId,
    type: 'initial',
    method: 'sms',
    priorityGroup: priorityGroupName,
  })
}

export async function isZwibserveSession(sessionId: Uuid) {
  const members = await cache.smembers(config.cacheKeys.zwibserveSessions)
  return members.includes(sessionId)
}

function getSessionCacheKey(sessionId: Ulid) {
  return `SESSION-INFO-${sessionId}`
}

async function saveSessionToCache(
  args: SessionWithSubjectAndTopic
): Promise<void> {
  const cacheKey = getSessionCacheKey(args.sessionId)
  const ttlSeconds = hoursInSeconds(2)
  await cache.saveWithExpiration(cacheKey, JSON.stringify(args), ttlSeconds)
}

export async function getSessionInfo(
  sessionId: Ulid
): Promise<SessionWithSubjectAndTopic> {
  const cachedSession = await getCachedSession(sessionId)
  if (cachedSession) {
    return cachedSession
  }
  const result = await getSessionSubjectAndTopic(sessionId)
  if (result) {
    return result
  }
  throw new Error(
    `Could not find session info for session with ID ${sessionId}`
  )
}

async function getCachedSession(
  sessionId: Ulid
): Promise<undefined | SessionWithSubjectAndTopic> {
  try {
    const cacheResults = await cache.getIfExists(getSessionCacheKey(sessionId))
    if (cacheResults) {
      return JSON.parse(cacheResults)
    }
  } catch (error) {
    logger.error('Failed to get session info from cache', {
      sessionId,
      err: error,
    })
  }
}

export async function updateSessionLastSeen(
  sessionId: Ulid,
  userId: Ulid
): Promise<void> {
  await SessionRepo.updateSessionLastSeen(sessionId, userId)
}

export async function sessionsWithUnreadDMs(userId: Ulid): Promise<string[]> {
  const sessions = await SessionRepo.sessionsWithUnreadDMs(
    userId,
    config.minSessionLength
  )
  return sessions
}

export async function openSessionToAll(sessionId: Uuid, user: UserContactInfo) {
  const session = await SessionRepo.getSessionById(sessionId)
  if (session.studentId !== user.id) {
    throw new NotAllowedError(
      'Only the student in this session can open it up.'
    )
  }
  const opened = await SessionRepo.openSessionToAll(sessionId)
  // Fetch the updated session to send back to the frontend
  const currentSession = await getCurrentSessionById(sessionId)
  if (opened) {
    if (
      user.banType !== USER_BAN_TYPES.COMPLETE &&
      user.banType !== USER_BAN_TYPES.SHADOW
    ) {
      await NotifyVolunteerService.beginRegularNotifications(currentSession, 0)
      await PresenceService.expectPassiveCoachesToRespondTo(currentSession)
    }
    await SocketService.getInstance().emitSessionChange(session.id)
  }
  return currentSession
}

export async function saveSessionImage({
  sessionId,
  image,
  userId,
  isVolunteer,
}: {
  sessionId: string
  image: Express.Multer.File
  userId: Uuid
  isVolunteer: boolean
}): Promise<
  { isClean: true; imageUrl: string } | { isClean: false; failures: string[] }
> {
  await ensureSessionImageUploadAllowed(userId, { sessionId, isVolunteer })

  const session = await SessionRepo.getSessionById(sessionId)
  await PhotoDnaService.checkAgainstPhotoDNA(image, userId, sessionId)

  const { isClean, failures } = await ModerationService.moderateImage(
    image.buffer,
    {
      source: 'image_upload',
      sessionId,
      userId,
      isVolunteer,
    }
  )

  if (isClean) {
    const sessionPhotoKey = await storeSessionPhotoKey(sessionId)

    if (sessionUtils.isSubjectUsingDocumentEditor(session.toolType)) {
      const filePath = AzureService.buildSessionImagePath(
        sessionId,
        sessionPhotoKey
      )

      await AzureService.uploadBlobFile(
        config.appStorageAccountName,
        config.sessionsStorageContainer,
        filePath,
        image
      )
      const imageUrl = `${config.apiOrigin}/api/sessions/${filePath}`
      return { isClean: true, imageUrl }
    } else {
      const bucketName = config.awsS3.sessionPhotoBucket
      if (!bucketName)
        throw new Error(
          `Could not save image to S3: No bucket registered for source whiteboard`
        )
      const result = await AwsService.putObject(
        bucketName,
        sessionPhotoKey,
        image.buffer
      )

      return { isClean: true, imageUrl: result.location }
    }
  }

  return { isClean: false, failures }
}

export async function dismissSessionHold(coachId: Uuid, sessionId: Uuid) {
  await SessionHoldsService.dismissHold(coachId, sessionId)
  await SocketService.getInstance().emitSessionChange(sessionId)
}

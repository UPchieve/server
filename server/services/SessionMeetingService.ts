import * as SessionMeetingsRepo from '../models/SessionMeeting/queries'
import * as SessionRepo from '../models/Session'
import * as AwsChimeService from './AwsChimeService'
import * as FeatureFlagService from './FeatureFlagService'
import * as SessionTranslationService from './SessionTranslationService'
import {
  Attendee,
  CreateAttendeeCommand,
  CreateAttendeeCommandInput,
  CreateAttendeeCommandOutput,
  CreateAttendeeRequestItem,
  CreateMeetingWithAttendeesCommand,
  CreateMeetingWithAttendeesCommandInput,
  CreateMeetingWithAttendeesCommandOutput,
  DeleteMeetingCommand,
  DeleteMeetingCommandInput,
  DeleteMeetingCommandOutput,
  GetMeetingCommand,
  GetMeetingCommandInput,
  GetMeetingCommandOutput,
  ListAttendeesCommand,
  ListAttendeesCommandInput,
  ListAttendeesCommandOutput,
  Meeting,
  NotFoundException,
} from '@aws-sdk/client-chime-sdk-meetings'
import { getClient, TransactionClient } from '../db'
import {
  NotAllowedError,
  SessionMeetingExistsError,
  UnauthorizedFeature,
} from '../models/Errors'
import logger from '../logger'
import { SessionMeeting } from '../models/SessionMeeting'
import { isSessionParticipant } from '../utils/session-utils'

export type SessionMeetingWithAttendees = {
  meeting: Meeting
  attendee: Attendee
  partnerAttendee: Attendee | null
}

async function handleExistingMeeting({
  existingMeeting,
  sessionId,
  userId,
}: {
  existingMeeting: SessionMeeting
  sessionId: string
  userId: string
}): Promise<SessionMeetingWithAttendees> {
  // If there is an existing meeting, check if it includes userId in the attendees.
  // If not, create one, and return these.
  const meeting = await getMeeting({
    meetingId: existingMeeting.externalId,
    sessionId,
  })

  const { attendee, partnerAttendee } = await getOrCreateAttendee({
    userId,
    meetingId: existingMeeting.externalId,
    sessionId,
  })

  return { meeting, attendee, partnerAttendee }
}

async function handleNoExistingMeeting({
  sessionId,
  userId,
  replacing,
}: {
  sessionId: string
  userId: string
  replacing?: SessionMeeting
}): Promise<SessionMeetingWithAttendees> {
  const created = await createMeetingWithAttendee({ sessionId, userId })
  const meeting = created.meeting
  const attendee = created.attendee

  try {
    await SessionMeetingsRepo.insertSessionMeeting(
      sessionId,
      meeting.MeetingId!,
      'chime',
      replacing?.id
    )
  } catch (err) {
    await deleteChimeMeeting(meeting.MeetingId!)
    if (!(err instanceof SessionMeetingExistsError)) throw err

    const sessionMeeting = await handleInsertSessionMeetingFailure({
      sessionId,
      err,
    })
    return handleExistingMeeting({
      existingMeeting: sessionMeeting,
      sessionId,
      userId,
    })
  }

  if (await hasSessionEnded(sessionId)) {
    await deleteChimeMeeting(meeting.MeetingId!)
    throw sessionEndedError(sessionId)
  }

  if (replacing?.recordingId) await startCaptureOnReplacement(sessionId, userId)

  return { meeting, attendee, partnerAttendee: null }
}

async function startCaptureOnReplacement(sessionId: string, userId: string) {
  try {
    await startTranscription(sessionId, userId)
    await startRecording(sessionId, userId)
  } catch (err) {
    logger.error('Failed to start recording on replacement session meeting', {
      err,
      sessionId,
    })
  }
}

async function ensureIsSessionParticipant(sessionId: string, userId: string) {
  const session = await SessionRepo.getSessionById(sessionId)
  if (!isSessionParticipant(session.studentId, session.volunteerId, userId))
    throw new NotAllowedError(
      'Only session participants can access the session meeting',
      { context: { sessionId, userId } }
    )
  return session
}

async function hasSessionEnded(sessionId: string): Promise<boolean> {
  const session = await SessionRepo.getSessionById(sessionId)
  return Boolean(session.endedAt)
}

function sessionEndedError(sessionId: string) {
  return new NotAllowedError(
    `Cannot join a meeting for session ${sessionId} because it has ended`
  )
}

async function handleInsertSessionMeetingFailure({
  sessionId,
  err,
}: {
  sessionId: string
  err: SessionMeetingExistsError
}): Promise<SessionMeeting> {
  logger.warn(
    `Failed to create session_meeting for session ${sessionId}. Now attempting to fetch it`,
    { err, sessionId }
  )
  // Sometimes the student and volunteer enter a race condition both trying to
  // create the meeting at the same time. If this happens, fetch the meeting again
  const mtg =
    await SessionMeetingsRepo.getActiveSessionMeetingBySessionId(sessionId)
  if (!mtg)
    throw new Error(
      `Failed to create or fetch session_meeting for session ${sessionId}`
    )
  return mtg
}

export async function getOrCreateSessionMeeting(
  sessionId: string,
  userId: string
): Promise<SessionMeetingWithAttendees> {
  const [isScreenshareBlocked, isAudioCallBlocked] = await Promise.all([
    FeatureFlagService.blockScreenshare(userId),
    FeatureFlagService.blockAudioCall(userId),
  ])
  if (isScreenshareBlocked) {
    throw new UnauthorizedFeature({
      message: 'User attempting to share screen while screenshare is blocked',
      context: { userId, sessionId },
    })
  }
  if (isAudioCallBlocked) {
    throw new UnauthorizedFeature({
      message: 'User attempting to share screen while screenshare is blocked',
      context: { userId, sessionId },
    })
  }
  const session = await ensureIsSessionParticipant(sessionId, userId)
  if (session.endedAt) throw sessionEndedError(sessionId)

  const existingMeeting =
    await SessionMeetingsRepo.getActiveSessionMeetingBySessionId(sessionId)
  if (!existingMeeting) return handleNoExistingMeeting({ sessionId, userId })

  try {
    return await handleExistingMeeting({ existingMeeting, userId, sessionId })
  } catch (err) {
    if (!(err instanceof NotFoundException)) throw err
    logger.info('Replacing session meeting that Chime has ended', {
      sessionId,
      endedMeetingId: existingMeeting.externalId,
    })
    return handleNoExistingMeeting({
      sessionId,
      userId,
      replacing: existingMeeting,
    })
  }
}
async function getMeeting({
  meetingId,
  sessionId,
}: {
  meetingId: string
  sessionId: string
}): Promise<Meeting> {
  const client = AwsChimeService.getClient()
  const meeting = await client.send<
    GetMeetingCommandInput,
    GetMeetingCommandOutput
  >(
    new GetMeetingCommand({
      MeetingId: meetingId,
    })
  )
  if (!meeting.Meeting)
    throw new Error(
      `Failed to fetch meeting ${meetingId} of session ${sessionId}`
    )
  return meeting.Meeting
}

async function getOrCreateAttendee({
  sessionId,
  meetingId,
  userId,
}: {
  userId: string
  meetingId: string
  sessionId: string
}): Promise<{ attendee: Attendee; partnerAttendee: Attendee | null }> {
  const client = AwsChimeService.getClient()
  const attendees = await client.send<
    ListAttendeesCommandInput,
    ListAttendeesCommandOutput
  >(
    new ListAttendeesCommand({
      MeetingId: meetingId,
    })
  )
  const thisAttendee = (attendees.Attendees ?? []).find(
    (a) => a.ExternalUserId === userId
  )
  const otherAttendees = (attendees.Attendees ?? []).filter(
    (a) => a.ExternalUserId !== userId
  )
  const partnerAttendee = otherAttendees.length ? otherAttendees[0] : null
  if (thisAttendee) {
    return { attendee: thisAttendee, partnerAttendee }
  }

  const createdAttendee = await client.send<
    CreateAttendeeCommandInput,
    CreateAttendeeCommandOutput
  >(
    new CreateAttendeeCommand({
      MeetingId: meetingId,
      ExternalUserId: userId,
    })
  )
  if (!createdAttendee.Attendee)
    throw new Error(
      `Failed to create new attendee for user ${userId} for meeting ${meetingId} of session ${sessionId}`
    )
  return {
    attendee: createdAttendee.Attendee,
    partnerAttendee,
  }
}
async function createMeetingWithAttendee({
  sessionId,
  userId,
}: {
  sessionId: string
  userId: string
}): Promise<{
  meeting: Meeting
  attendee: Attendee
}> {
  const client = AwsChimeService.getClient()
  const createMeetingReq = {
    MediaRegion: 'us-east-1',
    ExternalMeetingId: sessionId,
  }
  const createAttendeeReq = {
    Attendees: [
      {
        ExternalUserId: userId,
      } as CreateAttendeeRequestItem,
    ],
  }

  const created = await client.send<
    CreateMeetingWithAttendeesCommandInput,
    CreateMeetingWithAttendeesCommandOutput
  >(
    new CreateMeetingWithAttendeesCommand({
      ...createMeetingReq,
      ...createAttendeeReq,
    })
  )

  if (!created.Meeting || !created.Attendees?.length)
    throw new Error(
      `Failed to create meeting for session ${sessionId} and attendee for user ${userId}`
    )
  return {
    meeting: created.Meeting,
    attendee: created.Attendees[0],
  }
}

export async function startTranscription(sessionId: string, userId: string) {
  await ensureIsSessionParticipant(sessionId, userId)
  const existingMeeting =
    await SessionMeetingsRepo.getActiveSessionMeetingBySessionId(sessionId)

  if (!existingMeeting)
    throw new Error(`Meeting for session ${sessionId} not found`)

  return await AwsChimeService.startTranscription(
    existingMeeting.externalId,
    await SessionTranslationService.getTranscribeLanguages(sessionId)
  )
}

export async function startRecording(
  sessionId: string,
  userId: string,
  transactionClient?: TransactionClient
) {
  await ensureIsSessionParticipant(sessionId, userId)
  const client = transactionClient ?? getClient()
  const existingMeeting =
    await SessionMeetingsRepo.getActiveSessionMeetingBySessionId(
      sessionId,
      client
    )

  if (!existingMeeting) {
    throw new Error(`Meeting for session ${sessionId} not found`)
  }

  if (existingMeeting?.recordingId) {
    return existingMeeting.recordingId
  }

  const recordingId = await AwsChimeService.startRecording(
    existingMeeting.externalId
  )
  await SessionMeetingsRepo.addRecordingIdToSessionMeeting(
    existingMeeting.id,
    recordingId,
    client
  )
  return recordingId
}

export async function endMeetingAsParticipant(
  sessionId: string,
  userId: string
) {
  await ensureIsSessionParticipant(sessionId, userId)
  await endMeeting(sessionId)
}

export async function endMeeting(sessionId: string) {
  const existingMeeting =
    await SessionMeetingsRepo.getActiveSessionMeetingBySessionId(sessionId)

  if (existingMeeting) {
    await AwsChimeService.stopTranscription(existingMeeting.externalId)
    await deleteChimeMeeting(existingMeeting.externalId)
  }
}

async function deleteChimeMeeting(meetingId: string) {
  const client = AwsChimeService.getClient()
  await client.send<DeleteMeetingCommandInput, DeleteMeetingCommandOutput>(
    new DeleteMeetingCommand({
      MeetingId: meetingId,
    })
  )
}

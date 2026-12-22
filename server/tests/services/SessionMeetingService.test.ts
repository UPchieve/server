import { describe, test, expect, beforeEach, vi } from 'vitest'
import { randomUUID } from 'crypto'
import {
  Attendee,
  CreateAttendeeCommand,
  CreateMeetingWithAttendeesCommand,
  DeleteMeetingCommand,
  GetMeetingCommand,
  ListAttendeesCommand,
  NotFoundException,
  ServiceFailureException,
} from '@aws-sdk/client-chime-sdk-meetings'
import * as SessionMeetingsRepo from '../../models/SessionMeeting/queries'
import * as SessionRepo from '../../models/Session'
import { SessionMeeting } from '../../models/SessionMeeting'
import {
  NotAllowedError,
  RepoCreateError,
  SessionMeetingExistsError,
} from '../../models/Errors'
import { getDbUlid } from '../../models/pgUtils'
import * as AwsChimeService from '../../services/AwsChimeService'
import * as SessionMeetingService from '../../services/SessionMeetingService'
import * as SessionTranslationService from '../../services/SessionTranslationService'

vi.mock(import('../../models/SessionMeeting/queries'))
vi.mock(import('../../models/Session'))
vi.mock(import('../../services/AwsChimeService'))
vi.mock(import('../../services/SessionTranslationService'))
vi.mock(import('../../logger'))

const mockedRepo = vi.mocked(SessionMeetingsRepo)
const mockedSessionRepo = vi.mocked(SessionRepo)
const mockedAwsChimeService = vi.mocked(AwsChimeService)

function fakeChime() {
  const meetings = new Map<string, Attendee[]>()

  const send = vi.fn(async (command: unknown) => {
    if (command instanceof CreateMeetingWithAttendeesCommand) {
      const meetingId = randomUUID()
      const attendees = (command.input.Attendees ?? []).map((a) => ({
        AttendeeId: randomUUID(),
        ExternalUserId: a.ExternalUserId,
      }))
      meetings.set(meetingId, attendees)
      return { Meeting: { MeetingId: meetingId }, Attendees: attendees }
    }

    const meetingId = (command as { input: { MeetingId: string } }).input
      .MeetingId
    const attendees = meetings.get(meetingId)
    if (!attendees) {
      throw new NotFoundException({
        $metadata: {},
        message: `Meeting <${meetingId}> not found`,
      })
    }

    if (command instanceof GetMeetingCommand) {
      return { Meeting: { MeetingId: meetingId } }
    }
    if (command instanceof ListAttendeesCommand) {
      return { Attendees: attendees }
    }
    if (command instanceof CreateAttendeeCommand) {
      const attendee = {
        AttendeeId: randomUUID(),
        ExternalUserId: command.input.ExternalUserId,
      }
      attendees.push(attendee)
      return { Attendee: attendee }
    }
    if (command instanceof DeleteMeetingCommand) {
      meetings.delete(meetingId)
      return {}
    }
    throw new Error(`Unexpected Chime command ${command}`)
  })

  return { meetings, send }
}

function buildSessionMeetingRow(
  overrides: Partial<SessionMeeting> & Pick<SessionMeeting, 'sessionId'>
): SessionMeeting {
  return {
    id: getDbUlid(),
    externalId: randomUUID(),
    provider: 'chime',
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides,
  }
}

type SessionRow = Awaited<ReturnType<typeof SessionRepo.getSessionById>>

function sessionRow(
  participants: { studentId: string; volunteerId?: string },
  endedAt?: Date
) {
  return { ...participants, endedAt } as SessionRow
}

describe('SessionMeetingService.getOrCreateSessionMeeting', () => {
  let chime: ReturnType<typeof fakeChime>
  const sessionId = getDbUlid()
  const userId = getDbUlid()
  const partnerId = getDbUlid()
  const participants = { studentId: userId, volunteerId: partnerId }

  function activeMeetingIsWhateverWasInsertedLast() {
    mockedRepo.insertSessionMeeting.mockImplementation(
      async (sessionId, externalId, provider, replacesId) => {
        const row = buildSessionMeetingRow({
          sessionId,
          externalId,
          provider,
          replacesId,
        })
        mockedRepo.getActiveSessionMeetingBySessionId.mockResolvedValue(row)
        return row
      }
    )
  }

  beforeEach(() => {
    vi.resetAllMocks()
    chime = fakeChime()
    mockedAwsChimeService.getClient.mockReturnValue({
      send: chime.send,
    } as unknown as ReturnType<typeof AwsChimeService.getClient>)
    mockedSessionRepo.getSessionById.mockResolvedValue(sessionRow(participants))
  })

  test('returns the session meeting while Chime still has it', async () => {
    const partner = { AttendeeId: randomUUID(), ExternalUserId: partnerId }
    const row = buildSessionMeetingRow({ sessionId })
    chime.meetings.set(row.externalId, [partner])
    mockedRepo.getActiveSessionMeetingBySessionId.mockResolvedValue(row)

    const result = await SessionMeetingService.getOrCreateSessionMeeting(
      sessionId,
      userId
    )

    expect(result.meeting.MeetingId).toBe(row.externalId)
    expect(result.attendee.ExternalUserId).toBe(userId)
    expect(result.partnerAttendee).toEqual(partner)
    expect(mockedRepo.insertSessionMeeting).not.toHaveBeenCalled()
  })

  test('replaces a session meeting that Chime has ended', async () => {
    const endedRow = buildSessionMeetingRow({ sessionId })
    mockedRepo.getActiveSessionMeetingBySessionId.mockResolvedValue(endedRow)
    activeMeetingIsWhateverWasInsertedLast()

    const result = await SessionMeetingService.getOrCreateSessionMeeting(
      sessionId,
      userId
    )

    const newMeetingId = result.meeting.MeetingId!
    expect(newMeetingId).not.toBe(endedRow.externalId)
    expect(chime.meetings.has(newMeetingId)).toBe(true)
    expect(result.attendee.ExternalUserId).toBe(userId)
    expect(result.partnerAttendee).toBeNull()
    expect(mockedRepo.insertSessionMeeting).toHaveBeenCalledWith(
      sessionId,
      newMeetingId,
      'chime',
      endedRow.id
    )
    expect(mockedAwsChimeService.startRecording).not.toHaveBeenCalled()
  })

  test('replaces a session meeting that Chime ends between looking it up and joining it', async () => {
    const endingRow = buildSessionMeetingRow({ sessionId })
    chime.meetings.set(endingRow.externalId, [])
    mockedRepo.getActiveSessionMeetingBySessionId.mockResolvedValue(endingRow)
    activeMeetingIsWhateverWasInsertedLast()
    const send = chime.send.getMockImplementation()!
    chime.send.mockImplementation(async (command: unknown) => {
      if (command instanceof ListAttendeesCommand)
        chime.meetings.delete(endingRow.externalId)
      return send(command)
    })

    const result = await SessionMeetingService.getOrCreateSessionMeeting(
      sessionId,
      userId
    )

    expect(result.meeting.MeetingId).not.toBe(endingRow.externalId)
    expect(mockedRepo.insertSessionMeeting).toHaveBeenCalledWith(
      sessionId,
      result.meeting.MeetingId,
      'chime',
      endingRow.id
    )
  })

  test('starts transcription and recording on the replacement when the ended meeting was recorded', async () => {
    const endedRow = buildSessionMeetingRow({
      sessionId,
      recordingId: 'first-recording',
    })
    mockedRepo.getActiveSessionMeetingBySessionId.mockResolvedValue(endedRow)
    activeMeetingIsWhateverWasInsertedLast()
    mockedAwsChimeService.startTranscription.mockResolvedValue(true)
    mockedAwsChimeService.startRecording.mockResolvedValue('second-recording')
    const languages = ['es-US', 'en-US']
    vi.mocked(
      SessionTranslationService.getTranscribeLanguages
    ).mockResolvedValue(languages)

    const result = await SessionMeetingService.getOrCreateSessionMeeting(
      sessionId,
      userId
    )

    const newMeetingId = result.meeting.MeetingId!
    const replacement =
      await mockedRepo.insertSessionMeeting.mock.results[0].value
    expect(mockedAwsChimeService.startTranscription).toHaveBeenCalledWith(
      newMeetingId,
      languages
    )
    expect(mockedAwsChimeService.startRecording).toHaveBeenCalledWith(
      newMeetingId
    )
    expect(mockedRepo.addRecordingIdToSessionMeeting).toHaveBeenCalledTimes(1)
    expect(mockedRepo.addRecordingIdToSessionMeeting).toHaveBeenCalledWith(
      replacement.id,
      'second-recording',
      expect.anything()
    )
  })

  test('joins the replacement the partner created first instead of making another', async () => {
    const partner = { AttendeeId: randomUUID(), ExternalUserId: partnerId }
    const endedRow = buildSessionMeetingRow({ sessionId })
    const partnersReplacement = buildSessionMeetingRow({
      sessionId,
      replacesId: endedRow.id,
    })
    chime.meetings.set(partnersReplacement.externalId, [partner])
    mockedRepo.getActiveSessionMeetingBySessionId
      .mockResolvedValueOnce(endedRow)
      .mockResolvedValueOnce(partnersReplacement)
    mockedRepo.insertSessionMeeting.mockRejectedValue(
      new SessionMeetingExistsError('duplicate key value')
    )

    const result = await SessionMeetingService.getOrCreateSessionMeeting(
      sessionId,
      userId
    )

    expect(result.meeting.MeetingId).toBe(partnersReplacement.externalId)
    expect(result.attendee.ExternalUserId).toBe(userId)
    expect(result.partnerAttendee).toEqual(partner)
    expect([...chime.meetings.keys()]).toEqual([partnersReplacement.externalId])
  })

  test('surfaces a database failure instead of treating it as the partner replacing the meeting', async () => {
    const endedRow = buildSessionMeetingRow({ sessionId })
    mockedRepo.getActiveSessionMeetingBySessionId.mockResolvedValue(endedRow)
    const failure = new RepoCreateError('Connection terminated')
    mockedRepo.insertSessionMeeting.mockRejectedValue(failure)

    await expect(
      SessionMeetingService.getOrCreateSessionMeeting(sessionId, userId)
    ).rejects.toBe(failure)
    expect(chime.meetings.size).toBe(0)
  })

  test('does not replace the session meeting when Chime fails for another reason', async () => {
    const row = buildSessionMeetingRow({ sessionId })
    mockedRepo.getActiveSessionMeetingBySessionId.mockResolvedValue(row)
    const failure = new ServiceFailureException({
      $metadata: {},
      message: 'Service failure',
    })
    chime.send.mockRejectedValueOnce(failure)

    await expect(
      SessionMeetingService.getOrCreateSessionMeeting(sessionId, userId)
    ).rejects.toBe(failure)
    expect(mockedRepo.insertSessionMeeting).not.toHaveBeenCalled()
  })

  test('refuses to create or join a meeting after the session has ended', async () => {
    mockedSessionRepo.getSessionById.mockResolvedValue(
      sessionRow(participants, new Date())
    )
    mockedRepo.getActiveSessionMeetingBySessionId.mockResolvedValue(
      buildSessionMeetingRow({ sessionId })
    )

    await expect(
      SessionMeetingService.getOrCreateSessionMeeting(sessionId, userId)
    ).rejects.toBeInstanceOf(NotAllowedError)
    expect(chime.send).not.toHaveBeenCalled()
    expect(mockedRepo.insertSessionMeeting).not.toHaveBeenCalled()
  })

  test('deletes a replacement it created if the session ended meanwhile', async () => {
    mockedSessionRepo.getSessionById
      .mockResolvedValueOnce(sessionRow(participants))
      .mockResolvedValue(sessionRow(participants, new Date()))
    const endedRow = buildSessionMeetingRow({ sessionId })
    mockedRepo.getActiveSessionMeetingBySessionId.mockResolvedValue(endedRow)
    activeMeetingIsWhateverWasInsertedLast()

    await expect(
      SessionMeetingService.getOrCreateSessionMeeting(sessionId, userId)
    ).rejects.toBeInstanceOf(NotAllowedError)
    expect(chime.meetings.size).toBe(0)
  })
})

describe('SessionMeetingService participant check', () => {
  let chime: ReturnType<typeof fakeChime>
  let row: SessionMeeting
  const sessionId = getDbUlid()
  const studentId = getDbUlid()
  const volunteerId = getDbUlid()

  beforeEach(() => {
    vi.resetAllMocks()
    chime = fakeChime()
    mockedAwsChimeService.getClient.mockReturnValue({
      send: chime.send,
    } as unknown as ReturnType<typeof AwsChimeService.getClient>)
    mockedSessionRepo.getSessionById.mockResolvedValue(
      sessionRow({ studentId, volunteerId })
    )
    row = buildSessionMeetingRow({ sessionId })
    chime.meetings.set(row.externalId, [])
    mockedRepo.getActiveSessionMeetingBySessionId.mockResolvedValue(row)
  })

  test.each<[string, (userId: string) => Promise<unknown>]>([
    [
      'join the meeting',
      (userId) =>
        SessionMeetingService.getOrCreateSessionMeeting(sessionId, userId),
    ],
    [
      'start transcription',
      (userId) => SessionMeetingService.startTranscription(sessionId, userId),
    ],
    [
      'start recording',
      (userId) => SessionMeetingService.startRecording(sessionId, userId),
    ],
    [
      'end the meeting',
      (userId) =>
        SessionMeetingService.endMeetingAsParticipant(sessionId, userId),
    ],
  ])('refuses to let a user who is not in the session %s', async (_, act) => {
    await expect(act(getDbUlid())).rejects.toBeInstanceOf(NotAllowedError)
    expect(chime.send).not.toHaveBeenCalled()
    expect(mockedAwsChimeService.startTranscription).not.toHaveBeenCalled()
    expect(mockedAwsChimeService.startRecording).not.toHaveBeenCalled()
    expect(mockedAwsChimeService.stopTranscription).not.toHaveBeenCalled()
  })

  test('lets a session participant end the meeting', async () => {
    await SessionMeetingService.endMeetingAsParticipant(sessionId, volunteerId)

    expect(mockedAwsChimeService.stopTranscription).toHaveBeenCalledWith(
      row.externalId
    )
    expect(chime.meetings.has(row.externalId)).toBe(false)
  })
})

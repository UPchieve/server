import { SessionMeeting } from './types'
import * as pgQueries from './pg.queries'
import {
  RepoCreateError,
  RepoReadError,
  SessionMeetingExistsError,
} from '../Errors'
import { getClient, TransactionClient } from '../../db'
import { getDbUlid, makeSomeRequired } from '../pgUtils'

const UNIQUE_VIOLATION = '23505'
const ONE_MEETING_AT_A_TIME_CONSTRAINTS = [
  'session_meetings_first_meeting_unique',
  'session_meetings_replaces_id_unique',
]

function asExistsError(err: unknown): SessionMeetingExistsError | undefined {
  const { code, constraint } = (err ?? {}) as {
    code?: string
    constraint?: string
  }
  if (code !== UNIQUE_VIOLATION) return
  if (!constraint || !ONE_MEETING_AT_A_TIME_CONSTRAINTS.includes(constraint))
    return
  return new SessionMeetingExistsError((err as Error).message)
}

export async function insertSessionMeeting(
  sessionId: string,
  externalId: string,
  provider: string,
  replacesId?: string,
  client?: TransactionClient
): Promise<SessionMeeting> {
  try {
    const result = await pgQueries.insertSessionMeeting.run(
      {
        id: getDbUlid(),
        sessionId,
        externalId,
        provider,
        replacesId,
      },
      client ?? getClient()
    )
    return makeSomeRequired(result[0], [
      'createdAt',
      'externalId',
      'id',
      'provider',
      'sessionId',
      'updatedAt',
    ])
  } catch (err) {
    throw asExistsError(err) ?? new RepoCreateError(err)
  }
}

export async function addRecordingIdToSessionMeeting(
  id: string,
  recordingId: string,
  client?: TransactionClient
): Promise<SessionMeeting> {
  try {
    const result = await pgQueries.addRecordingIdToSessionMeeting.run(
      {
        id,
        recordingId,
      },
      client ?? getClient()
    )
    return makeSomeRequired(result[0], [
      'createdAt',
      'externalId',
      'id',
      'provider',
      'recordingId',
      'sessionId',
      'updatedAt',
    ])
  } catch (err) {
    throw new RepoCreateError(err)
  }
}

export async function getActiveSessionMeetingBySessionId(
  sessionId: string,
  client?: TransactionClient
): Promise<SessionMeeting | undefined> {
  try {
    const result = await pgQueries.getActiveSessionMeetingBySessionId.run(
      {
        sessionId,
      },
      client ?? getClient()
    )
    if (result.length) {
      if (result.length > 1) {
        throw new RepoReadError(
          `Found multiple active session meetings for session ${sessionId} when max 1 is expected`
        )
      }
      return makeSomeRequired(result[0], [
        'createdAt',
        'externalId',
        'id',
        'provider',
        'sessionId',
        'updatedAt',
      ])
    }
  } catch (err) {
    throw new RepoReadError(err)
  }
}

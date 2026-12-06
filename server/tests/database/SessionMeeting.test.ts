import { describe, it, expect } from 'vitest'
import {
  addRecordingIdToSessionMeeting,
  getActiveSessionMeetingBySessionId,
  insertSessionMeeting,
} from '../../models/SessionMeeting'
import { RepoCreateError, SessionMeetingExistsError } from '../../models/Errors'
import { getCanonicalDbUlid, Ulid } from '../../models/pgUtils'
import { buildSessionRow } from '../mocks/generate'
import { getClient } from '../../db'
import { insertSingleRow } from '../db-utils'

describe('SessionMeeting', () => {
  const dbClient = getClient()
  const studentId = '01919662-885c-d39a-1749-5aaf18cf5d3b'

  const insertSession = async (): Promise<Ulid> => {
    const id = getCanonicalDbUlid()
    await insertSingleRow(
      'sessions',
      await buildSessionRow({ id, studentId }),
      dbClient
    )
    return id
  }

  describe('insertSessionMeeting', () => {
    it('returns the created meeting before it has a recording', async () => {
      const sessionId = await insertSession()

      const created = await insertSessionMeeting(
        sessionId,
        'meeting-1',
        'chime'
      )

      expect(created).toMatchObject({
        sessionId,
        externalId: 'meeting-1',
        provider: 'chime',
        recordingId: undefined,
        replacesId: undefined,
      })
    })

    it('rejects a second first meeting for the same session', async () => {
      const sessionId = await insertSession()
      await insertSessionMeeting(sessionId, 'meeting-1', 'chime')

      await expect(
        insertSessionMeeting(sessionId, 'meeting-2', 'chime')
      ).rejects.toBeInstanceOf(SessionMeetingExistsError)
    })

    it('rejects replacing the same meeting twice', async () => {
      const sessionId = await insertSession()
      const first = await insertSessionMeeting(sessionId, 'meeting-1', 'chime')
      await insertSessionMeeting(sessionId, 'meeting-2', 'chime', first.id)

      await expect(
        insertSessionMeeting(sessionId, 'meeting-3', 'chime', first.id)
      ).rejects.toBeInstanceOf(SessionMeetingExistsError)
    })

    it('reports other insert failures as create errors', async () => {
      const sessionId = await insertSession()

      await expect(
        insertSessionMeeting(
          sessionId,
          'meeting-1',
          'chime',
          getCanonicalDbUlid()
        )
      ).rejects.toBeInstanceOf(RepoCreateError)
    })
  })

  describe('addRecordingIdToSessionMeeting', () => {
    it('stores the recording on a first meeting', async () => {
      const sessionId = await insertSession()
      const first = await insertSessionMeeting(sessionId, 'meeting-1', 'chime')

      const updated = await addRecordingIdToSessionMeeting(
        first.id,
        'recording-1'
      )

      expect(updated.recordingId).toBe('recording-1')
    })
  })

  describe('getActiveSessionMeetingBySessionId', () => {
    it('returns undefined when the session has no meeting', async () => {
      const sessionId = await insertSession()

      expect(
        await getActiveSessionMeetingBySessionId(sessionId)
      ).toBeUndefined()
    })

    it('returns the latest replacement and keeps the earlier recordings', async () => {
      const sessionId = await insertSession()
      const first = await insertSessionMeeting(sessionId, 'meeting-1', 'chime')
      await addRecordingIdToSessionMeeting(first.id, 'recording-1')
      const second = await insertSessionMeeting(
        sessionId,
        'meeting-2',
        'chime',
        first.id
      )
      await addRecordingIdToSessionMeeting(second.id, 'recording-2')
      const third = await insertSessionMeeting(
        sessionId,
        'meeting-3',
        'chime',
        second.id
      )

      const active = await getActiveSessionMeetingBySessionId(sessionId)

      expect(active?.id).toBe(third.id)
      const rows = await dbClient.query(
        'SELECT external_id, recording_id FROM upchieve.session_meetings WHERE session_id = $1 ORDER BY created_at',
        [sessionId]
      )
      expect(rows.rows).toEqual([
        { external_id: 'meeting-1', recording_id: 'recording-1' },
        { external_id: 'meeting-2', recording_id: 'recording-2' },
        { external_id: 'meeting-3', recording_id: null },
      ])
    })
  })
})

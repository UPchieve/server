import { vi } from 'vitest'
import { Ulid } from '../../models/pgUtils'
import SocketService from '../../services/SocketService'
import { signedInAs } from './app'

export async function createEndedSession(
  student: Ulid,
  coach: Ulid
): Promise<Ulid> {
  // The app announces each change over sockets, which these tests don't run.
  vi.spyOn(SocketService.getInstance(), 'emitSessionChange').mockResolvedValue()

  const { body } = await signedInAs(student)
    .post('/api/session/new', {
      sessionSubTopic: 'algebraOne',
      sessionType: 'math',
    })
    .set('User-Agent', 'Firefox')
    .expect(200)
  const { sessionId } = body
  await signedInAs(coach)
    .post('/api/session/join', { sessionId, joinedFrom: 'dashboard' })
    .expect(200)
  await signedInAs(student).post('/api/session/end', { sessionId }).expect(200)
  return sessionId
}

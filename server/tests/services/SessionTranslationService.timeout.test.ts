import { createServer, type Server } from 'node:http'
import { afterAll, beforeAll, expect, test, vi } from 'vitest'
import * as SessionTranslationRepo from '../../models/SessionTranslation'
import { getUuid } from '../../models/pgUtils'

// Apart from SessionTranslationService.test.ts, which mocks the Translate SDK:
// this needs the real client to show the request timeout fires.
vi.mock(import('../../models/SessionTranslation'))
vi.mock(import('../../services/FeatureFlagService'))
vi.mock(import('../../logger'))
vi.mock(import('../../config'), async (importOriginal) => {
  const { default: config } = await importOriginal()
  return {
    default: {
      ...config,
      awsTranslateRegion: 'us-east-1',
      awsTranslateAccessKey: 'test',
      awsTranslateSecretAccessKey: 'test',
    },
  }
})

// Amazon Translate that takes the request and never answers.
let requests = 0
let server: Server
beforeAll(async () => {
  server = createServer(() => {
    requests++
  })
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
  const address = server.address()
  if (!address || typeof address === 'string')
    throw new Error('Translate stand-in has no port')
  process.env.AWS_ENDPOINT_URL_TRANSLATE = `http://127.0.0.1:${address.port}`
})
afterAll(() => {
  delete process.env.AWS_ENDPOINT_URL_TRANSLATE
  server.closeAllConnections()
  server.close()
})

test('gives up on a Translate call that never answers', async () => {
  const studentId = getUuid()
  vi.mocked(
    SessionTranslationRepo.getSessionTranslationLanguages
  ).mockResolvedValue({
    studentId,
    volunteerId: getUuid(),
    decided: true,
    studentLanguage: 'es',
    volunteerLanguage: 'en',
    studentPreferredLanguage: 'Spanish',
    volunteerSpokenLanguages: [],
  })
  const { translateMessage } = await import(
    '../../services/SessionTranslationService'
  )

  const started = Date.now()
  const event = await translateMessage({
    sessionId: getUuid(),
    messageId: getUuid(),
    senderId: studentId,
    message: 'hola',
  })

  expect(requests).toBe(1)
  expect(event?.outcome).toBe('failed')
  expect(Date.now() - started).toBeLessThan(8_000)
}, 20_000)

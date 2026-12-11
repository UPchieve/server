import { describe, test, expect, beforeEach, afterEach, vi } from 'vitest'
import { createVerifier } from 'fast-jwt'
import { generateKeyPairSync } from 'node:crypto'
import config from '../../config'
import { overrideConfig } from '../mocks/config'
import { NotAllowedError } from '../../models/Errors'
import * as SessionService from '../../services/SessionService'
import * as WhiteboardTokenService from '../../services/WhiteboardTokenService'
import { buildCurrentSession } from '../mocks/generate'
import { getDbUlid } from '../../models/pgUtils'

vi.mock(import('../../services/SessionService'))

describe('WhiteboardTokenService', () => {
  const mockedSessionService = vi.mocked(SessionService)

  let restoreConfig: (() => void) | undefined

  beforeEach(() => {
    vi.resetAllMocks()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    restoreConfig?.()
    restoreConfig = undefined
  })

  function setWhiteboardTokenPrivateKey(): string {
    const { privateKey, publicKey } = generateKeyPairSync('ed25519')
    const privateKeyPem = privateKey.export({ type: 'pkcs8', format: 'pem' })
    restoreConfig = overrideConfig(config, {
      whiteboardTokenPrivateKey: privateKeyPem.toString(),
    })
    return publicKey.export({ type: 'spki', format: 'pem' }).toString()
  }

  test('allows the session student', async () => {
    const userId = getDbUlid()
    const session = buildCurrentSession({ studentId: userId })
    mockedSessionService.getCurrentSessionById.mockResolvedValue(session)

    await expect(
      WhiteboardTokenService.ensureUserCanJoinWhiteboard(userId, session.id)
    ).resolves.toBeUndefined()
  })

  test('rejects a user who is not a session participant', async () => {
    const userId = getDbUlid()
    const session = buildCurrentSession({
      studentId: getDbUlid(),
      volunteerId: getDbUlid(),
    })
    mockedSessionService.getCurrentSessionById.mockResolvedValue(session)

    const join = WhiteboardTokenService.ensureUserCanJoinWhiteboard(
      userId,
      session.id
    )
    await expect(join).rejects.toThrow(NotAllowedError)
    await expect(join).rejects.toHaveProperty('context', {
      userId,
      sessionId: session.id,
      reason: 'not_session_participant',
    })
  })

  test('rejects an ended session', async () => {
    const userId = getDbUlid()
    const session = buildCurrentSession({
      studentId: userId,
      endedAt: new Date(),
    })
    mockedSessionService.getCurrentSessionById.mockResolvedValue(session)

    const join = WhiteboardTokenService.ensureUserCanJoinWhiteboard(
      userId,
      session.id
    )
    await expect(join).rejects.toThrow(NotAllowedError)
    await expect(join).rejects.toHaveProperty('context', {
      userId,
      sessionId: session.id,
      reason: 'ended_session',
    })
  })

  test('returns a signed token and its expiration for an authorized user', async () => {
    const userId = getDbUlid()
    const session = buildCurrentSession({ studentId: userId })
    mockedSessionService.getCurrentSessionById.mockResolvedValue(session)
    const publicKey = setWhiteboardTokenPrivateKey()
    vi.spyOn(Date, 'now').mockReturnValue(
      new Date('2026-01-01T12:00:00.000Z').getTime()
    )

    const { token, expiresAt } =
      await WhiteboardTokenService.getWhiteboardToken(userId, session.id)
    const verify = createVerifier({
      key: publicKey,
      algorithms: ['EdDSA'],
      complete: true,
      allowedIss: 'subway',
      allowedAud: 'graffiti',
    })
    const { payload, header } = verify(token)

    expect(expiresAt).toBe('2026-01-01T13:00:00.000Z')
    expect(header).toEqual({
      alg: 'EdDSA',
      typ: 'JWT',
    })
    expect(payload.sessionId).toBe(session.id)
    expect(payload.sub).toBe(userId)
    expect(payload.exp).toBe(payload.iat! + 3600)
  })
})

// TODO: Review this test module.

import { describe, test, expect, beforeEach, afterEach, vi } from 'vitest'
import config from '../../../config'
import { overrideConfig } from '../../mocks/config'
import { getUuid } from '../../../models/pgUtils'
import * as SessionTranslationService from '../../../services/SessionTranslationService'
import {
  getGuardrailFailures,
  moderateWithGuardrail,
} from '../../../services/ModerationService/guardrail'

const mockGuardrail = vi.fn()

type BedrockModule = typeof import('@aws-sdk/client-bedrock-runtime')

// A partial fake can't satisfy the SDK's class types, so the constructors keep
// the real parameter types and return only what the service uses.
vi.mock<{
  BedrockRuntimeClient: new (
    ...args: ConstructorParameters<BedrockModule['BedrockRuntimeClient']>
  ) => {
    send: (
      ...args: Parameters<
        BedrockModule['BedrockRuntimeClient']['prototype']['send']
      >
    ) => unknown
  }
  ApplyGuardrailCommand: new (
    ...args: ConstructorParameters<BedrockModule['ApplyGuardrailCommand']>
  ) => unknown
}>(import('@aws-sdk/client-bedrock-runtime'), () => ({
  BedrockRuntimeClient: vi.fn(function () {
    return { send: (...args: unknown[]) => mockGuardrail(...args) }
  }),
  ApplyGuardrailCommand: vi.fn(function (input) {
    return input
  }),
}))
vi.mock(import('../../../services/SessionTranslationService'))
vi.mock(import('../../../logger'))

const shouldUseGuardrail = vi.mocked(
  SessionTranslationService.shouldUseGuardrail
)

const message = {
  message: 'eres un idiota',
  senderId: getUuid(),
  sessionId: getUuid(),
  userType: 'student' as const,
}

describe('moderateWithGuardrail', () => {
  let restoreConfig: () => void

  beforeEach(() => {
    vi.resetAllMocks()
    restoreConfig = overrideConfig(config, {
      awsBedrockGuardrailId: 'guardrail',
      moderateMessageTimeLimitMs: 1000,
    })
    shouldUseGuardrail.mockResolvedValue(true)
    mockGuardrail.mockResolvedValue({
      action: 'GUARDRAIL_INTERVENED',
      assessments: [
        {
          contentPolicy: {
            filters: [{ type: 'INSULTS', action: 'BLOCKED' }],
          },
        },
      ],
    })
  })

  afterEach(() => {
    restoreConfig()
  })

  // TODO: Review test.
  test('blocks what the guardrail flags', async () => {
    expect(await moderateWithGuardrail(message)).toEqual({
      failures: { rude: [] },
    })
    expect(mockGuardrail).toHaveBeenCalledWith(
      expect.objectContaining({
        guardrailIdentifier: 'guardrail',
        content: [{ text: { text: message.message } }],
      }),
      { abortSignal: expect.any(AbortSignal) }
    )
  })

  // TODO: Review test.
  test('passes what the guardrail passes', async () => {
    mockGuardrail.mockResolvedValue({ action: 'NONE', assessments: [] })
    expect(await moderateWithGuardrail(message)).toBeUndefined()
  })

  // TODO: Review test.
  test('does nothing while the guardrail is off', async () => {
    overrideConfig(config, { awsBedrockGuardrailId: '' })
    expect(await moderateWithGuardrail(message)).toBeUndefined()
    expect(mockGuardrail).not.toHaveBeenCalled()
  })

  // TODO: Review test.
  test('does nothing for a coach, without looking up the session', async () => {
    expect(
      await moderateWithGuardrail({ ...message, userType: 'volunteer' })
    ).toBeUndefined()
    expect(shouldUseGuardrail).not.toHaveBeenCalled()
    expect(mockGuardrail).not.toHaveBeenCalled()
  })

  // TODO: Review test.
  test("does nothing for a sender the guardrail doesn't apply to", async () => {
    shouldUseGuardrail.mockResolvedValue(false)
    expect(await moderateWithGuardrail(message)).toBeUndefined()
    expect(mockGuardrail).not.toHaveBeenCalled()
  })

  // TODO: Review test.
  test('does nothing when the guardrail fails', async () => {
    mockGuardrail.mockRejectedValue(new Error('down'))
    expect(await moderateWithGuardrail(message)).toBeUndefined()
  })
})

describe('getGuardrailFailures', () => {
  // TODO: Review test.
  test.each([
    ['INSULTS', 'rude'],
    ['SEXUAL', 'other'],
    ['HATE', 'hateful_language'],
    ['VIOLENCE', 'safety'],
    ['MISCONDUCT', 'safety'],
    ['PROMPT_ATTACK', 'other'],
  ])("reports the guardrail's %s filter as %s", (type, reason) => {
    expect(
      getGuardrailFailures([
        {
          contentPolicy: {
            filters: [
              { type, action: 'BLOCKED' },
              { type: 'HATE', action: 'NONE' },
            ],
          },
        },
      ] as never)
    ).toEqual({ [reason]: [] })
  })

  // TODO: Review test.
  test('reports words and personal details with what they matched', () => {
    expect(
      getGuardrailFailures([
        {
          wordPolicy: {
            managedWordLists: [
              { match: 'mierda', type: 'PROFANITY', action: 'BLOCKED' },
            ],
            customWords: [{ match: 'zoom.us', action: 'BLOCKED' }],
          },
          sensitiveInformationPolicy: {
            piiEntities: [
              { type: 'EMAIL', match: 'a@b.co', action: 'BLOCKED' },
              { type: 'ADDRESS', match: 'Calle 1', action: 'BLOCKED' },
            ],
            regexes: [
              { name: 'phone', match: '2125550100', action: 'BLOCKED' },
            ],
          },
        },
      ] as never)
    ).toEqual({
      profanity: ['mierda'],
      other: ['zoom.us'],
      email: ['a@b.co'],
      pii: ['Calle 1'],
      phone: ['2125550100'],
    })
  })
})

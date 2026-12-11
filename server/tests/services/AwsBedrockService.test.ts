import { describe, it, expect, beforeEach, vi } from 'vitest'
import { provider } from '../../services/AwsBedrockService'
import { AnthropicMessagePayload } from '../../types/claude'

// vi.mock is hoisted above this, so the factory forwards instead of capturing.
const send = vi.fn()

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
  InvokeModelCommand: new (
    ...args: ConstructorParameters<BedrockModule['InvokeModelCommand']>
  ) => unknown
}>(import('@aws-sdk/client-bedrock-runtime'), () => ({
  BedrockRuntimeClient: vi.fn(function () {
    return {
      send: (...args: unknown[]) => send(...args),
    }
  }),
  InvokeModelCommand: vi.fn(function (input) {
    return input
  }),
}))

const payload: AnthropicMessagePayload = {
  max_tokens: 2000,
  system: 'a system prompt',
  messages: [{ role: 'user', content: [{ type: 'text', text: 'hi' }] }],
}

beforeEach(() => {
  vi.clearAllMocks()
  send.mockResolvedValue({
    body: new TextEncoder().encode(
      JSON.stringify({ content: [{ text: 'ok' }] })
    ),
  })
})

describe('modelFor', () => {
  it('uses the model the caller asked for', () => {
    expect(provider.modelFor('a-bedrock-model')).toBe('a-bedrock-model')
  })
})

describe('send', () => {
  it('adds the anthropic_version Bedrock requires', async () => {
    await provider.send(payload, 'a-model', AbortSignal.timeout(1000))

    const [command] = send.mock.lastCall!
    expect(JSON.parse(command.body)).toMatchObject({
      anthropic_version: 'bedrock-2023-05-31',
      system: 'a system prompt',
    })
  })

  it('passes the caller deadline to the SDK', async () => {
    const deadline = AbortSignal.timeout(1000)

    await provider.send(payload, 'a-model', deadline)

    const [, options] = send.mock.lastCall!
    expect(options).toEqual({ abortSignal: deadline })
  })
})

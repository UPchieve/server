import { once } from 'node:events'
import http2 from 'node:http2'
import { ApplyGuardrailCommand } from '@aws-sdk/client-bedrock-runtime'
import { beforeAll, expect, test, vi } from 'vitest'
import { getClient, provider } from '../../services/AwsBedrockService'
import { network } from '.'

beforeAll(async () => {
  // MSW's own interception is off in the e2e server.
  network.close()
  await import('./e2e-preload')
})

test('the e2e server answers Bedrock from its recordings', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})

  await expect(
    provider.send(
      { system: 'A prompt', messages: [], max_tokens: 1 },
      'a-model',
      AbortSignal.timeout(1000)
    )
  ).rejects.toThrow('Bedrock has no recording')
})

test("the e2e server's other Bedrock requests never reach AWS", async () => {
  const guardrail = new ApplyGuardrailCommand({
    guardrailIdentifier: 'a-guardrail',
    guardrailVersion: '1',
    source: 'INPUT',
    content: [],
  })

  await expect(getClient().send(guardrail)).rejects.toThrow(
    'NGHTTP2_INTERNAL_ERROR'
  )
})

test("the e2e server's other HTTP/2 requests go out as usual", async () => {
  const connected = once(http2.connect('https://outside.invalid'), 'connect')

  // No .invalid host exists, so getting as far as looking it up is going out.
  await expect(connected).rejects.toThrow('getaddrinfo')
})

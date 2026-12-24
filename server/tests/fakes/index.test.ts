import { once } from 'node:events'
import http2 from 'node:http2'
import { get } from 'node:https'
import { http } from 'msw'
import { expect, test, vi } from 'vitest'
import { provider as bedrockProvider } from '../../services/AwsBedrockService'
import { provider as foundryProvider } from '../../services/AnthropicFoundryService'
import { network } from '.'
import { bedrock, foundry } from './claude'

const savedFetch = fetch
const printed = vi.spyOn(console, 'error').mockImplementation(() => {})

test("a fake that throws fails Bedrock's request at once, printing why", async () => {
  const bug = new Error('A bug in a fake')
  network.use(
    http.post(bedrock.url, () => {
      throw bug
    })
  )

  await expect(
    bedrockProvider.send(
      { system: 'A prompt', messages: [], max_tokens: 1 },
      'a-model',
      AbortSignal.timeout(1000)
    )
  ).rejects.toThrow('NGHTTP2_INTERNAL_ERROR')
  expect(printed).toHaveBeenCalledWith(bug)
})

test.each([
  { fake: bedrock, provider: bedrockProvider },
  { fake: foundry, provider: foundryProvider },
])(
  '$fake.name refuses a request no recording was made from, naming what differs',
  async ({ fake, provider }) => {
    const { max_tokens } = fake.recordings.tutorBot.request
    const withoutTool = { system: 'A prompt', messages: [], max_tokens }
    const refusal = `${fake.name} has no recording for this request (tools, tool_choice differ from tutorBot)`

    await expect(
      provider.send(withoutTool, 'a-model', AbortSignal.timeout(1000))
    ).rejects.toMatchObject({
      ...fake.refusal,
      message: expect.stringContaining(refusal),
    })
    expect(printed).toHaveBeenCalledWith(expect.stringContaining(refusal))
  }
)

test.each([
  { how: 'fetch', send: (url: string) => fetch(url) },
  { how: 'a fetch saved at import', send: (url: string) => savedFetch(url) },
  {
    how: 'https.get imported by name',
    send: (url: string) => once(get(url), 'response'),
  },
  {
    how: 'HTTP/2',
    send: (url: string) =>
      once(
        http2.connect(url).request({ ':path': new URL(url).pathname }),
        'response'
      ),
  },
])('a request to any other outside host fails, by $how', async ({ send }) => {
  // MSW lets out unhandled URLs that look like static files.
  const url = 'https://outside.invalid/messages.json'

  await expect(send(url)).rejects.toThrow()
  expect(printed).toHaveBeenCalledWith(`No fake covers GET ${url}`)
})

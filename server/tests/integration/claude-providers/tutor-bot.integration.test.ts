/** Live only (`pnpm test:integration:live`), about two cents. `record` only watches: nothing changes what production sends. */
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, test } from 'vitest'
import config from '../../../config'
import { buildPayload, ClaudeToolChoice } from '../../../services/ClaudeService'
import {
  getClient as getBedrockClient,
  provider as bedrockProvider,
} from '../../../services/AwsBedrockService'
import { provider as foundryProvider } from '../../../services/AnthropicFoundryService'
import { bedrock, foundry } from '../../fakes/claude'
import { record, type Watch } from '../record'

const watchBedrock: Watch = (seen) =>
  getBedrockClient().middlewareStack.add(
    (next) => async (args) => {
      const result = await next(args)
      if (
        'body' in args.input &&
        'body' in result.output &&
        result.output.body instanceof Uint8Array
      )
        seen(String(args.input.body), result.output.body.transformToString())
      return result
    },
    { step: 'initialize' }
  )

const watchFoundry: Watch = (seen) => {
  const realFetch = globalThis.fetch
  globalThis.fetch = async (url, init) => {
    const response = await realFetch(url, init)
    if (response.ok && String(url).endsWith('/v1/messages'))
      seen(String(init?.body), await response.clone().text())
    return response
  }
}

/**
 * UPbot's request about a whiteboard of "2x = 8", with a copy of its tool. When
 * UPbot's tool changes, its unit tests fail until this copy does too and is recorded.
 */
const tutorBotRequest: Parameters<typeof buildPayload>[0] = {
  modelId: config.awsBedrockSonnet4Id,
  prompt:
    'You are a math tutor. The student asked: "Can you help me with the problem on the board?"',
  text: '',
  images: [
    {
      data: readFileSync(
        join(__dirname, 'fixtures', 'whiteboard-2x-equals-8.jpg')
      ),
      mediaType: 'image/jpeg',
    },
  ],
  tools_option: {
    tool_choice: { type: ClaudeToolChoice.TOOL, name: 'print_response' },
    tools: [
      {
        name: 'print_response',
        description: 'Prints answer in json format',
        strict: true,
        input_schema: {
          type: 'object',
          properties: {
            strategy: {
              type: 'string',
              description: 'The strategy used to assist the student',
              enum: [
                'Explain a concept',
                'Ask a question',
                'Provide a hint',
                'Provide a strategy',
                'Provide a worked example',
                'Provide a minor correction',
                'Provide a similar problem',
                'Simplify the question',
                'Affirm the correct answer',
                'Encourage the student',
                'Other (please specify in your reasoning)',
              ],
            },
            intention: {
              type: 'string',
              description: 'The intention behind using the strategy',
              enum: [
                'Motivate the student',
                'Get the student to elaborate their answer',
                "Correct the student's mistake",
                "Hint at the student's mistake",
                "Clarify a student's misunderstanding",
                'Help the student understand the lesson topic or solution strategy',
                "Diagnose the student's mistake",
                'Support the student in their thinking or problem-solving',
                "Explain the student's mistake (eg. what is wrong in their answer or why is it incorrect)",
                'Signal to the student that they have solved or not solved the problem',
                'Other (please specify in your reasoning)',
              ],
            },
            response: {
              type: 'string',
              description: "The response to the student's last message",
            },
            reason: {
              type: 'string',
              description: 'Why this strategy and intention were chosen',
            },
          },
          required: ['strategy', 'intention', 'response'],
          additionalProperties: false,
        },
      },
    ],
  },
}

describe.each([
  { fake: bedrock, provider: bedrockProvider, watch: watchBedrock },
  { fake: foundry, provider: foundryProvider, watch: watchFoundry },
])('$fake.name', ({ fake, provider, watch }) => {
  // Before any test: Foundry's client keeps the `fetch` it finds on its first request.
  const save = record(fake, 'tutorBot', watch)
  const send = (payload: ReturnType<typeof buildPayload>) =>
    provider.send(
      payload,
      provider.modelFor(tutorBotRequest.modelId),
      AbortSignal.timeout(30_000)
    )

  test("answers UPbot's request through its tool", async () => {
    const reply = await send(buildPayload(tutorBotRequest))

    expect(
      reply.content.find((block) => block.type === 'tool_use')?.input
    ).toMatchObject({ response: expect.any(String) })
    save()
  })

  test('turns a bad request down with the error our fake gives', async () => {
    await expect(
      send({ ...buildPayload(tutorBotRequest), messages: [] })
    ).rejects.toMatchObject(fake.refusal)
  })
})

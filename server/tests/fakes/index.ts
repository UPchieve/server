/**
 * Fakes of the external services our code calls, answering in this process
 * with what live tests recorded (integration/record.ts).
 */
import { isDeepStrictEqual } from 'node:util'
import { http, passthrough } from 'msw'
import { setupServer } from 'msw/node'
import { asObject } from '../../utils/type-utils'
import { azureLogin, bedrock, foundry } from './claude'

export type Body = Record<string, unknown>

/** One exchange with the real service. */
export type Recording = { request: Body; response: unknown }

export type FakeExternalService<
  Recordings extends Record<string, Recording> = Record<string, Recording>,
> = {
  name: string
  /** The service's endpoint, as an MSW URL pattern. */
  url: string
  /** One per kind of request, at recordings/<name in lower case>/<recording>.json. */
  recordings: Recordings
  /** The part of a request body that picks its recording: not the prompt or messages, which change every call. */
  matchOn: (body: Body) => Body
  /** How the service turns a request down. */
  refuse: (message: string) => Response
  /** The error our client then raises. A live test checks the real service causes it too. */
  refusal: Record<string, unknown>
}

/** Answers with the recorded reply, or says why there is none and refuses as the service would. */
export const replaying = (fake: FakeExternalService) =>
  http.post(fake.url, async ({ request }) => {
    const sent = fake.matchOn(asObject(await request.json()))
    const differences: string[] = []
    for (const [name, recording] of Object.entries(fake.recordings)) {
      const differing = Object.keys({ ...sent, ...recording.request }).filter(
        (key) => !isDeepStrictEqual(sent[key], recording.request[key])
      )
      if (!differing.length) return Response.json(recording.response)
      differences.push(`${differing.join(', ')} differ from ${name}`)
    }
    const message = `${fake.name} has no recording for this request (${differences.join('; ')}). Update the request its live test sends, then run pnpm test:integration:live.`
    // Printed too, since UPbot turns a refusal into an apology that hides why.
    console.error(message)
    return fake.refuse(message)
  })

/** Turns every request down, as the service would. */
export const refusing = (fake: FakeExternalService) =>
  http.post(fake.url, () =>
    fake.refuse(`${fake.name} refuses every request in this test.`)
  )

/** Goes last. MSW's own 'error' setting lets out URLs that look like static files, like Twilio's `.json`. */
const otherHosts = http.all('*', ({ request }) => {
  const { hostname } = new URL(request.url)
  // Tests' own servers, like supertest's.
  if (['localhost', '127.0.0.1', '[::1]'].includes(hostname))
    return passthrough()

  console.error(`No fake covers ${request.method} ${request.url}`)
  return Response.error()
})

/** On in every unit and database test file (mocks-setup.ts). A test changes an answer with `network.use()`. */
export const network = setupServer(
  replaying(bedrock),
  replaying(foundry),
  azureLogin,
  otherHosts
)

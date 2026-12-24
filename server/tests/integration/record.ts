import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { asObject } from '../../utils/type-utils'
import type { FakeExternalService, Recording } from '../fakes'

/** Reports each request body our client sends a service, and the reply, changing neither. */
export type Watch = (seen: (body: string, reply: string) => void) => void

/** Starts watching. The function it returns saves the last exchange as `name`: call it once the reply has passed. */
export function record(fake: FakeExternalService, name: string, watch: Watch) {
  let last: Recording | undefined
  watch((body, reply) => {
    const request = fake.matchOn(asObject(JSON.parse(body)))
    last = { request, response: JSON.parse(reply) }
  })

  return () => {
    if (!last)
      throw new Error(`Saw no ${fake.name} reply, so ${name} is unchanged`)

    const path = join(
      __dirname,
      '../fakes/recordings',
      fake.name.toLowerCase(),
      `${name}.json`
    )
    mkdirSync(dirname(path), { recursive: true })
    writeFileSync(path, `${JSON.stringify(last, null, 2)}\n`)
  }
}

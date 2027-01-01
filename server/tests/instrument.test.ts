import { once } from 'node:events'
import { createServer } from 'node:http'
import { setTimeout } from 'node:timers/promises'
import * as Sentry from '@sentry/node'
import { beforeAll, expect, test, vi } from 'vitest'
import config from '../config'
import { secondsInMs } from '../utils/time-utils'
import { overrideConfig } from './mocks/config'

// The stand-in for Sentry's server has no TLS certificate.
vi.mock<Pick<typeof import('node:https'), 'request'>>(
  import('node:https'),
  () => import('node:http')
)

let openNow = 0
let mostOpen = 0
let readyToAnswer = Promise.resolve()

// By default, Node has clients drop idle connections after 4 seconds, too close to the 3-second wait below.
const server = createServer({ keepAliveTimeout: 0 }, async (_req, res) => {
  await readyToAnswer
  res.end()
})
server.on('connection', (socket) => {
  openNow++
  mostOpen = Math.max(mostOpen, openNow)
  socket.on('close', () => openNow--)
})

beforeAll(async () => {
  await once(server.listen(0, '127.0.0.1'), 'listening')
  const address = server.address()
  if (!address || typeof address === 'string')
    throw new Error('The test server has no port')
  overrideConfig(config, {
    sentryDsn: `http://key@127.0.0.1:${address.port}/1`,
  })
  await import('../instrument')

  return () => {
    server.close()
  }
})

test('reuses a connection after a few quiet seconds', async () => {
  Sentry.captureException(new Error('before'))
  await Sentry.flush()
  await setTimeout(secondsInMs(3))
  const openBefore = openNow

  Sentry.captureException(new Error('after'))
  // Not flush(), which also sends Sentry's own reports and can open connections for them.
  await once(server, 'request')

  expect(openNow).toBe(openBefore)
}, 20_000)

test('opens up to 30 connections at once, and no more', async () => {
  const answers = Promise.withResolvers<void>()
  readyToAnswer = answers.promise

  for (let i = 0; i < 40; i++) Sentry.captureException(new Error('burst'))
  // An earlier answer would free a connection for the next error.
  await vi.waitFor(() => expect(openNow).toBe(30), secondsInMs(4))
  answers.resolve()
  await Sentry.flush()

  expect(mostOpen).toBe(30)
})

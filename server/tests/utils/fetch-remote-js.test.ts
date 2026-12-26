import { once } from 'node:events'
import { createServer } from 'node:http'
import { expect, onTestFinished, test } from 'vitest'
import { fetchRemoteJs } from '../../utils/fetch-remote-js'

async function serve(status: number, body = ''): Promise<string> {
  const server = createServer((_req, res) => {
    // Following the 302 would loop here and never report its status.
    res.writeHead(status, { location: '/' }).end(body)
  }).listen(0, '127.0.0.1')
  onTestFinished(() => {
    server.close()
  })
  await once(server, 'listening')
  const address = server.address()
  if (!address || typeof address === 'string')
    throw new Error('The test server has no port')
  return `http://127.0.0.1:${address.port}/lib.js`
}

test('resolves with the script', async () => {
  const url = await serve(200, 'exports.answer = 42')

  await expect(fetchRemoteJs(url)).resolves.toBe('exports.answer = 42')
})

test('rejects when the connection is refused', async () => {
  await expect(
    fetchRemoteJs('https://127.0.0.1:2/lib.js')
  ).rejects.toMatchObject({ cause: { code: 'ECONNREFUSED' } })
})

test.each([302, 503])('rejects a %i reply', async (status) => {
  const url = await serve(status)

  await expect(fetchRemoteJs(url)).rejects.toThrow(`status ${status}`)
})

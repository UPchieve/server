import http2 from 'node:http2'
import { duplexPair } from 'node:stream'
import { buffer } from 'node:stream/consumers'
import { getResponse, RequestHandler, type AnyHandler } from 'msw'

const { connect } = http2
type ConnectArgs = Parameters<typeof connect>

/**
 * Has MSW `handlers` answer HTTP/2 requests to `hosts`, over a connection in memory.
 * A second call replaces the first.
 *
 * @TODO: delete once MSW answers HTTP/2 over TLS (mswjs/interceptors#856) and
 * stops hanging the HTTP/2 it lets through (mswjs/interceptors#853).
 */
export function answerHttp2(
  hosts: RegExp,
  handlers: () => readonly AnyHandler[]
) {
  const answer = async (incoming: http2.Http2ServerRequest) => {
    const { method, authority, url } = incoming
    const body = await buffer(incoming)
    return getResponse(
      handlers().filter((handler) => handler instanceof RequestHandler),
      new Request(`https://${authority}${url}`, {
        method,
        body: body.length ? body : null,
      })
    )
  }
  const server = http2.createServer(async (incoming, outgoing) => {
    const response = await answer(incoming).catch(console.error)
    // Response.error(), a network failure, has status 0.
    if (!response?.status)
      return outgoing.stream.close(http2.constants.NGHTTP2_INTERNAL_ERROR)

    outgoing.writeHead(response.status, Object.fromEntries(response.headers))
    outgoing.end(await response.bytes())
  })
  const createConnection = () => {
    const [client, served] = duplexPair()
    server.emit('connection', served)
    return client
  }

  http2.connect = (
    authority: ConnectArgs[0],
    options?: ConnectArgs[1] | ConnectArgs[2],
    listener?: ConnectArgs[2]
  ) => {
    const inMemory = hosts.test(new URL(authority).hostname) && {
      createConnection,
    }
    return typeof options === 'function'
      ? connect(authority, { ...inMemory }, options)
      : connect(authority, { ...options, ...inMemory }, listener)
  }
}

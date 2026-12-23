import http from 'http'
import { vi } from 'vitest'
import express, { json } from 'express'
import request from 'supertest'
import { Server } from 'socket.io'
import * as PgClient from '../../db'
import { Ulid } from '../../models/pgUtils'
import { routes as routeApi } from '../../router/api'
import { routes as routeApiPublic } from '../../router/api-public'
import QueueService from '../../services/QueueService'
import SocketService from '../../services/SocketService'
import { getUserForAuth } from '../../services/UserService'
import { realTransaction } from '../database/seed-utils'

const USER_HEADER = 'x-test-user'
const SECOND_STEP_HEADER = 'x-test-second-step'

function buildApp() {
  const app = express()
  app.use(json())
  // Stands in for the login session: loads the signed-in user as passport does.
  app.use(async (req, _res, next) => {
    const userId = req.header(USER_HEADER)
    if (userId) req.user = await getUserForAuth(userId)
    req.isAuthenticated = (() => !!req.user) as typeof req.isAuthenticated
    req.session = {
      totpVerifiedAt: req.header(SECOND_STEP_HEADER) ? Date.now() : undefined,
    } as typeof req.session
    req.asyncLogout = async () => {}
    next()
  })
  const io = new Server(http.createServer(app))
  SocketService.getInstance(io)
  routeApiPublic(app)
  routeApi(app as unknown as Parameters<typeof routeApi>[0], io)
  return app
}

const app = buildApp()

type Method = 'post' | 'put' | 'delete'

function clientWith(headers: Record<string, string>) {
  const send = (method: Method) => (path: string, body?: object) =>
    request(app)[method](path).set(headers).send(body)
  return {
    get: (path: string, query: Record<string, string> = {}) =>
      request(app).get(path).set(headers).query(query),
    post: send('post'),
    put: send('put'),
    delete: send('delete'),
  }
}

export type Client = ReturnType<typeof clientWith>

export const signedOut = clientWith({})

export function signedInAs(userId: Ulid) {
  return clientWith({ [USER_HEADER]: userId })
}

export function signedInAsStaff(userId: Ulid) {
  return clientWith({ [USER_HEADER]: userId, [SECOND_STEP_HEADER]: 'yes' })
}

/** Run before each test. Real transactions, so a refused request really rolls back. */
export function setUpApi() {
  vi.mocked(QueueService.add).mockResolvedValue(undefined as never)
  vi.mocked(PgClient).runInTransaction.mockImplementation(realTransaction())
}

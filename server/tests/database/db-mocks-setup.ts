// The pool is built at import time, not in beforeAll: test files call getClient()
// at module top level, which runs before any hook.
import { afterAll, vi } from 'vitest'
import { Pool } from 'pg'
import * as PgClient from '../../db'

vi.mock(import('../../db'))
// Azure's client is built when a service is imported, and the API router imports them all.
vi.mock(import('@azure/identity'))
vi.mock(import('../../services/MailService'))
vi.mock(import('../../utils/google-spreadsheet'), async (importOriginal) => ({
  ...(await importOriginal()),
  loadGoogleSpreadsheet: vi.fn(),
}))

const pool = new Pool({
  database: process.env.POSTGRES_DB || 'upchieve',
  user: process.env.POSTGRES_USER || 'admin',
  password: process.env.POSTGRES_PASSWORD || 'Password123',
  port: Number(process.env.DB_PORT || (process.env.CI ? 5432 : 5502)),
  host: process.env.CI ? 'postgres' : 'localhost',
})
pool.on('connect', async (client) => {
  await client.query('SET search_path TO upchieve;')
})
globalThis.__TEST_DB_CLIENT__ = pool

const mockedClient = vi.mocked(PgClient)
mockedClient.getClient.mockReturnValue(pool)
mockedClient.getRoClient.mockReturnValue(pool)
mockedClient.runInTransaction.mockImplementation(async (cb) => {
  return cb(pool)
})

afterAll(async () => {
  await pool.end()
})

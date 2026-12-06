import { Pool } from 'pg'
import { afterAll, vi } from 'vitest'
import * as PgClient from '../../db'

vi.mock(import('../../db'))

const pool = new Pool({
  database: process.env.POSTGRES_DB || 'upchieve',
  user: process.env.POSTGRES_USER || 'admin',
  password: process.env.POSTGRES_PASSWORD || 'Password123',
  port: Number(process.env.DB_PORT || (process.env.CI ? 5432 : 5502)),
  host: process.env.CI ? 'postgres' : 'localhost',
})
pool.on('connect', (client) => client.query('SET search_path TO upchieve;'))
afterAll(() => pool.end())

const mockedClient = vi.mocked(PgClient)
mockedClient.getClient.mockReturnValue(pool)
mockedClient.getRoClient.mockReturnValue(pool)
mockedClient.runInTransaction.mockImplementation(async (cb) => cb(pool))

import logger from './logger'
import { Pool, PoolClient } from 'pg'
import config from './config'
import { secondsInMs } from './utils/time-utils'

const PG_POOL_MAX = 50
const PG_CONNECTION_TIMEOUT_MS = secondsInMs(5)
const PG_IDLE_TIMEOUT_MS = secondsInMs(60)

// TODO: exponential backoff, reconnect strategy
export function buildClient(): Pool {
  return new Pool({
    // connectionString
    host: config.postgresHost,
    port: config.postgresPort,
    user: config.postgresUser,
    password: config.postgresPassword,
    database: config.postgresDatabase,
    ssl: config.postgresRequireSSL ? { rejectUnauthorized: false } : false,
    max: PG_POOL_MAX,
    connectionTimeoutMillis: PG_CONNECTION_TIMEOUT_MS,
    idleTimeoutMillis: PG_IDLE_TIMEOUT_MS,
  })
}

export function buildReadOnlyClient(): Pool {
  return new Pool({
    // connectionString
    host: config.postgresRoHost,
    port: config.postgresPort,
    user: config.postgresUser,
    password: config.postgresPassword,
    database: config.postgresRoDatabase,
    ssl: config.postgresRequireSSL ? { rejectUnauthorized: false } : false,
    max: PG_POOL_MAX,
    connectionTimeoutMillis: PG_CONNECTION_TIMEOUT_MS,
    idleTimeoutMillis: PG_IDLE_TIMEOUT_MS,
  })
}

export function buildAnalyticsClient(): Pool {
  return new Pool({
    // connectionString
    host: config.postgresAnalyticsHost,
    port: config.postgresPort,
    user: config.postgresUser,
    password: config.postgresPassword,
    database: config.postgresDatabase,
    ssl: config.postgresRequireSSL ? { rejectUnauthorized: false } : false,
    max: PG_POOL_MAX,
    connectionTimeoutMillis: PG_CONNECTION_TIMEOUT_MS,
    idleTimeoutMillis: PG_IDLE_TIMEOUT_MS,
  })
}

let client: Pool | undefined
let roClient: Pool | undefined
let analyticsClient: Pool | undefined

export async function setupDbConnection() {
  getClient().on('error', (err) => console.error(`PG ERROR: ${err}`))
  getRoClient().on('error', (err) => console.error(`PG ERROR: ${err}`))
  getAnalyticsClient().on('error', (err) => console.error(`PG ERROR: ${err}`))

  try {
    getClient()
      .connect()
      .then((v) => v.release())
    getRoClient()
      .connect()
      .then((v) => v.release())
    getAnalyticsClient()
      .connect()
      .then((v) => v.release())
  } catch (err) {
    logger.error('Failed to connect to the databases', { err })
    process.exit(1)
  }
}

export async function connect(): Promise<void> {
  try {
    getClient()
      .connect()
      .then((v) => v.release())
  } catch (err) {
    logger.error('Failed to connect to the database', { err })
    process.exit(1)
  }
}

export function getClient(): Pool {
  if (!client) {
    client = buildClient()
  }
  return client
}

export function getRoClient(): Pool {
  if (!roClient) {
    roClient = buildReadOnlyClient()
  }
  return roClient
}

export function getAnalyticsClient(): Pool {
  if (!analyticsClient) {
    analyticsClient = buildAnalyticsClient()
  }
  return analyticsClient
}

export async function closeClient(): Promise<void> {
  await client?.end()
}

export type TransactionClient = Pool | PoolClient
export async function runInTransaction<T>(
  cb: (tc: TransactionClient) => Promise<T>,
  existingTc?: TransactionClient
) {
  if (existingTc) return cb(existingTc)

  const tc = await getClient().connect()
  try {
    await tc.query('BEGIN')
    const result = await cb(tc)
    await tc.query('COMMIT')
    return result
  } catch (err) {
    await tc.query('ROLLBACK')
    throw err
  } finally {
    tc.release()
  }
}

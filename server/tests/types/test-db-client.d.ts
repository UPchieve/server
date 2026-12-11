import type { Pool } from 'pg'

declare global {
  var __TEST_DB_CLIENT__: Pool
}

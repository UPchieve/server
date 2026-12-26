import { afterAll, vi } from 'vitest'
import { closeClient } from '../../db'

vi.mock(import('../../db'), async (importOriginal) => {
  const real = await importOriginal()
  return {
    ...real,
    getRoClient: real.getClient,
    getAnalyticsClient: real.getClient,
    // Calls the real one, but lets a test wrap a transaction's client.
    runInTransaction: vi.fn().mockImplementation(real.runInTransaction),
  }
})
// Azure's client is built when a service is imported, and the API router imports them all.
vi.mock(import('@azure/identity'))
vi.mock(import('../../services/MailService'))
vi.mock(import('../../utils/google-spreadsheet'), async (importOriginal) => ({
  ...(await importOriginal()),
  loadGoogleSpreadsheet: vi.fn(),
}))

afterAll(closeClient)

import { describe, test, expect, beforeEach, vi } from 'vitest'
import { Job } from 'bull'
import generateAndStoreWaitTimeHeatMap from '../../worker/jobs/generateAndStoreWaitTimeHeatMap'
import * as SessionService from '../../services/SessionService'
import * as SessionUtils from '../../utils/session-utils'
vi.mock(import('../../services/SessionService'))

const mockedSessionService = vi.mocked(SessionService)
const job = { name: 'GenerateAndStoreWaitTimeHeatMap' } as Job<undefined>

describe('GenerateAndStoreWaitTimeHeatMap', () => {
  beforeEach(async () => {
    vi.resetAllMocks()
  })

  test('Should not throw an error if successfully generated and stored the heat map', () => {
    mockedSessionService.generateAndStoreWaitTimeHeatMap.mockResolvedValueOnce(
      SessionUtils.createEmptyHeatMap()
    )
    expect(() => generateAndStoreWaitTimeHeatMap(job)).not.toThrow()
  })

  test('Should let error bubble up if failed to generate or store the heat map', async () => {
    mockedSessionService.generateAndStoreWaitTimeHeatMap.mockImplementationOnce(
      async () => {
        throw new Error('Unable to store heat map')
      }
    )
    await expect(generateAndStoreWaitTimeHeatMap(job)).rejects.toThrow()
  })
})

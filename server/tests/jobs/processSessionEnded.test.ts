import { describe, test, expect, beforeEach, vi } from 'vitest'
import { Job } from 'bull'
import { getUuid } from '../../models/pgUtils'
import * as ProgressReportsService from '../../services/ProgressReportsService'
import * as IncentiveProgramService from '../../services/IncentiveProgramService'
import * as SessionService from '../../services/SessionService'
import * as SessionFlagsService from '../../services/SessionFlagsService'
import * as SessionSummariesService from '../../services/SessionSummariesService'
import processSessionEnded from '../../worker/jobs/processSessionEnded'

vi.mock(import('../../services/SessionService'))
vi.mock(import('../../services/SessionFlagsService'))
vi.mock(import('../../services/SessionSummariesService'))
vi.mock(import('../../services/ProgressReportsService'))
vi.mock(import('../../services/IncentiveProgramService'))

const mockedSessionService = vi.mocked(SessionService)
const mockedSessionFlagsService = vi.mocked(SessionFlagsService)
const mockedSessionSummariesService = vi.mocked(SessionSummariesService)
const mockedProgressReportsService = vi.mocked(ProgressReportsService)
const mockedIncentiveProgramService = vi.mocked(IncentiveProgramService)

describe('processSessionEnded', () => {
  const sessionId = getUuid()
  const job = {
    data: { sessionId },
    name: 'ProcessSessionEnded',
  } as Job<{ sessionId: string }>

  beforeEach(() => {
    vi.clearAllMocks()
  })

  test('should call all session processing services in correct order', async () => {
    await processSessionEnded(job)

    // Only enforce call order between strictly sequential steps
    const orderedSteps = [
      mockedSessionFlagsService.processSessionMetrics,
      mockedSessionService.processCalculateMetrics,
      mockedSessionService.processSessionEditors,
    ]

    let previousStepCallOrder = -1
    for (const step of orderedSteps) {
      const currentStepCallOrder = step.mock.invocationCallOrder[0]
      expect(currentStepCallOrder).toBeGreaterThan(previousStepCallOrder)
      previousStepCallOrder = currentStepCallOrder
      expect(step).toHaveBeenCalledWith(sessionId)
      expect(step).toHaveBeenCalledTimes(1)
    }

    expect(
      mockedSessionSummariesService.queueGenerateSessionSummaryForSession
    ).toHaveBeenCalledWith(sessionId)
    expect(mockedSessionService.processEmailVolunteer).toHaveBeenCalledWith(
      sessionId
    )
    expect(
      mockedSessionService.processFirstSessionCongratsEmail
    ).toHaveBeenCalledWith(sessionId)
    expect(
      mockedProgressReportsService.queueGenerateProgressReportForUser
    ).toHaveBeenCalledWith(sessionId)
    expect(
      mockedIncentiveProgramService.queueFallIncentiveSessionQualificationJob
    ).toHaveBeenCalledWith(sessionId)
    expect(mockedSessionService.processSessionReported).toHaveBeenCalledWith(
      sessionId
    )
    expect(mockedSessionService.processSessionTranscript).toHaveBeenCalledWith(
      sessionId
    )
    expect(
      mockedSessionService.processSessionEndedAnalytics
    ).toHaveBeenCalledWith(sessionId)
  })

  test('should throw an error if one of the services fails', async () => {
    const errorMessage = 'Service failed'
    mockedSessionFlagsService.processSessionMetrics.mockRejectedValueOnce(
      new Error(errorMessage)
    )

    await expect(processSessionEnded(job)).rejects.toThrow(
      `Failed to complete ProcessSessionEnded for session ${sessionId}: Error: ${errorMessage}`
    )
  })
})

import { describe, test, expect, beforeEach, vi } from 'vitest'
import * as SessionSummariesService from '../../services/SessionSummariesService'
import * as ClaudeService from '../../services/ClaudeService'
import * as AiObservabilityService from '../../services/AiObservabilityService'
import * as PromptService from '../../services/PromptService'
import * as ProgressReportsService from '../../services/ProgressReportsService'
import * as StudentService from '../../services/StudentService'
import * as SessionRepo from '../../models/Session/queries'
import * as SessionSummariesRepo from '../../models/SessionSummaries/queries'
import * as Subjects from '../../models/Subjects'
import { isStudentSessionSummaryEnabled } from '../../services/FeatureFlagService'

vi.mock(import('../../logger'))
vi.mock(import('../../services/ClaudeService'))
vi.mock(import('../../services/AiObservabilityService'))
vi.mock(import('../../services/PromptService'))
vi.mock(import('../../services/ProgressReportsService'))
vi.mock(import('../../services/StudentService'))
vi.mock(import('../../models/Session/queries'))
vi.mock(import('../../models/SessionSummaries/queries'))
vi.mock(import('../../models/Subjects'))
vi.mock(import('../../services/QueueService'))

const mockedClaude = vi.mocked(ClaudeService)
const mockedObservability = vi.mocked(AiObservabilityService)
const mockedPromptService = vi.mocked(PromptService)
const mockedProgressReports = vi.mocked(ProgressReportsService)
const mockedStudentService = vi.mocked(StudentService)
const mockedSessionRepo = vi.mocked(SessionRepo)
const mockedSubjects = vi.mocked(Subjects)
const mockedFeatureFlag = vi.mocked(isStudentSessionSummaryEnabled)

const SESSION_ID = 'session-id'
const USER_PROMPT = 'formatted transcript'

beforeEach(() => {
  vi.clearAllMocks()

  mockedSessionRepo.getSessionById.mockResolvedValue({
    id: SESSION_ID,
    volunteerId: 'volunteer-id',
    studentId: 'student-id',
    subject: 'algebraOne',
    toolType: 'whiteboard',
  } as any)
  mockedSessionRepo.getMessagesForFrontend.mockResolvedValue([] as any)
  mockedSubjects.getSubjectAndTopic.mockResolvedValue({
    subjectName: 'algebraOne',
    topicName: 'math',
  } as any)
  mockedProgressReports.formatSessionsForBotPrompt.mockResolvedValue(
    USER_PROMPT
  )
  // No classes, so only the student summary is generated.
  mockedStudentService.getActiveClassesForStudent.mockResolvedValue([] as any)
  mockedFeatureFlag.mockResolvedValue(true)

  mockedPromptService.getPromptWithFallback.mockImplementation(
    async (name: any) =>
      ({ isFallback: false, prompt: `prompt:${name}`, version: '1' }) as any
  )

  mockedObservability.runWithTrace.mockImplementation(async (cb) => ({
    result: await cb({} as any),
    traceId: 'trace-id',
  }))
  mockedObservability.runWithModelObservation.mockImplementation((cb) => cb())
  mockedClaude.invokeModel.mockResolvedValue('a summary' as any)
})

describe('generateSessionSummaryForSession', () => {
  test('saves the returned summary against the session', async () => {
    await SessionSummariesService.generateSessionSummaryForSession(SESSION_ID)

    expect(SessionSummariesRepo.addSessionSummary).toHaveBeenCalledWith(
      SESSION_ID,
      'a summary',
      'student',
      'trace-id'
    )
  })
})

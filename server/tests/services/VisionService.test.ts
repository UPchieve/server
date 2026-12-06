import { describe, test, expect, beforeEach, vi } from 'vitest'
import logger from '../../logger'
import * as PromptService from '../../services/PromptService'
import * as ClaudeService from '../../services/ClaudeService'
import * as VisionService from '../../services/VisionService'
import * as AiObservabilityService from '../../services/AiObservabilityService'
import * as imageUtils from '../../utils/image-utils'

vi.mock(import('../../logger'))
vi.mock(import('../../services/PromptService'))
vi.mock(import('../../services/ClaudeService'))
vi.mock(import('../../services/AiObservabilityService'))
vi.mock(import('../../utils/image-utils'))
vi.mock(import('../../utils/environments'))

const mockedLogger = vi.mocked(logger)
const mockedAiObservabilityService = vi.mocked(AiObservabilityService)
const mockedPromptService = vi.mocked(PromptService)
const mockedClaudeService = vi.mocked(ClaudeService)
const mockedImageUtils = vi.mocked(imageUtils)

beforeEach(() => {
  vi.clearAllMocks()
  vi.resetAllMocks()
  mockedAiObservabilityService.runWithTrace.mockImplementation(async (cb) => {
    return { result: await cb({} as any), traceId: '' }
  })
  mockedImageUtils.resize.mockResolvedValue({
    data: Buffer.from('resized'),
    mediaType: 'image/jpeg',
  })
})

describe('describeWhiteboardSnapshot', () => {
  test('Should return description from vision model', async () => {
    const descriptionResult = 'An image of a test file'

    mockedPromptService.getPromptWithFallback.mockResolvedValueOnce({
      isFallback: true,
      prompt: 'prompt',
      version: 'FALLBACK',
    })
    mockedAiObservabilityService.runWithModelObservation.mockImplementationOnce(
      (cb) => {
        return cb()
      }
    )
    mockedClaudeService.invokeModel.mockResolvedValueOnce(descriptionResult)

    const result = await VisionService.describeWhiteboardSnapshot(
      Buffer.from('img'),
      'sessionId'
    )
    expect(result).toBe(descriptionResult)
    expect(mockedPromptService.getPromptWithFallback).toHaveBeenCalled()
    expect(mockedImageUtils.resize).toHaveBeenCalled()
    expect(
      mockedAiObservabilityService.runWithModelObservation
    ).toHaveBeenCalled()
    expect(mockedClaudeService.invokeModel).toHaveBeenCalled()
  })

  test('Should return empty string and log error if a step in the analysis fails', async () => {
    const err = new Error('fail')

    mockedPromptService.getPromptWithFallback.mockRejectedValueOnce(err)

    const result = await VisionService.describeWhiteboardSnapshot(
      Buffer.from('img'),
      'sessionId'
    )
    expect(result).toBe('')
    expect(mockedLogger.error).toHaveBeenCalledWith(
      'Error while analyzing whiteboard snapshot for progress report',
      { err }
    )
  })
})

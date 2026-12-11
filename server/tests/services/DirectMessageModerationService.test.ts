import { describe, test, expect, beforeEach, afterEach, vi } from 'vitest'
import { LangfuseTraceClient } from 'langfuse-core'
import { getUuid } from '../../models/pgUtils'
import * as DirectMessageModerationService from '../../services/DirectMessageModerationService'
import * as ModerationService from '../../services/ModerationService'
import * as Regex from '../../services/ModerationService/regex'
import * as DirectMessageModerationRepo from '../../models/DirectMessageModeration/queries'
import { client as langfuseClient } from '../../clients/langfuse'
import type { DirectMessageModerationContext } from '../../types/direct-messages'
import {
  buildDirectMessage,
  buildDirectMessageModerationContext,
  buildRegexModerationResult,
} from '../mocks/generate'

vi.mock(import('../../services/ModerationService'))
vi.mock(import('../../services/ModerationService/regex'))
vi.mock(import('../../models/DirectMessageModeration/queries'))
vi.mock<{
  client: Pick<typeof import('../../clients/langfuse').client, 'trace'>
}>(import('../../clients/langfuse'), () => ({
  client: { trace: vi.fn() },
}))

const mockedModerationService = vi.mocked(ModerationService)
const mockedRegex = vi.mocked(Regex)
const mockedDirectMessageModerationRepo = vi.mocked(DirectMessageModerationRepo)
const mockedLangfuseClient = vi.mocked(langfuseClient)

let context: DirectMessageModerationContext

beforeEach(() => {
  vi.resetAllMocks()
  context = buildDirectMessageModerationContext()
  mockedLangfuseClient.trace.mockReturnValue(
    new LangfuseTraceClient(langfuseClient, getUuid())
  )
  mockedRegex.regexModerate.mockResolvedValue(buildRegexModerationResult())
  mockedDirectMessageModerationRepo.getRecentMessages.mockResolvedValue([])
  mockedModerationService.moderatePendingMessage.mockResolvedValue([])
})

afterEach(() => {
  vi.useRealTimers()
})

describe('moderateMessage', () => {
  describe('when regex matches', () => {
    beforeEach(() => {
      mockedRegex.regexModerate.mockResolvedValue(
        buildRegexModerationResult({
          isClean: false,
          failures: { failures: { EMAIL: ['email'] } },
        })
      )
    })

    test('allows the message when AI overrides the regex result', async () => {
      mockedModerationService.getAiModerationResult.mockResolvedValue({
        results: { appropriate: true, reasons: {}, message: context.message },
      })
      const result = await DirectMessageModerationService.moderateMessage({
        ...context,
        senderId: context.volunteerId,
      })
      expect(result).toEqual({
        blocked: false,
        censoredBy: 'regex',
        reasons: ['EMAIL'],
      })
      expect(
        mockedModerationService.getAiModerationResult
      ).toHaveBeenCalledWith(
        { message: context.message },
        true,
        expect.anything()
      )
      expect(
        mockedDirectMessageModerationRepo.getRecentMessages
      ).not.toHaveBeenCalled()
    })

    test('keeps the regex rejection when AI is unavailable', async () => {
      mockedModerationService.getAiModerationResult.mockResolvedValue(null)
      const result =
        await DirectMessageModerationService.moderateMessage(context)
      expect(result).toEqual({
        blocked: true,
        censoredBy: 'regex',
        reasons: ['EMAIL'],
      })
    })

    test('uses the AI reasons when AI confirms the rejection', async () => {
      mockedModerationService.getAiModerationResult.mockResolvedValue({
        results: {
          appropriate: false,
          reasons: { PII: [] },
          message: context.message,
        },
      })
      const result =
        await DirectMessageModerationService.moderateMessage(context)
      expect(result).toEqual({
        blocked: true,
        censoredBy: 'regex',
        reasons: ['PII'],
      })
    })
  })

  describe('when regex passes', () => {
    test('checks recent messages in order and includes the proposed message', async () => {
      const previousMessage = buildDirectMessage({
        conversationId: context.conversationId,
        senderId: context.volunteerId,
      })
      mockedDirectMessageModerationRepo.getRecentMessages.mockResolvedValue([
        previousMessage,
      ])
      const result =
        await DirectMessageModerationService.moderateMessage(context)
      expect(result).toEqual({ blocked: false, reasons: [] })
      expect(
        mockedDirectMessageModerationRepo.getRecentMessages
      ).toHaveBeenCalledWith(context.conversationId, 50)
      expect(
        mockedModerationService.moderatePendingMessage
      ).toHaveBeenCalledWith(context, [previousMessage], expect.anything())
      expect(
        mockedModerationService.getAiModerationResult
      ).not.toHaveBeenCalled()
    })

    test('blocks violations returned for the pending message', async () => {
      mockedModerationService.moderatePendingMessage.mockResolvedValue([
        'PLATFORM_CIRCUMVENTION',
      ])
      const result =
        await DirectMessageModerationService.moderateMessage(context)
      expect(result).toEqual({
        blocked: true,
        censoredBy: 'ai',
        reasons: ['PLATFORM_CIRCUMVENTION'],
      })
    })

    test('prevents delivery when contextual moderation fails', async () => {
      mockedModerationService.moderatePendingMessage.mockRejectedValue(
        new Error('AI error')
      )
      const result =
        await DirectMessageModerationService.moderateMessage(context)
      expect(result).toMatchObject({
        blocked: true,
        unavailable: true,
        reasons: ['MODERATION_UNAVAILABLE'],
      })
    })

    test('prevents delivery when contextual moderation times out', async () => {
      vi.useFakeTimers()
      mockedModerationService.moderatePendingMessage.mockReturnValue(
        new Promise(() => {})
      )
      const moderation = DirectMessageModerationService.moderateMessage(context)
      await vi.advanceTimersByTimeAsync(10001)
      await expect(moderation).resolves.toMatchObject({
        blocked: true,
        unavailable: true,
      })
    })
  })
})

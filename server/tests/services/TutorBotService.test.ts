import { describe, test, expect, beforeEach, vi, type Mock } from 'vitest'
import * as TutorBotService from '../../services/TutorBotService'
import * as PromptService from '../../services/PromptService'
import * as TutorBotRepo from '../../models/TutorBot'
import * as QuillDocService from '../../services/QuillDocService'
import * as SessionService from '../../services/SessionService'
import SocketService from '../../services/SocketService'
import { network, refusing } from '../fakes'
import { bedrock, foundry } from '../fakes/claude'

vi.mock(import('../../logger'))
vi.mock(import('../../services/PromptService'))
vi.mock(import('../../models/TutorBot'))
vi.mock(import('../../services/QuillDocService'))
vi.mock(import('../../services/SessionService'))
vi.mock(import('../../services/SocketService'))
vi.mock<{
  client: {
    trace: (
      ...args: Parameters<typeof import('../../clients/langfuse').client.trace>
    ) => unknown
  }
}>(import('../../clients/langfuse'), () => ({
  client: {
    trace: vi.fn(() => ({
      generation: vi.fn(() => ({ end: vi.fn(), update: vi.fn() })),
      update: vi.fn(),
    })),
  },
}))
vi.mock(import('../../utils/image-utils'))
vi.mock(import('../../db'), () => ({
  getClient: vi.fn(),
  runInTransaction: vi.fn(async (cb: any) => cb({})),
}))

const mockedPromptService = vi.mocked(PromptService)
const mockedTutorBotRepo = vi.mocked(TutorBotRepo)
const mockedQuillDocService = vi.mocked(QuillDocService)
const mockedSessionService = vi.mocked(SessionService)

const CONVERSATION_ID = 'conversation-id'
const USER_ID = 'user-id'

beforeEach(() => {
  vi.clearAllMocks()
  ;(SocketService.getInstance as Mock) = vi.fn(() => ({
    emitTutorBotMessage: vi.fn(),
  }))

  mockedTutorBotRepo.insertTutorBotConversationMessage.mockImplementation(
    (async ({ message }: { message: string }) => ({
      id: 'message-id',
      message,
    })) as any
  )
  mockedTutorBotRepo.getTutorBotConversationById.mockResolvedValue({
    id: CONVERSATION_ID,
    sessionId: undefined,
  } as any)
  mockedTutorBotRepo.getTutorBotTranscriptByConversationId.mockResolvedValue({
    messages: [
      { senderUserType: 'student', message: 'what is 2 + 2?' },
      { senderUserType: 'bot', message: 'what do you think?' },
    ],
  } as any)
  mockedSessionService.getSessionById.mockResolvedValue(undefined as any)
  mockedQuillDocService.getCurrentSessionDocEditor.mockResolvedValue(
    undefined as any
  )
  mockedQuillDocService.getDocEditorImages.mockResolvedValue([] as any)

  mockedPromptService.getPromptWithFallback.mockResolvedValue({
    isFallback: false,
    prompt: 'tutor prompt for {{subject}}',
    version: '1',
  } as any)
})

const addStudentMessage = () =>
  TutorBotService.addMessageToConversation({
    userId: USER_ID,
    conversationId: CONVERSATION_ID,
    message: 'what is 2 + 2?',
    senderUserType: 'student',
    subjectName: 'algebraOne',
  } as any)

describe('addMessageToConversation', () => {
  test('answers the student with the response the model gave', async () => {
    const { botResponse } = await addStudentMessage()

    expect(botResponse.message).toBe(
      bedrock.recordings.tutorBot.response.content[0].input.response
    )
  })

  test("answers through Foundry when Bedrock can't", async () => {
    network.use(refusing(bedrock))

    const { botResponse } = await addStudentMessage()

    expect(botResponse.message).toBe(
      foundry.recordings.tutorBot.response.content[0].input.response
    )
  })

  test("saves the student's own message, not just the answer", async () => {
    const { userMessage } = await addStudentMessage()

    expect(userMessage.message).toBe('what is 2 + 2?')
  })

  test("tells the student their messages aren't clear when neither Bedrock nor Foundry answers", async () => {
    network.use(refusing(bedrock), refusing(foundry))

    const { botResponse } = await addStudentMessage()

    expect(botResponse.message).toContain("messages aren't clear")
  })
})

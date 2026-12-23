import { describe, test, expect, beforeEach, vi, type Mock } from 'vitest'
import { Server } from 'socket.io'
import { routeSockets } from '../../../router/api/sockets'
import * as SessionService from '../../../services/SessionService'
import * as DirectMessageService from '../../../services/DirectMessageService'
import * as SessionTranslationService from '../../../services/SessionTranslationService'
import { ConversationNotFoundError } from '../../../services/Errors'
import { getUuid } from '../../../models/pgUtils'
import SocketService from '../../../services/SocketService'
import {
  DirectMessageModerationError,
  SessionJoinError,
} from '../../../models/Errors'
import { SocketUser } from '../../../types/socket-types'
import {
  buildUserContactInfo,
  buildDirectMessageConversation,
  buildDirectMessage,
} from '../../mocks/generate'
import { extractSocketUser } from '../../../router/extract-user'
import { observeWebTransaction } from '../../../utils/newRelicUtil'

vi.mock(import('../../../router/middleware/session'), () => ({
  default: vi.fn(),
}))
vi.mock(import('../../../services/SessionService'))
vi.mock(import('../../../services/DirectMessageService'))
vi.mock(import('../../../services/SessionTranslationService'))
vi.mock(import('../../../services/SocketService'))
vi.mock(import('../../../router/extract-user'))
vi.mock(import('../../../utils/newRelicUtil'), () => ({
  observeWebTransaction: vi.fn((_url: string, fn: () => Promise<void>) => fn()),
}))

const mockedSessionService = vi.mocked(SessionService)
const mockedSocketService = vi.mocked(SocketService)
const mockedDirectMessageService = vi.mocked(DirectMessageService)
const mockedExtractSocketUser = vi.mocked(extractSocketUser)

let mockUser = buildUserContactInfo()

function mockIo() {
  type BroadcastMock = {
    to: Mock<(...args: [string]) => BroadcastMock>
    emit: Mock
  }
  const broadcast = { rooms: [] as string[], emit: vi.fn() }
  const chain: BroadcastMock = {
    to: vi.fn((room: string): BroadcastMock => {
      broadcast.rooms.push(room)
      return chain
    }),
    emit: broadcast.emit,
  }
  return { io: { use: vi.fn(), on: vi.fn(), to: chain.to }, broadcast }
}

function connectSocket(io = mockIo().io) {
  routeSockets(io as unknown as Server)
  const onConnection = io.on.mock.calls.find(
    ([event]) => event === 'connection'
  )![1]
  const socket = {
    request: { user: mockUser },
    recovered: false,
    data: {},
    conn: { on: vi.fn(), once: vi.fn() },
    join: vi.fn(),
    leave: vi.fn(),
    emit: vi.fn(),
    on: vi.fn(),
    onAny: vi.fn(),
    onAnyOutgoing: vi.fn(),
  }
  onConnection(socket as unknown as SocketUser)
  return socket
}

describe('routeSockets', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    mockUser = buildUserContactInfo()
    mockedExtractSocketUser.mockResolvedValue(mockUser)
  })

  // Socket.IO sends CONNECT before the 'connection' handler runs, so a client
  // event can arrive while the connection setup is still awaiting.
  test('registers event handlers before the connection setup finishes, then runs it', () => {
    mockedSessionService.currentSession.mockReturnValue(new Promise(() => {}))
    const socket = connectSocket()

    expect(socket.on.mock.calls.map(([event]) => event)).toEqual(
      expect.arrayContaining(['sessions:join', 'sessions/recap:join'])
    )
    expect(socket.join).toHaveBeenCalledWith(mockUser.id)
  })

  test('sessions:join failure ack carries the refusal code', async () => {
    mockedSocketService.getInstance.mockReturnValue({
      joinSession: vi.fn().mockRejectedValue(
        new SessionJoinError({
          message: 'session ended',
          code: 'SESSION_ENDED',
        })
      ),
    } as unknown as SocketService)
    const socket = connectSocket()
    const onJoin = socket.on.mock.calls.find(
      ([event]) => event === 'sessions:join'
    )![1]
    const callback = vi.fn()

    await onJoin({ sessionId: 'session-id' }, callback)

    expect(callback).toHaveBeenCalledWith(
      expect.objectContaining({ success: false, code: 'SESSION_ENDED' })
    )
  })

  test('relays speaking only from the joined session, including refreshes and stop', async () => {
    const { io } = mockIo()
    const emit = vi.fn()
    const except = vi.fn().mockReturnValue({ emit })
    const inRoom = vi.fn().mockReturnValue({ except })
    const socket = connectSocket(Object.assign(io, { in: inRoom }))
    Object.assign(socket, {
      data: { sessionId: 'session-1' },
      rooms: new Set(['sessions-session-1']),
    })
    const handler = socket.on.mock.calls.find(
      ([event]) => event === 'session:speaking'
    )![1]
    await handler({ sessionId: 'other', isSpeaking: true })
    expect(inRoom).not.toHaveBeenCalled()
    await handler({ sessionId: 'session-1', isSpeaking: true })
    await handler({ sessionId: 'session-1', isSpeaking: true })
    expect(emit).toHaveBeenCalledTimes(2)
    expect(inRoom).toHaveBeenCalledWith('sessions-session-1')
    expect(except).toHaveBeenCalledWith(mockUser.id)
    expect(emit).toHaveBeenLastCalledWith('session:partner-speaking', {
      sessionId: 'session-1',
      userId: mockUser.id,
      isSpeaking: true,
    })
    await handler({ sessionId: 'session-1', isSpeaking: false })
    expect(emit).toHaveBeenLastCalledWith('session:partner-speaking', {
      sessionId: 'session-1',
      userId: mockUser.id,
      isSpeaking: false,
    })
  })

  // TODO: Review test.
  test('sends a saved message, then its translation', async () => {
    const translation = {
      sessionId: 'session-id',
      user: mockUser.id,
      contents: 'hola',
      translation: 'hello',
      outcome: 'translated' as const,
    }
    mockedSessionService.saveMessage.mockResolvedValue('message-id')
    vi.mocked(SessionTranslationService.translateMessage).mockResolvedValue(
      translation
    )
    const emit = vi.fn()
    const { io } = mockIo()
    const socket = connectSocket(
      Object.assign(io, { in: vi.fn(() => ({ emit })) })
    )
    const onMessage = socket.on.mock.calls.find(
      ([event]) => event === 'message'
    )![1]

    await onMessage({ sessionId: 'session-id', message: 'hola', source: '' })

    expect(SessionTranslationService.translateMessage).toHaveBeenCalledWith(
      expect.objectContaining({ messageId: 'message-id', message: 'hola' })
    )
    expect(emit.mock.calls.map(([event]) => event)).toEqual([
      'messageSend',
      'sessionTranslation',
    ])
    expect(emit).toHaveBeenLastCalledWith('sessionTranslation', translation)
  })

  // TODO: Review tests.
  describe('messages sent in quick succession', () => {
    function setup() {
      // As the real one does, return without waiting for the message.
      vi.mocked(observeWebTransaction).mockImplementation(async (_url, fn) => {
        void fn()
      })
      const emit = vi.fn()
      const { io } = mockIo()
      const socket = connectSocket(
        Object.assign(io, { in: vi.fn(() => ({ emit })) })
      )
      const onMessage = socket.on.mock.calls.find(
        ([event]) => event === 'message'
      )![1]
      return {
        send: (message: string) =>
          onMessage({ sessionId: 'session-id', message, source: '' }),
        sentMessages: () =>
          emit.mock.calls
            .filter(([event]) => event === 'messageSend')
            .map(([, { contents }]) => contents),
      }
    }

    // TODO: Review test.
    test('go out in order when the first takes longer to translate', async () => {
      const { send, sentMessages } = setup()
      let finishTranslating!: () => void
      vi.mocked(SessionTranslationService.translateMessage).mockReturnValueOnce(
        new Promise((resolve) => (finishTranslating = () => resolve(undefined)))
      )

      send('first')
      send('second')
      await vi.waitFor(() =>
        expect(
          SessionTranslationService.translateMessage
        ).toHaveBeenCalledTimes(2)
      )
      expect(sentMessages()).toEqual([])

      finishTranslating()
      await vi.waitFor(() =>
        expect(sentMessages()).toEqual(['first', 'second'])
      )
    })

    // TODO: Review test.
    test("aren't held up by one that fails", async () => {
      const { send, sentMessages } = setup()
      mockedSessionService.saveMessage.mockRejectedValueOnce(
        new Error('db down')
      )

      send('first')
      send('second')

      await vi.waitFor(() => expect(sentMessages()).toEqual(['second']))
    })
  })

  describe('direct-message:send', () => {
    beforeEach(() => {
      vi.clearAllMocks()
    })

    function getHandler(socket: ReturnType<typeof connectSocket>) {
      return socket.on.mock.calls.find(
        ([event]) => event === 'direct-message:send'
      )![1]
    }

    test("sends the saved message to both participants' rooms", async () => {
      const { io, broadcast } = mockIo()
      const socket = connectSocket(io)
      const conversation = buildDirectMessageConversation({
        studentId: mockUser.id,
      })
      const message = buildDirectMessage({
        conversationId: conversation.id,
        senderId: mockUser.id,
        createdAt: new Date('2026-10-01T12:00:00.000Z'),
      })
      mockedDirectMessageService.sendMessage.mockResolvedValue({
        conversation,
        message,
      })

      await getHandler(socket)({
        conversationId: conversation.id,
        contents: message.contents,
        clientMessageId: 'client-1',
      })

      expect(mockedDirectMessageService.sendMessage).toHaveBeenCalledWith(
        conversation.id,
        mockUser,
        message.contents
      )
      expect(broadcast.rooms).toEqual([mockUser.id, conversation.volunteerId])
      expect(broadcast.emit).toHaveBeenCalledWith('direct-message:new', {
        ...message,
        createdAt: '2026-10-01T12:00:00.000Z',
        clientMessageId: 'client-1',
        senderRole: 'student',
      })
      expect(socket.emit).not.toHaveBeenCalledWith(
        'direct-message:error',
        expect.anything()
      )
    })

    test("sends a message sent while shadow banned only to the student's room", async () => {
      const { io, broadcast } = mockIo()
      const socket = connectSocket(io)
      const conversation = buildDirectMessageConversation({
        studentId: mockUser.id,
      })
      const message = buildDirectMessage({
        conversationId: conversation.id,
        senderId: mockUser.id,
        sentWhileShadowbanned: true,
        createdAt: new Date('2026-10-01T12:00:00.000Z'),
      })
      mockedDirectMessageService.sendMessage.mockResolvedValue({
        conversation,
        message,
      })

      await getHandler(socket)({
        conversationId: conversation.id,
        contents: message.contents,
        clientMessageId: 'client-1',
      })

      expect(broadcast.rooms).toEqual([mockUser.id])
      // The sender can't tell their message was hidden
      const { sentWhileShadowbanned, ...publicMessage } = message
      expect(broadcast.emit).toHaveBeenCalledWith('direct-message:new', {
        ...publicMessage,
        createdAt: '2026-10-01T12:00:00.000Z',
        clientMessageId: 'client-1',
        senderRole: 'student',
      })
    })

    test('refreshes the sender so a ban applied after they connected is used', async () => {
      const socket = connectSocket()
      const conversation = buildDirectMessageConversation({
        studentId: mockUser.id,
      })
      mockedDirectMessageService.sendMessage.mockResolvedValue({
        conversation,
        message: buildDirectMessage({ conversationId: conversation.id }),
      })

      await getHandler(socket)({
        conversationId: conversation.id,
        contents: 'Hi!',
      })

      expect(mockedExtractSocketUser).toHaveBeenCalledWith(socket, true)
    })

    test('tells only the sender when the message cannot be sent', async () => {
      const { io, broadcast } = mockIo()
      const socket = connectSocket(io)
      const conversationId = getUuid()
      mockedDirectMessageService.sendMessage.mockRejectedValue(
        new ConversationNotFoundError()
      )

      await getHandler(socket)({
        conversationId,
        contents: 'Hi!',
        clientMessageId: 'client-1',
      })

      expect(socket.emit).toHaveBeenCalledWith('direct-message:error', {
        conversationId,
        clientMessageId: 'client-1',
      })
      expect(broadcast.emit).not.toHaveBeenCalled()
    })

    test('returns moderation reasons only to the sender and never broadcasts a blocked message', async () => {
      const { io, broadcast } = mockIo()
      const socket = connectSocket(io)
      const conversationId = getUuid()
      mockedDirectMessageService.sendMessage.mockRejectedValue(
        new DirectMessageModerationError(['PII'])
      )
      await getHandler(socket)({
        conversationId,
        contents: 'blocked',
        clientMessageId: 'pending',
      })
      expect(broadcast.emit).not.toHaveBeenCalled()
      expect(socket.emit).toHaveBeenCalledWith(
        'direct-message:error',
        expect.objectContaining({
          code: 'MODERATION_BLOCKED',
          reasons: ['PII'],
          clientMessageId: 'pending',
        })
      )
    })

    test('rejects a malformed conversation id without sending', async () => {
      const socket = connectSocket()

      await getHandler(socket)({ conversationId: 'not-an-id', contents: 'Hi!' })

      expect(mockedDirectMessageService.sendMessage).not.toHaveBeenCalled()
      expect(socket.emit).toHaveBeenCalledWith('direct-message:error', {
        conversationId: 'not-an-id',
        clientMessageId: undefined,
      })
    })
  })
})

import type { ErrorCode } from './vocabulary/errors.js'
import type { ReportReason } from './vocabulary/reports.js'
import type { ISODateString, Uuid } from './shared.js'

export type GetOrCreateConversationResponse = {
  conversationId: Uuid
}

export type DirectMessagePublic = {
  id: Uuid
  conversationId: Uuid
  senderId: Uuid
  contents: string
  createdAt: ISODateString
}

export type DirectMessagesResponse = {
  messages: DirectMessagePublic[]
}

export type UnreadDirectMessagesResponse = {
  senderIds: Uuid[]
}

export type SendDirectMessagePayload = {
  conversationId: Uuid
  contents: string
  clientMessageId?: string
}

export type NewDirectMessageEvent = DirectMessagePublic & {
  clientMessageId?: string
  senderRole: 'student' | 'volunteer'
}

export type DirectMessageErrorEvent = {
  conversationId?: Uuid
  clientMessageId?: string
  code?: Extract<ErrorCode, 'MODERATION_BLOCKED' | 'MODERATION_UNAVAILABLE'>
  message?: string
  reasons?: string[]
}

export type ReportDirectMessagePayload = {
  reportReason: ReportReason
  reportMessage?: string
}

export type ReportDirectMessageResponse = {
  reportId: Uuid
}

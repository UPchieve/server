import type { ISODateString, Uuid } from './shared.js'

export type TutorBotSenderType = 'student' | 'volunteer' | 'bot'
export type TutorBotHumanSenderType = Exclude<TutorBotSenderType, 'bot'>

export type MessagePayload = {
  userId: string
  conversationId: string
  message: string
  senderUserType: TutorBotHumanSenderType
  subjectName: string
}

export type ConversationPayload = {
  userId: string
  message: string
  senderUserType: TutorBotHumanSenderType
  subjectId: number
  sessionId?: string
}

export type TutorBotMessagePublic = {
  tutorBotConversationId: Uuid
  userId: Uuid
  senderUserType: TutorBotSenderType
  message: string
  createdAt: ISODateString
}

export type TutorBotTranscriptPublic = {
  conversationId: Uuid
  subjectId: number
  sessionId?: Uuid
  messages: TutorBotMessagePublic[]
}

export type TutorBotGeneratedMessagePublic = TutorBotMessagePublic & {
  traceId: string
  observationId: string | null
  status: string
}

export type TutorBotAddMessageResponsePublic = {
  userMessage: TutorBotMessagePublic
  botResponse: TutorBotGeneratedMessagePublic
}

export type TutorBotNewConversationPublic = {
  conversationId: Uuid
  userId: Uuid
  sessionId?: Uuid
  subjectId: number
  messages: [TutorBotMessagePublic, TutorBotGeneratedMessagePublic]
}

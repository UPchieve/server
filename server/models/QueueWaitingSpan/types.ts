import { Ulid } from '../pgUtils'

export type QueueLeaveReason =
  | 'manually exited queue'
  | 'inactive'
  | 'joined session'
  | 'switched role'
  | 'missed check-in'

export type OpenQueueWait = {
  userId: Ulid
  inQueueSince: Date
}

export type QueueWaitingSpan = {
  userId: Ulid
  joinedAt: Date
  leftAt?: Date
}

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

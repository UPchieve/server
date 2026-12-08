import type { Day, Hour, ISODateString, Uuid } from './shared.js'

export type VolunteerSubjectPresenceMap = { [subjectName: string]: number }

export type DirectMessageUnavailableReason = 'NOT_ENABLED' | 'UNAVAILABLE'

export type CheckInReason = 'missed offer' | 'idle'

export type AvailabilityAggregation = {
  daysOfWeek?: Day[]
  timesOfDay?: Hour[]
  table: number[][]
  min?: number
  max?: number
}

export type VolunteerToReviewPublic = {
  id: Uuid
  _id: Uuid
  firstName: string
  lastName: string
  firstname: string
  lastname: string
  email: string
  createdAt: ISODateString
  readyForReviewAt: ISODateString
}

export type AggregateAvailabitiesResponse = {
  msg: 'Users retreived from database'
  aggAvailabilities: AvailabilityAggregation
}

export type VolunteersToReviewResponse = {
  volunteers: VolunteerToReviewPublic[]
  isLastPage: boolean
}

export type LastHoursUpdatedResponse = {
  lastUpdated: string
}

export type VolunteerPresenceResponse = {
  presenceBySubject: VolunteerSubjectPresenceMap
}

export type PastStudentPublic = {
  studentId: Uuid
  firstName: string
  sessionId: Uuid
  subjectName: string
  subjectDisplayName: string
  createdAt: ISODateString
  timeTutored: number
  canDirectMessage: boolean
  directMessageUnavailableReason?: DirectMessageUnavailableReason
}

export type PastStudentsResponse = {
  pastStudents: PastStudentPublic[]
}

export type GetQueueStatusResponse = {
  isInQueue: boolean
  /** when the coach last joined the queue; null when they aren't in it */
  inQueueSince: ISODateString | null
  checkIn: CheckInPublic | null
}

export type CheckInPublic = {
  reason: CheckInReason
  expiresAt: ISODateString
}

export type CheckInToQueueResponse = {
  checkedIn: boolean
}

export type JoinQueueResultPublic = {
  joinedAt: ISODateString | null
}

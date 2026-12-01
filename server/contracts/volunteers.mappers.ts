import type {
  CheckInPublic,
  PastStudentPublic,
  VolunteerToReviewPublic,
  JoinQueueResultPublic,
} from '@upchieve/api-contracts/volunteers'
import type { VolunteerToReview } from '../models/Volunteer'
import type { VolunteerPastStudentWithDmStatus } from '../services/VolunteerService'
import type { CheckIn } from '../services/SessionOfferService/types'

export function toVolunteerToReviewPublic(
  volunteer: VolunteerToReview
): VolunteerToReviewPublic {
  return {
    id: volunteer.id,
    _id: volunteer.id,
    firstName: volunteer.firstName,
    lastName: volunteer.lastName,
    firstname: volunteer.firstName,
    lastname: volunteer.lastName,
    email: volunteer.email,
    createdAt: volunteer.createdAt.toISOString(),
    readyForReviewAt: volunteer.readyForReviewAt.toISOString(),
  }
}

export function toPastStudentPublic(
  student: VolunteerPastStudentWithDmStatus
): PastStudentPublic {
  return {
    studentId: student.studentId,
    firstName: student.firstName,
    sessionId: student.sessionId,
    subjectName: student.subjectName,
    subjectDisplayName: student.subjectDisplayName,
    createdAt: student.createdAt.toISOString(),
    timeTutored: student.timeTutored,
    canDirectMessage: student.canDirectMessage,
    directMessageUnavailableReason: student.directMessageUnavailableReason,
  }
}

export function toJoinQueuePublic(data: {
  joinedAt: Date | undefined
}): JoinQueueResultPublic {
  return {
    joinedAt: data.joinedAt?.toISOString() ?? null,
  }
}

export function toCheckInPublic(checkIn: CheckIn | null): CheckInPublic | null {
  if (!checkIn) return null
  return {
    reason: checkIn.reason,
    expiresAt: checkIn.expiresAt.toISOString(),
  }
}

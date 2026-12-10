import type { ISODateString, Uuid, VolunteerStatus } from './shared.js'
import type { TeacherClassForStudentPublic } from './teachers.js'

export type PastVolunteerSessionPublic = {
  sessionId: Uuid
  subjectName: string
  subjectDisplayName: string
  createdAt: ISODateString
  timeTutored: number
}

export type PastVolunteerProfileStatsPublic = {
  occupation?: string[]
  totalVolunteerHours?: number
  numStudentsHelped?: number
  numSessionsTutored?: number
}

export type PastVolunteerAvailabilityPublic = {
  windows: { start: ISODateString; end: ISODateString }[]
}

export type PastVolunteerPublic = {
  volunteerId: Uuid
  firstName: string
  numSessions: number
  lastSession: PastVolunteerSessionPublic
  isFavorite: boolean
  publicProfileStats: PastVolunteerProfileStatsPublic
  subjects: string[]
  isUnavailable: boolean
  availability?: PastVolunteerAvailabilityPublic
}

export type PastVolunteersResponse = {
  pastVolunteers: PastVolunteerPublic[]
}

export type StudentPartnerOrgInstancePublic = {
  name: string
  id: Uuid
  schoolId?: Uuid
  siteName?: string
}

export type StudentUserProfilePublic = {
  id: Uuid
  userId: Uuid
  email: string
  firstName: string
  lastName: string
  gradeLevel?: string
  schoolId?: Uuid
  createdAt: ISODateString
}

export type RemainingFavoriteAmountResponse = {
  remaining: number
}

export type IsFavoriteVolunteerResponse = {
  isFavorite: boolean
}

export type FavoriteLimitReachedResponse = {
  success: false
  message: string
}

export type ActivePartnerOrgsResponse = {
  activePartners: StudentPartnerOrgInstancePublic[]
}

export type ActiveStudentClassesResponse = {
  classes: TeacherClassForStudentPublic[]
}

export type VolunteerStatusesResponse = {
  statuses: Record<Uuid, VolunteerStatus>
}

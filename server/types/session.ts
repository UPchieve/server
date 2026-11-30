import { Uuid } from './shared'
import { VolunteerPublicProfileInfoShared } from '../models/Volunteer/types'

// TODO: Change name to SessionMessage, this should be a domain type, not a public type
export type MessageForFrontend = {
  user: Uuid
  contents: string
  createdAt: Date
}

export type CurrentSessionUser = {
  createdAt: Date
  _id: Uuid
  id: Uuid
  // TODO: remove `firstname` in favor of `firstName`. The frontend must be refactored first
  firstname: string
  firstName: string
  pastSessions: Uuid[] // @TODO: Remove me in favor of the below property once clients are no longer looking for this prop
  pastSessionsByRole: {
    asStudent: Uuid[]
    asVolunteer: Uuid[]
  }
  publicProfileStats?: VolunteerPublicProfileInfoShared
  gradeLevel?: string
}

// This type represents the user's in-progress tutoring session
export type CurrentSession = {
  _id: Uuid
  id: Uuid
  studentId: Uuid
  volunteerId?: Uuid
  subTopic: string
  subject: string
  subjectDisplayName: string
  type: string
  topic: string
  student: CurrentSessionUser
  volunteer?: CurrentSessionUser
  volunteerJoinedAt?: Date
  messages: MessageForFrontend[]
  endedAt?: Date
  endedBy?: Uuid
  // TODO: Use a typing instead of string
  toolType: string
  docEditorVersion?: number
  studentBannedFromLiveMedia?: boolean
  volunteerBannedFromLiveMedia?: boolean
  volunteerLanguages?: string[]
  shadowbanned?: boolean
  requestedVolunteerId?: Uuid
  openedToAllAt?: Date
  createdAt: Date
}

export type SessionDetail = {
  id: string
  firstName: string
  lastName: string
  name: string
  messageCount?: string
  volunteerId?: string
  createdAt: Date
  endedAt?: Date
}

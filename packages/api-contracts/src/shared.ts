/** A UUID serialized across an API boundary. */
export type Uuid = string

/** An ISO 8601 date-time serialized across an API boundary. */
export type ISODateString = string

export type GradeLevel =
  | '6th'
  | '7th'
  | '8th'
  | '9th'
  | '10th'
  | '11th'
  | '12th'
  | 'College'
  | 'Other'

export type UserRole =
  | 'volunteer'
  | 'student'
  | 'teacher'
  | 'admin'
  | 'ambassador'

export type PrimaryUserRole = Exclude<UserRole, 'admin' | 'ambassador'>

export type VolunteerStatus = 'online' | 'in-session' | 'offline'

export type UserBanType = 'complete' | 'shadow' | 'live_media'

export type UserBanReason =
  | 'non us signup'
  | 'used banned ip'
  | 'session reported'
  | 'banned service provider'
  | 'admin'
  | 'automated moderation'

export type ReferenceStatus =
  | 'unsent'
  | 'sent'
  | 'submitted'
  | 'rejected'
  | 'approved'

export type Day =
  | 'Sunday'
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'

export type Hour =
  | '12a'
  | '1a'
  | '2a'
  | '3a'
  | '4a'
  | '5a'
  | '6a'
  | '7a'
  | '8a'
  | '9a'
  | '10a'
  | '11a'
  | '12p'
  | '1p'
  | '2p'
  | '3p'
  | '4p'
  | '5p'
  | '6p'
  | '7p'
  | '8p'
  | '9p'
  | '10p'
  | '11p'

export type AvailabilityDay = { [hour in Hour]: boolean }

export type Availability = { [day in Day]: AvailabilityDay }

export type Json =
  | null
  | boolean
  | number
  | string
  | Json[]
  | { [key: string]: Json }

export type ErrorResponse = {
  err: string
}

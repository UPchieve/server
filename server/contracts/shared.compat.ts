// Compile-time proofs that the package's restated types match subway's.
import type {
  Availability,
  AvailabilityDay,
  Day,
  GradeLevel,
  Hour,
  Json,
  PrimaryUserRole,
  ReferenceStatus,
  UserBanReason,
  UserBanType,
  UserRole,
  VolunteerStatus,
} from '@upchieve/api-contracts/shared'
import type {
  DAYS,
  GRADES,
  HOURS,
  REFERENCE_STATUS,
  USER_BAN_REASONS,
  USER_BAN_TYPES,
} from '../constants'
import type {
  Availability as SubwayAvailability,
  AvailabilityDay as SubwayAvailabilityDay,
} from '../models/Availability/types'
import type {
  PrimaryUserRole as SubwayPrimaryUserRole,
  UserRole as SubwayUserRole,
  VolunteerStatus as SubwayVolunteerStatus,
} from '../types/users'
import type { Json as SubwayJson } from '../types/shared'
import type { Assert, Equal } from '../utils/type-utils'

export type GradeLevelMatchesGrades = Assert<Equal<GradeLevel, `${GRADES}`>>

export type UserRoleMatches = Assert<Equal<UserRole, SubwayUserRole>>
export type PrimaryUserRoleMatches = Assert<
  Equal<PrimaryUserRole, SubwayPrimaryUserRole>
>
export type VolunteerStatusMatches = Assert<
  Equal<VolunteerStatus, SubwayVolunteerStatus>
>
export type UserBanTypeMatches = Assert<Equal<UserBanType, USER_BAN_TYPES>>
export type UserBanReasonMatches = Assert<
  Equal<UserBanReason, USER_BAN_REASONS>
>
export type ReferenceStatusMatches = Assert<
  Equal<ReferenceStatus, REFERENCE_STATUS>
>
export type DayMatches = Assert<Equal<Day, DAYS>>
export type HourMatches = Assert<Equal<Hour, HOURS>>
export type AvailabilityDayMatches = Assert<
  Equal<AvailabilityDay, SubwayAvailabilityDay>
>
export type AvailabilityMatches = Assert<
  Equal<Availability, SubwayAvailability>
>
export type JsonMatches = Assert<Equal<Json, SubwayJson>>

// Compile-time proofs that the package's restated types match subway's.
import type { PastVolunteerAvailabilityPublic } from '@upchieve/api-contracts/students'
import type { PastCoachAvailability } from '../services/AvailabilityService'
import type { Assert, Equal } from '../utils/type-utils'

export type PastCoachAvailabilityMatches = Assert<
  Equal<PastVolunteerAvailabilityPublic, PastCoachAvailability>
>

// Compile-time proofs that the package's restated types match subway's.
import type {
  AvailabilityAggregation,
  CheckInReason,
  DirectMessageUnavailableReason,
  VolunteerSubjectPresenceMap,
} from '@upchieve/api-contracts/volunteers'
import type { AvailabilityAggregation as SubwayAvailabilityAggregation } from '../controllers/VolunteersCtrl'
import type { CheckInReason as SubwayCheckInReason } from '../services/SessionOfferService/types'
import type {
  DirectMessageUnavailableReason as SubwayDirectMessageUnavailableReason,
  VolunteerSubjectPresenceMap as SubwayVolunteerSubjectPresenceMap,
} from '../services/VolunteerService'
import type { Assert, Equal } from '../utils/type-utils'

export type DirectMessageUnavailableReasonMatches = Assert<
  Equal<DirectMessageUnavailableReason, SubwayDirectMessageUnavailableReason>
>
export type VolunteerSubjectPresenceMapMatches = Assert<
  Equal<VolunteerSubjectPresenceMap, SubwayVolunteerSubjectPresenceMap>
>
export type AvailabilityAggregationMatches = Assert<
  Equal<AvailabilityAggregation, SubwayAvailabilityAggregation>
>
export type CheckInReasonMatches = Assert<
  Equal<CheckInReason, SubwayCheckInReason>
>

// Compile-time proof that the package's restated volunteer info matches subway's enum.
import type { VolunteerPublicInfo } from '@upchieve/api-contracts/users'
import type { VolunteerPublicInfo as SubwayVolunteerPublicInfo } from '../models/Volunteer'
import type { Assert, Equal } from '../utils/type-utils'

export type VolunteerPublicInfoMatches = Assert<
  Equal<VolunteerPublicInfo, `${SubwayVolunteerPublicInfo}`>
>

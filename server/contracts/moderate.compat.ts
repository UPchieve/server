// Compile-time proofs that the package's restated types match subway's.
import type {
  ModerationCategory,
  ModerationInfractionReasons,
} from '@upchieve/api-contracts/moderate'
import type {
  ModerationCategory as SubwayModerationCategory,
  ModerationInfractionReasons as SubwayModerationInfractionReasons,
} from '../services/ModerationService/types'
import type { Assert, Equal } from '../utils/type-utils'

export type ModerationCategoryMatches = Assert<
  Equal<ModerationCategory, SubwayModerationCategory>
>
export type ModerationInfractionReasonsMatches = Assert<
  Equal<ModerationInfractionReasons, SubwayModerationInfractionReasons>
>

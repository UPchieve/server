// Compile-time proofs that the package's restated types match subway's.
import type { NTHSApplicationIneligibilityReason } from '@upchieve/api-contracts/nths-application'
import type { NTHSApplicationIneligibilityReason as SubwayNTHSApplicationIneligibilityReason } from '../models/NTHSApplication/types'
import type { Assert, Equal } from '../utils/type-utils'

export type NTHSApplicationIneligibilityReasonMatches = Assert<
  Equal<
    NTHSApplicationIneligibilityReason,
    `${SubwayNTHSApplicationIneligibilityReason}`
  >
>

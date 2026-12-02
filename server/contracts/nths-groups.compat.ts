// Compile-time proofs that the package's restated types match subway's.
import type { NTHSCandidateApplicationStatus } from '@upchieve/api-contracts/nths-groups'
import type { NTHSCandidateApplicationStatus as SubwayNTHSCandidateApplicationStatus } from '../models/NTHSGroups/types'
import type { Assert, Equal } from '../utils/type-utils'

export type NTHSCandidateApplicationStatusMatches = Assert<
  Equal<
    NTHSCandidateApplicationStatus,
    `${SubwayNTHSCandidateApplicationStatus}`
  >
>

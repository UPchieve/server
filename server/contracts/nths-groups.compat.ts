// Compile-time proofs that the package's restated types match subway's.
import type {
  NTHSAcceptanceOutcome,
  NTHSCandidateApplicationStatus,
  NTHSGroupRoleName,
  NTHSRenewalPrompt,
  NTHSSchoolAffiliationStatusName,
  NTHSTitle,
} from '@upchieve/api-contracts/nths-groups'
import type {
  NTHSCandidateApplicationStatus as SubwayNTHSCandidateApplicationStatus,
  NTHSGroupRoleName as SubwayNTHSGroupRoleName,
  NTHSSchoolAffiliationStatusName as SubwayNTHSSchoolAffiliationStatusName,
} from '../models/NTHSGroups/types'
import type { NTHSTitle as SubwayNTHSTitle } from '../constants/nths-titles'
import type {
  NTHSAcceptanceOutcome as SubwayNTHSAcceptanceOutcome,
  NTHSRenewalPrompt as SubwayNTHSRenewalPrompt,
} from '../services/NTHSRenewalService'
import type { Assert, Equal } from '../utils/type-utils'

export type NTHSCandidateApplicationStatusMatches = Assert<
  Equal<
    NTHSCandidateApplicationStatus,
    `${SubwayNTHSCandidateApplicationStatus}`
  >
>

export type NTHSGroupRoleNameMatches = Assert<
  Equal<NTHSGroupRoleName, SubwayNTHSGroupRoleName>
>

export type NTHSSchoolAffiliationStatusNameMatches = Assert<
  Equal<NTHSSchoolAffiliationStatusName, SubwayNTHSSchoolAffiliationStatusName>
>

export type NTHSTitleMatches = Assert<Equal<NTHSTitle, SubwayNTHSTitle>>

export type NTHSAcceptanceOutcomeMatches = Assert<
  Equal<NTHSAcceptanceOutcome, SubwayNTHSAcceptanceOutcome>
>

export type NTHSRenewalPromptMatches = Assert<
  Equal<NTHSRenewalPrompt, SubwayNTHSRenewalPrompt>
>

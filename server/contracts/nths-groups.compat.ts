// Compile-time proofs that the package's restated types match subway's.
import type {
  NTHSAcceptanceOutcome,
  NTHSCandidateApplicationStatus,
  NTHSGroupRoleName,
  NTHSHomeContent,
  NTHSRenewalPrompt,
  NTHSRenewalPublic,
  NTHSResources,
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
  NTHSHomeContent as SubwayNTHSHomeContent,
  NTHSResources as SubwayNTHSResources,
} from '../services/NTHSHomeContentService'
import type {
  NTHSAcceptanceOutcome as SubwayNTHSAcceptanceOutcome,
  NTHSRenewal as SubwayNTHSRenewal,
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

export type NTHSRenewalMatches = Assert<
  Equal<NTHSRenewalPublic, SubwayNTHSRenewal>
>

export type NTHSHomeContentMatches = Assert<
  Equal<NTHSHomeContent, SubwayNTHSHomeContent>
>

export type NTHSResourcesMatches = Assert<
  Equal<NTHSResources, SubwayNTHSResources>
>

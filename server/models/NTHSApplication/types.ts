import {
  NTHSCandidateApplicationStatus,
  NTHSChapterStatusName,
} from '../NTHSGroups/types'
import { USER_BAN_TYPES } from '../../constants/user'
import { Ulid, Uuid } from '../pgUtils'

export enum NTHSApplicationIneligibilityReason {
  notAVolunteer = 'notAVolunteer',
  banned = 'banned',
  alreadyInChapter = 'alreadyInChapter',
  alreadyApplied = 'alreadyApplied',
  schoolHasChapter = 'schoolHasChapter',
}

export type NTHSApplicationEligibilityFacts = {
  banType?: USER_BAN_TYPES
  isActiveChapterMember: boolean
  hasPreviousApplication: boolean
  currentGradeName?: string
}

export type NTHSApplicationResponses = Record<string, unknown>

// What an applicant tells us about a school missing from the dropdown. These are
// the inputs to the admin school search, so staff can narrow NCES down to the
// real row and fill in schoolId.
export type NTHSUnlistedSchool = {
  name: string
  city: string
  country?: string
  state?: string
  region?: string
  website?: string
}

export type NTHSCandidateApplication = {
  id: number
  userId: Ulid
  status: NTHSCandidateApplicationStatus
  schoolId?: Uuid
  unlistedSchool?: NTHSUnlistedSchool
  formVersion: number
  responses: NTHSApplicationResponses
  deniedNotes?: string
  decidedAt?: Date
  // Null while an approval is still being held back from the applicant.
  activatedAt?: Date
  createdAt: Date
}

export type NTHSCandidate = {
  userId: string
  email: string
  firstName: string
  activatedAt?: Date
}

export type NTHSApprovedCandidate = NTHSCandidate & { activatedAt: Date }

export type NTHSActiveCampaignPresident = NTHSCandidate & {
  applicationId: number
  approvedAt: Date
  orientationComplete: boolean
  campaignUserIds: Ulid[]
  chapterId?: Uuid
  chapterName?: string
  chapterKey?: string
  inviteCode?: string
  chapterStatus?: NTHSChapterStatusName
}

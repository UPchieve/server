import type { ISODateString, Uuid } from './shared.js'

export type NTHSCandidateApplicationStatus = 'applied' | 'approved' | 'denied'

export type NTHSGroupRoleName = 'admin' | 'member'

export type NTHSSchoolAffiliationStatusName =
  | 'PENDING_SCHOOL_AFFILIATION'
  | 'PENDING_UPCHIEVE_VERIFICATION'
  | 'AFFILIATED'
  | 'DENIED'
  | 'OPTED_OUT'
  | 'UNAFFILIATED'

export type NTHSTitle =
  | 'President'
  | 'Vice President'
  | 'Executive Board Member'
  | 'Member'

export type NTHSAcceptanceOutcome = 'accepted' | 'has_president'

export type NTHSRenewalPrompt =
  | 'none'
  | 'handoff-banner'
  | 'confirm-return'
  | 'confirm-reminder'
  | 'president-not-cleared'
  | 'member-not-cleared'
  | 'member-countdown'
  | 'step-up'

export type NTHSHomeLink = {
  title: string
  body: string
  link: string
  forMembers: boolean
}

export type NTHSHomeContent = { tips: string[]; links: NTHSHomeLink[] }

export type NTHSResourceCard = {
  title: string
  body: string
  link: string
  icon: string
}

export type NTHSResourceGroup = {
  title: string
  subtitle: string
  icon: string
  cards: NTHSResourceCard[]
}

export type NTHSResources = { groups: NTHSResourceGroup[] }

export type NTHSSchoolYearPublic = {
  label: string
  startsAt: ISODateString
  endsAt: ISODateString
}

export type NTHSChapterImpactTotalsPublic = {
  studentsHelped: number
  sessionsCompleted: number
  hoursTutored: number
}

// thisWeek, lastTwoWeeks and thisMonth run from the start the browser sent (or
// its UTC equivalent) to the moment of the request.
export type NTHSPeriodHoursPublic = {
  thisWeek: number
  lastTwoWeeks: number
  thisMonth: number
  thisSchoolYear: number
  allTime: number
}

export type NTHSPeriodSessionsPublic = NTHSPeriodHoursPublic

export type NTHSChapterImpactPublic = {
  groupId: Uuid
  schoolYear: NTHSSchoolYearPublic
  schoolYearToDate: NTHSChapterImpactTotalsPublic & { membersTutoring: number }
  allTime: NTHSChapterImpactTotalsPublic
  goals: {
    hoursTutored: number
    membersTutoring: number
  }
  official: boolean
}

export type NTHSChapterImpactResponse = {
  impact: NTHSChapterImpactPublic
}

export type NTHSChapterRosterMemberPublic = {
  userId: Uuid
  firstName: string
  lastInitial: string
  roleName: NTHSGroupRoleName
  title: NTHSTitle
  joinedAt: ISODateString
  trainingComplete: boolean
  safetyApproved: boolean
  accountClosed: boolean
  periodHours: NTHSPeriodHoursPublic
  periodSessions: NTHSPeriodSessionsPublic
  // Zero unless an admin's request names a range.
  rangeHours: number
  rangeSessions: number
  // The member's most recent counted session, with no school-year bound, so it
  // can predate the current school year.
  lastActiveAt?: ISODateString
  studentsHelpedThisYear: number
  // Display names of the active subjects the member can tutor, alphabetical.
  subjects: string[]
}

export type NTHSChapterRosterPublic = {
  groupId: Uuid
  schoolYear: NTHSSchoolYearPublic
  members: NTHSChapterRosterMemberPublic[]
}

export type NTHSChapterRosterResponse = {
  roster: NTHSChapterRosterPublic
}

export type NTHSGroupPublic = {
  id: Uuid
  name: string
  key: string
  inviteCode: string
  createdAt?: ISODateString
}

export type NTHSGroupJoinPublic = Omit<NTHSGroupPublic, 'inviteCode'> & {
  closedAt: ISODateString | null
}

export type NTHSUserInfoPublic = {
  title: NTHSTitle
  joinedAt: ISODateString
  roleName: NTHSGroupRoleName
}

export type NTHSGroupWithMemberInfoPublic = {
  groupInfo: NTHSGroupPublic
  memberInfo: NTHSUserInfoPublic
  // TODO: remove all of the below fields after the frontend is pointing to these nested fields
  memberTitle: NTHSTitle
  joinedAt: ISODateString
  groupId: Uuid
  groupName: string
  groupKey: string
  inviteCode: string
  roleName: NTHSGroupRoleName
  schoolAffiliationStatus: NTHSSchoolAffiliationStatusName | null
  hasSchoolOnRecord: boolean
}

export type NTHSRenewalPublic = {
  prompt: NTHSRenewalPrompt
  // Dates are YYYY-MM-DD, null when the chapter isn't renewing.
  closesOn: string | null
  successorConfirmationOn: string | null
}

export type NTHSGroupWithRenewalPublic = NTHSGroupWithMemberInfoPublic & {
  renewal: NTHSRenewalPublic
}

export type NTHSRenewalResponse = {
  renewal: NTHSRenewalPublic
}

export type NTHSRenewalAcceptResponse = NTHSRenewalResponse & {
  outcome: NTHSAcceptanceOutcome
  groupActions: NTHSGroupActionPublic[]
}

export type NTHSGroupMemberPublic = {
  nthsGroupId: Uuid
  userId: Uuid
  title: NTHSTitle
  joinedAt: ISODateString
  deactivatedAt?: ISODateString
  firstName: string
  lastInitial: string
}

export type NTHSGroupMemberWithRolePublic = NTHSGroupMemberPublic & {
  roleName: NTHSGroupRoleName
  accountClosed: boolean
}

export type NTHSGroupActionPublic = {
  id: number
  groupId: Uuid
  actionId: number
  actionName: string
  createdAt: ISODateString
}

export type NTHSActionPublic = {
  id: number
  name: string
}

export type AdvisorPublic = {
  id: Uuid
  nthsGroupId: Uuid
  schoolId?: Uuid
  firstName: string
  lastName: string
  email: string
  title: string
  phone?: string
  phoneExtension?: string
}

export type NTHSGroupsResponse = {
  groups: NTHSGroupWithRenewalPublic[]
  candidateApplicationStatus?: NTHSCandidateApplicationStatus
  approvalExpiresAt: ISODateString | null
}

export type NTHSGroupMembersResponse = {
  members: NTHSGroupMemberWithRolePublic[]
}

export type NTHSNewGroupResponse = {
  group: NTHSGroupWithMemberInfoPublic
}

export type NTHSGroupPublicResponse = {
  group: NTHSGroupPublic
}

export type NTHSCreateActionResponse = {
  groupId: Uuid
  action: NTHSGroupActionPublic
  schoolAffiliationStatus?: NTHSSchoolAffiliationStatusName
}

export type NTHSActionsAndGroupActionsResponse = {
  groupId: Uuid
  actions: NTHSActionPublic[]
  groupActions: NTHSGroupActionPublic[]
}

export type NTHSSchoolAffiliationResponse = {
  groupId: Uuid
  NTHSAdvisor: AdvisorPublic
  action: Omit<NTHSCreateActionResponse, 'groupId'>
}

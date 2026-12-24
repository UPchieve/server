import { Ulid, Uuid } from '../models/pgUtils'
import * as NTHSGroupsRepo from '../models/NTHSGroups'
import * as NTHSApplicationRepo from '../models/NTHSApplication'
import * as NTHSEligibilityRepo from '../models/NTHSEligibility'
import * as UserRepo from '../models/User'
import {
  sendNTHSChapterImpactPathOfficialStatusNotification,
  sendNTHSChapterSchoolAffiliationApprovedNotification,
} from './MailService'
import {
  NTHS_ACTIONS_TO_SCHOOL_AFFILIATION_STATUS_MAPPING,
  NTHSAction,
  NTHSActionName,
  NTHSActiveGroupMember,
  NTHSCandidateApplicationStatus,
  NTHSChapterStatus,
  NTHSChapterStatusName,
  NTHSGroup,
  NTHSGroupAction,
  NTHSGroupChapterStatusInfo,
  NTHSGroupMemberCount,
  NTHSGroupTutoringMemberCount,
  NTHSGroupMemberRole,
  NTHSGroupMemberWithRole,
  NTHSGroupRoleName,
  NTHSGroupWithMemberInfo,
  NTHSSchoolAffiliationStatusName,
  NTHSChapterGoals,
  NTHSChapterImpact,
  NTHSChapterPeriodStarts,
  NTHSChapterRange,
  NTHSChapterRoster,
} from '../models/NTHSGroups'
import {
  getClient,
  getRoClient,
  runInTransaction,
  TransactionClient,
} from '../db'
import generateAlphanumericOfLength from '../utils/generate-alphanumeric'
import { schoolYearFor } from '../utils/school-year'
import {
  AlreadyInNTHSGroupError,
  CannotRemoveSoleNTHSAdminError,
  InputError,
  LookupError,
  NTHSSchoolAlreadyClaimedError,
  NTHSChapterAffiliatedError,
  NTHSChapterSchoolFixedError,
  NotAHighSchoolerNTHSJoinError,
  NotAllowedError,
  NTHSChapterClosedError,
  NTHSFormerMemberJoinError,
  NTHSApprovalExpiredError,
  RepoCreateError,
} from '../models/Errors'
import { EVENTS, GRADES } from '../constants'
import logger from '../logger'
import {
  getVolunteerOccupations,
  getVolunteersReadyToCoachStatus,
  VolunteerOccupations,
} from '../models/Volunteer'
import * as VolunteerRepo from '../models/Volunteer'
import {
  isReadyToCoach,
  queueOnboardingReminderOneEmail,
} from './VolunteerService'
import {
  isNthsTitle,
  LEADERSHIP_TITLES,
  NTHS_TITLES,
  NTHSTitle,
} from '../constants/nths-titles'
import { hoursInMs, secondsInMs } from '../utils/time-utils'
import { timeLimit } from '../utils/time-limit'
import QueueService from './QueueService'
import { isHighSchoolGrade } from '../utils/grade-levels'
import { captureEvent } from './AnalyticsService'
import {
  NthsHighSchoolEligibilityError,
  NthsStudentConversionConfigurationError,
  NthsStudentConversionEligibilityError,
  NthsStudentInviteConversionRequiredError,
  NthsStudentMissingGradeError,
} from './NTHSEligibilityService'
import isValidEmail from '../utils/is-valid-email'
import { getNthsStudentConversionChapterId } from './FeatureFlagService'
import {
  getRoleContext,
  RoleContext,
  updateRoleContextCache,
} from './UserRolesService'

export const APPROVAL_LIFETIME_HOURS = 720
const SENDGRID_SYNC_DELAY_MS = 5000
const NTHS_QUEUE_RETRY = {
  attempts: 3,
  backoff: { type: 'exponential' as const, delay: secondsInMs(15) },
}

function approvalExpiry(activatedAt: Date): Date {
  return new Date(activatedAt.getTime() + hoursInMs(APPROVAL_LIFETIME_HOURS))
}

export async function getGroups(userId: Ulid) {
  // Chapter HQ refetches right after a chapter is created, and an empty list
  // from a lagging replica would send the founder back to the create page.
  return await NTHSGroupsRepo.getGroupsByUser(userId, getClient())
}

async function syncNthsUserToSendGrid(userId: Ulid, jobId?: string) {
  await QueueService.add(
    'SyncSendGridContact',
    {
      delay: SENDGRID_SYNC_DELAY_MS,
      ...NTHS_QUEUE_RETRY,
      ...(jobId ? { jobId } : {}),
    },
    { userId }
  )
}

export async function syncChangedMembers(userIds: Ulid[]) {
  for (const userId of new Set(userIds)) {
    await syncNthsUserToSendGrid(userId)
  }
}

function defaultChapterName(chapterNumber: number) {
  return `NTHS Chapter ${chapterNumber}`
}

function defaultChapterKey(chapterNumber: number) {
  return `nths-chapter-${chapterNumber}`
}

function isNameOrKeyClash(err: unknown) {
  return (
    err instanceof RepoCreateError &&
    (err.message.includes('unique_name') || err.message.includes('unique_key'))
  )
}

export async function foundGroup(
  userId: Ulid
): Promise<NTHSGroupWithMemberInfo> {
  let result: NTHSGroupWithMemberInfo
  try {
    result = await insertFoundedGroup(userId)
  } catch (err) {
    if (!isNameOrKeyClash(err)) {
      throw err
    }
    // A staff edit made outside the app can hold the number the sequence just
    // handed out; the retry draws the next one.
    result = await insertFoundedGroup(userId)
  }
  await syncNthsUserToSendGrid(userId)
  return result
}

async function insertFoundedGroup(
  userId: Ulid
): Promise<NTHSGroupWithMemberInfo> {
  return await runInTransaction(async (tc: TransactionClient) => {
    // The membership check below can't see a chapter another request from
    // this coach hasn't committed yet, so their foundings take turns.
    await tc.query('SELECT id FROM users WHERE id = $1 FOR UPDATE', [userId])
    const groups = await NTHSGroupsRepo.getGroupsByUser(userId, tc)

    // For now, let's enforce single group membership
    if (groups.length > 0) {
      throw new AlreadyInNTHSGroupError()
    }

    // The route only asks who you are, so without this any authenticated user
    // could found a chapter and make themselves its admin. Read inside the
    // transaction: the default read client is a replica, where lag would let a
    // just-revoked approval through.
    const application =
      await NTHSApplicationRepo.getActivatedCandidateApplication(userId, tc)
    if (!application)
      throw new NotAllowedError(
        'An approved NTHS application is needed to start a chapter'
      )
    if (new Date() >= approvalExpiry(application.activatedAt)) {
      throw new NTHSApprovalExpiredError({
        message: 'NTHS approval expired before the chapter was started',
      })
    }

    const inviteCode = generateAlphanumericOfLength(6)
    const chapterNumber = await NTHSGroupsRepo.nextDefaultChapterNumber(tc)
    const group = await NTHSGroupsRepo.createGroup(
      {
        inviteCode,
        name: defaultChapterName(chapterNumber),
        key: defaultChapterKey(chapterNumber),
      },
      tc
    )

    const creator = await NTHSGroupsRepo.joinGroupById(
      { groupId: group.id, userId, title: 'President' },
      tc
    )
    await NTHSGroupsRepo.upsertNthsGroupMemberRole(
      {
        userId: creator.userId,
        nthsGroupId: group.id,
        roleName: 'admin',
      },
      tc
    )

    // If the application has a valid school_id we can go ahead and "claim"
    // the school via an UNAFFILIATED status in nths_group_school_affiliation
    // table so we can enforce a 1-chapter-per-school policy.
    let schoolAffiliationStatus: NTHSSchoolAffiliationStatusName | null = null
    if (application.schoolId) {
      try {
        await NTHSGroupsRepo.insertSchoolAffiliation(
          {
            nthsGroupId: group.id,
            schoolId: application.schoolId,
            status: 'UNAFFILIATED',
          },
          tc
        )
        schoolAffiliationStatus = 'UNAFFILIATED'
      } catch (err) {
        if (err instanceof Error && err.message.includes('unique_school_id')) {
          throw new NTHSSchoolAlreadyClaimedError()
        }
        throw err
      }
    }

    const result = {
      groupInfo: {
        id: group.id,
        name: group.name,
        key: group.key,
        inviteCode: group.inviteCode,
      },
      memberInfo: {
        title: creator.title,
        joinedAt: creator.joinedAt,
        roleName: 'admin',
      },
      schoolAffiliationStatus,
      hasSchoolOnRecord: !!application.schoolId,
      // @TODO Remove the fields below once we update the client to reference groupInfo and memberInfo instead
      memberTitle: creator.title,
      joinedAt: creator.joinedAt,
      groupId: group.id,
      groupName: group.name,
      groupKey: group.key,
      inviteCode: group.inviteCode,
      roleName: 'admin',
    } as NTHSGroupWithMemberInfo

    return result
  })
}

const RESERVED_CHAPTER_NAME = /^nths\s+chapter\s+(\d+)$/i

export async function updateGroupName(groupId: Ulid, name: string) {
  return runInTransaction(async (tc) => {
    const current = await NTHSGroupsRepo.getGroupById(groupId, tc)
    const reserved = RESERVED_CHAPTER_NAME.exec(name.trim())
    if (reserved && current?.name !== name) {
      throw new InputError(
        `Sorry, that name is reserved. Try something like "NTHS Chapter - ${reserved[1].replace(/^0+(?=\d)/, '')}".`
      )
    }
    const group = await NTHSGroupsRepo.updateGroupName(groupId, name, tc)
    if (!current || current.name === name) return group
    const actions = await NTHSGroupsRepo.getNthsGroupActionsByGroupId(
      groupId,
      tc
    )
    if (!actions.some(({ actionName }) => actionName === 'NAMED YOUR TEAM')) {
      await NTHSGroupsRepo.insertNthsGroupAction(groupId, 'NAMED YOUR TEAM', tc)
    }
    return group
  })
}

export async function getNTHSGroupByInviteCode(
  inviteCode: Uuid,
  tc: TransactionClient = getRoClient()
) {
  return await NTHSGroupsRepo.getGroupByInviteCode(inviteCode, tc)
}

export async function getNTHSGroupByID(
  groupId: Ulid,
  tc: TransactionClient = getRoClient()
): Promise<NTHSGroup | undefined> {
  return await NTHSGroupsRepo.getGroupById(groupId, tc)
}

export async function getNTHSGroupAdminsContactInfo(
  groupId: Ulid,
  tc: TransactionClient = getRoClient()
): Promise<
  {
    userId: Ulid
    nthsGroupId: Ulid
    firstName: string
    email: string
    chapterName: string
  }[]
> {
  return await NTHSGroupsRepo.getGroupAdminsContactInfo(groupId, tc)
}

export async function joinGroupAsMemberByGroupId(
  userId: Ulid,
  groupId: Ulid,
  roleName: NTHSGroupRoleName = 'member',
  tc?: TransactionClient
) {
  const groups = await runInTransaction(async (client: TransactionClient) => {
    const closedAt = await NTHSGroupsRepo.getGroupClosedAtForShare(
      groupId,
      client
    )
    ensureChapterOpen({ closedAt })
    if (await NTHSGroupsRepo.hasNthsGroupMemberRow(userId, groupId, client)) {
      throw new NTHSFormerMemberJoinError()
    }

    const occupations = await getVolunteerOccupations(userId, client)
    if (
      occupations.length &&
      !occupations.includes(VolunteerOccupations.HIGH_SCHOOL_STUDENT)
    ) {
      throw new NotAHighSchoolerNTHSJoinError()
    }

    await NTHSGroupsRepo.joinGroupById(
      {
        userId,
        groupId,
        title: null,
      },
      client
    )
    await NTHSGroupsRepo.upsertNthsGroupMemberRole(
      {
        userId,
        nthsGroupId: groupId,
        roleName,
      },
      client
    )
    return await NTHSGroupsRepo.getGroupsByUser(userId, client)
  }, tc)
  await syncNthsUserToSendGrid(userId)
  return groups
}

export async function addAtLargeMember(userId: string): Promise<void> {
  const existingRoleContext = await getRoleContext(userId)
  const eligibility = await NTHSEligibilityRepo.getAtLargeEligibility(userId)

  if (
    !eligibility ||
    eligibility.deleted ||
    eligibility.deactivated ||
    eligibility.testUser ||
    !!eligibility.banType ||
    !eligibility.roles.includes('student') ||
    eligibility.roles.includes('volunteer') ||
    !eligibility.gradeLevel
  ) {
    throw new NthsStudentConversionEligibilityError({
      userId,
      eligibility,
    })
  }

  if (!isHighSchoolGrade(eligibility.gradeLevel as GRADES)) {
    throw new NthsHighSchoolEligibilityError({
      userId,
      gradeLevel: eligibility.gradeLevel,
    })
  }

  const chapterId = await getNthsStudentConversionChapterId(userId)
  if (!chapterId) throw new NthsStudentConversionConfigurationError()
  const chapter = await NTHSGroupsRepo.getGroupById(chapterId)
  if (!chapter) throw new NthsStudentConversionConfigurationError()
  ensureChapterOpen(chapter)
  if (await NTHSGroupsRepo.getActiveNthsGroupMember(userId, chapterId)) {
    throw new AlreadyInNTHSGroupError()
  }

  await runInTransaction(async (tc) => {
    await UserRepo.insertUserRoleByUserId(userId, 'volunteer', tc)
    await VolunteerRepo.createVolunteerProfile(
      userId,
      { timezone: null, partnerOrgId: null },
      tc
    )
    await VolunteerRepo.insertVolunteerOccupations(
      userId,
      [VolunteerOccupations.HIGH_SCHOOL_STUDENT],
      tc
    )
    await NTHSGroupsRepo.joinGroupById(
      {
        userId,
        groupId: chapterId,
        title: null,
      },
      tc
    )
    await NTHSGroupsRepo.upsertNthsGroupMemberRole(
      {
        userId,
        nthsGroupId: chapterId,
        roleName: 'member',
      },
      tc
    )
  })

  captureEvent(userId, EVENTS.ADDED_VOLUNTEER_ROLE, {
    source: 'nths',
  })
  await updateRoleContextCache(
    userId,
    new RoleContext(
      [...existingRoleContext.roles, 'volunteer'],
      existingRoleContext.activeRole,
      existingRoleContext.legacyRole
    )
  )
  await queueOnboardingReminderOneEmail(userId)
}

export async function ensureVolunteerForInvite(userId: Ulid): Promise<void> {
  const context = await getRoleContext(userId)
  if (context.hasRole('student')) {
    throw new NthsStudentInviteConversionRequiredError()
  }
  if (!context.hasRole('volunteer')) {
    throw new NotAllowedError('You must have a volunteer account to join NTHS.')
  }
}

export async function joinStudentByInvite(
  userId: Ulid,
  inviteCode: string,
  secondaryEmail?: string
): Promise<NTHSGroupWithMemberInfo[]> {
  const existingRoleContext = await getRoleContext(userId)
  const result = await runInTransaction(async (tc) => {
    await tc.query('SELECT id FROM users WHERE id = $1 FOR UPDATE', [userId])
    const eligibility = await NTHSEligibilityRepo.getAtLargeEligibility(
      userId,
      tc
    )
    if (
      !eligibility ||
      eligibility.deleted ||
      eligibility.deactivated ||
      eligibility.testUser ||
      eligibility.banType ||
      !eligibility.roles.includes('student')
    ) {
      throw new NthsStudentConversionEligibilityError({ userId })
    }
    const chapter = await getNTHSGroupByInviteCode(inviteCode, tc)
    if (!chapter) throw new InputError('Invalid team invite code.')
    ensureChapterOpen({
      closedAt: await NTHSGroupsRepo.getGroupClosedAtForShare(chapter.id, tc),
    })
    const existingGroups = await NTHSGroupsRepo.getGroupsByUser(userId, tc)
    if (existingGroups.some((group) => group.groupInfo.id === chapter.id)) {
      return { groups: existingGroups, converted: false }
    }
    if (!eligibility.gradeLevel) throw new NthsStudentMissingGradeError()
    if (!isHighSchoolGrade(eligibility.gradeLevel as GRADES)) {
      throw new NthsHighSchoolEligibilityError({
        userId,
        gradeLevel: eligibility.gradeLevel,
      })
    }
    const user = await UserRepo.getUserById(
      userId,
      { includeDeactivated: false },
      tc
    )
    const newEmail = secondaryEmail?.trim()
    if (!user?.proxyEmail && newEmail && !isValidEmail(newEmail)) {
      throw new InputError('Please enter a valid secondary email address.')
    }
    if (
      !user?.proxyEmail &&
      newEmail &&
      user?.email.toLowerCase() === newEmail.toLowerCase()
    ) {
      throw new InputError(
        'Please enter a secondary email that is different from your account email.'
      )
    }

    if (await NTHSGroupsRepo.hasNthsGroupMemberRow(userId, chapter.id, tc)) {
      throw new NTHSFormerMemberJoinError()
    }
    if (existingGroups.length) {
      throw new AlreadyInNTHSGroupError()
    }
    if (!user?.proxyEmail && newEmail)
      await UserRepo.updateUserProxyEmail(userId, newEmail, tc)
    const converted = !eligibility.roles.includes('volunteer')
    if (converted) {
      await UserRepo.insertUserRoleByUserId(userId, 'volunteer', tc)
      await VolunteerRepo.createVolunteerProfile(
        userId,
        { timezone: null, partnerOrgId: null },
        tc
      )
      await VolunteerRepo.insertVolunteerOccupations(
        userId,
        [VolunteerOccupations.HIGH_SCHOOL_STUDENT],
        tc
      )
      // A failed enqueue rolls back the conversion; the stable ID makes retries safe.
      await queueOnboardingReminderOneEmail(
        userId,
        `nths-student-invite-reminder-${userId}`
      )
    }
    await NTHSGroupsRepo.joinGroupById(
      { userId, groupId: chapter.id, title: null },
      tc
    )
    await NTHSGroupsRepo.upsertNthsGroupMemberRole(
      { userId, nthsGroupId: chapter.id, roleName: 'member' },
      tc
    )
    return {
      groups: await NTHSGroupsRepo.getGroupsByUser(userId, tc),
      converted,
    }
  })
  await updateRoleContextCache(
    userId,
    new RoleContext(
      existingRoleContext.hasRole('volunteer')
        ? existingRoleContext.roles
        : [...existingRoleContext.roles, 'volunteer'],
      existingRoleContext.activeRole,
      existingRoleContext.legacyRole
    )
  )
  if (result.converted) {
    captureEvent(userId, EVENTS.ADDED_VOLUNTEER_ROLE, { source: 'nths' })
  }
  // Stable IDs let retries enqueue any missed work without duplicating jobs.
  await syncNthsUserToSendGrid(userId, `nths-student-invite-sync-${userId}`)
  return result.groups
}

export function ensureChapterOpen(group: { closedAt?: Date | null }) {
  if (group.closedAt) {
    throw new NTHSChapterClosedError()
  }
}

// Signing up through a closed chapter's invite still creates the account; the
// coach just isn't added to the chapter.
export async function joinGroupAtSignup(
  userId: Ulid,
  inviteCode: Uuid,
  tc?: TransactionClient
) {
  const group = await getNTHSGroupByInviteCode(inviteCode, tc)
  if (!group) {
    throw new Error('Invalid team invite code')
  }
  try {
    await joinGroupAsMemberByGroupId(userId, group.id, 'member', tc)
  } catch (err) {
    if (!(err instanceof NTHSChapterClosedError)) {
      throw err
    }
  }
}

export type UpdateGroupMemberRequest = {
  role?: NTHSGroupRoleName
  title?: NTHSTitle | null
  isActive?: false
}

export function asGroupMemberUpdate(body: unknown): UpdateGroupMemberRequest {
  const { role, title, isActive } = (body ?? {}) as Record<string, unknown>
  if (role !== undefined && role !== 'admin' && role !== 'member') {
    throw new InputError('role must be admin or member')
  }
  if (title !== undefined && title !== null && !isNthsTitle(title)) {
    throw new InputError(
      `title must be one of ${NTHS_TITLES.join(', ')}, or null`
    )
  }
  if (isActive !== undefined && isActive !== false) {
    throw new InputError('isActive can only be false')
  }
  return { role, title, isActive }
}

export async function updateGroupMember(
  userId: Ulid,
  nthsGroupId: Ulid,
  update: UpdateGroupMemberRequest
) {
  const { members, targetMember } = await getMembersWithTarget(
    nthsGroupId,
    userId
  )
  ensureNotDeletedAdminTarget(targetMember, update)
  if (isSoleAdminAndOnlyMember(members, userId)) {
    if ((update.role && update.role !== 'admin') || update.isActive === false) {
      throw new CannotRemoveSoleNTHSAdminError()
    }
  }
  await applyGroupMemberUpdate(targetMember, nthsGroupId, update)
}

export async function updateGroupMemberAsStaff(
  userId: Ulid,
  nthsGroupId: Ulid,
  update: UpdateGroupMemberRequest
) {
  const { targetMember } = await getMembersWithTarget(nthsGroupId, userId)
  ensureNotDeletedAdminTarget(targetMember, update)
  await applyGroupMemberUpdate(targetMember, nthsGroupId, update)
}

function ensureNotDeletedAdminTarget(
  targetMember: NTHSGroupMemberWithRole,
  update: UpdateGroupMemberRequest
) {
  if (update.role === 'admin' && targetMember.deleted) {
    throw new InputError('Cannot make a deleted account an admin')
  }
}

async function applyGroupMemberUpdate(
  targetMember: NTHSGroupMemberWithRole,
  nthsGroupId: Ulid,
  update: UpdateGroupMemberRequest
) {
  // A removal must end membership exactly as a leave does, so it cannot also
  // promote, demote or retitle the member.
  if (
    update.isActive === false &&
    (update.role !== undefined || update.title !== undefined)
  ) {
    throw new InputError('A removal cannot also change role or title')
  }
  // A departed member can't be changed. Removing them again is a no-op, so a
  // stale roster's Remove click succeeds and keeps their departure time.
  if (
    targetMember.deactivatedAt &&
    (update.role !== undefined || update.title !== undefined)
  ) {
    throw new InputError(
      'This member has left the chapter and cannot be changed'
    )
  }
  const userId = targetMember.userId
  const title = titleToWrite(targetMember, update)
  const chapterStatus = await runInTransaction(async (tc) => {
    if (update.role) {
      await updateGroupMemberRole(userId, nthsGroupId, update.role, tc)
    }
    if (title !== undefined) {
      await NTHSGroupsRepo.updateNthsGroupMemberTitle(
        { userId, nthsGroupId, title },
        tc
      )
    }
    if (update.isActive === false) {
      // For now, only DEactivating is possible, not reactivating.
      return await endMembership(userId, nthsGroupId, tc)
    }
  })
  await syncNthsUserToSendGrid(userId)
  if (chapterStatus?.becameOfficial) {
    await notifyOfOfficialStatusInTime(nthsGroupId, chapterStatus)
  }
}

export async function getMemberForStaff(userId: Ulid, nthsGroupId: Ulid) {
  const { members, targetMember } = await getMembersWithTarget(
    nthsGroupId,
    userId
  )
  const details = await NTHSGroupsRepo.getNthsGroupMemberForStaff(
    userId,
    nthsGroupId
  )
  const otherAdmins = members.filter(
    (m) => m.roleName === 'admin' && !m.deactivatedAt && m.userId !== userId
  )
  return {
    member: {
      userId,
      firstName: details.firstName,
      lastName: details.lastName,
      email: details.email,
      title: targetMember.title,
      roleName: targetMember.roleName,
      joinedAt: targetMember.joinedAt,
      deactivatedAt: targetMember.deactivatedAt ?? null,
      deleted: targetMember.deleted,
      isLastAdmin: isSoleActiveAdmin(members, userId),
    },
    chapter: {
      id: nthsGroupId,
      name: details.chapterName,
      closedAt: details.chapterClosedAt,
    },
    otherAdmins: otherAdmins.map((m) => ({
      userId: m.userId,
      firstName: m.firstName,
      lastInitial: m.lastInitial,
      title: m.title,
      deleted: m.deleted,
    })),
  }
}

// Departed members remain valid targets; anyone with no membership row is
// rejected so a role can't be granted to an outsider.
async function getMembersWithTarget(nthsGroupId: Ulid, userId: Ulid) {
  const members = await NTHSGroupsRepo.getGroupMembers(nthsGroupId, getClient())
  const targetMember = members.find((member) => member.userId === userId)
  if (!targetMember) {
    throw new LookupError('User is not a member of this NTHS group')
  }
  return { members, targetMember }
}

function isSoleActiveAdmin(
  members: NTHSGroupMemberWithRole[],
  userId: Ulid
): boolean {
  const activeAdmins = members.filter(
    (member) =>
      member.roleName === 'admin' && !member.deactivatedAt && !member.deleted
  )
  return activeAdmins.length === 1 && activeAdmins[0].userId === userId
}

function isSoleAdminAndOnlyMember(
  members: NTHSGroupMemberWithRole[],
  userId: Ulid
): boolean {
  return (
    isSoleActiveAdmin(members, userId) &&
    !members.some(
      (member) =>
        member.userId !== userId && !member.deactivatedAt && !member.deleted
    )
  )
}

// An only member who isn't a high school student can still leave: Chapter
// HQ's high school notice gives them no other way out.
export async function leaveGroup(userId: Ulid, nthsGroupId: Ulid) {
  const { members } = await getMembersWithTarget(nthsGroupId, userId)
  if (isSoleAdminAndOnlyMember(members, userId)) {
    const occupations = await getVolunteerOccupations(userId, getClient())
    if (occupations.includes(VolunteerOccupations.HIGH_SCHOOL_STUDENT)) {
      throw new CannotRemoveSoleNTHSAdminError()
    }
  }
  const chapterStatus = await runInTransaction((tc) =>
    endMembership(userId, nthsGroupId, tc)
  )
  await syncNthsUserToSendGrid(userId)
  if (chapterStatus.becameOfficial) {
    await notifyOfOfficialStatusInTime(nthsGroupId, chapterStatus)
  }
}

// Official is earned for good at three members tutoring, so save it before
// this member stops counting toward them.
async function endMembership(
  userId: Ulid,
  nthsGroupId: Ulid,
  tc: TransactionClient
): Promise<ChapterStatusUpdate> {
  const chapterStatus = await updateChapterStatus(nthsGroupId, tc)
  await NTHSGroupsRepo.deactivateGroupMember(userId, nthsGroupId, tc)
  return chapterStatus
}

async function notifyOfOfficialStatusInTime(
  groupId: Ulid,
  { membersTutoring }: ChapterStatusUpdate
) {
  await timeLimit({
    promise: notifyOfOfficialStatus(groupId, membersTutoring),
    fallbackReturnValue: undefined,
    timeLimitReachedErrorMessage: `Slow to email NTHS chapter admins of official status for group ${groupId}`,
  })
}

function titleToWrite(
  member: NTHSGroupMemberWithRole,
  update: UpdateGroupMemberRequest
): NTHSTitle | null | undefined {
  if (update.title !== undefined) {
    if (member.deleted) {
      throw new InputError("A title can't be set on a deleted account")
    }
    if (
      update.title !== null &&
      LEADERSHIP_TITLES.includes(update.title) &&
      (update.role ?? member.roleName) !== 'admin'
    ) {
      throw new InputError(`${update.title} is a title only an admin can hold`)
    }
    return update.title
  }
  // A demotion sent without a title still clears a leadership title, since
  // only an admin can hold one.
  if (
    update.role === 'member' &&
    member.title !== null &&
    LEADERSHIP_TITLES.includes(member.title)
  )
    return null
}

async function updateGroupMemberRole(
  userId: Ulid,
  nthsGroupId: Ulid,
  role: NTHSGroupRoleName,
  tc?: TransactionClient
): Promise<NTHSGroupMemberRole> {
  return await NTHSGroupsRepo.upsertNthsGroupMemberRole(
    {
      userId,
      nthsGroupId,
      roleName: role,
    },
    tc
  )
}

// Reads the primary: a replica lag window would let a just-revoked admin, or
// a just-founded member, get the wrong side of this check.
export async function getActiveGroupMember(
  userId: Ulid,
  nthsGroupId: Ulid,
  tc: TransactionClient = getClient()
): Promise<NTHSActiveGroupMember | undefined> {
  return await NTHSGroupsRepo.getActiveNthsGroupMember(userId, nthsGroupId, tc)
}

export async function getActiveMemberCounts(
  groupIds: Ulid[],
  tc: TransactionClient = getRoClient()
): Promise<NTHSGroupMemberCount[]> {
  return await NTHSGroupsRepo.getActiveMemberCounts(groupIds, tc)
}

export async function getTutoringMemberCounts(
  groupIds: Ulid[],
  tc: TransactionClient = getRoClient()
): Promise<NTHSGroupTutoringMemberCount[]> {
  return await NTHSGroupsRepo.getTutoringMemberCounts(groupIds, tc)
}

type CreateActionResponse = {
  action: NTHSGroupAction
  schoolAffiliationStatus?: NTHSSchoolAffiliationStatusName
}
export async function createAction(
  nthsGroupId: Ulid,
  action: NTHSActionName,
  tc?: TransactionClient
): Promise<CreateActionResponse> {
  return await runInTransaction(async (tc) => {
    const status = NTHS_ACTIONS_TO_SCHOOL_AFFILIATION_STATUS_MAPPING[action]
    if (status) {
      const closedAt = await NTHSGroupsRepo.getGroupClosedAtForShare(
        nthsGroupId,
        tc
      )
      ensureChapterOpen({ closedAt })
      const { isAffiliated } = await NTHSGroupsRepo.lockSchoolAffiliation(
        nthsGroupId,
        tc
      )
      if (isAffiliated) {
        throw new NTHSChapterAffiliatedError()
      }
    }
    const createdAction = await NTHSGroupsRepo.insertNthsGroupAction(
      nthsGroupId,
      action,
      tc
    )
    let retVal = { action: createdAction }
    if (status) {
      const updatedStatus = await NTHSGroupsRepo.updateSchoolAffiliationStatus(
        status,
        nthsGroupId,
        tc
      )
      retVal = {
        ...retVal,
        schoolAffiliationStatus: updatedStatus,
      } as CreateActionResponse
    }

    return retVal
  }, tc)
}

export async function deleteAction(
  nthsGroupId: Ulid,
  action: NTHSActionName,
  tc: TransactionClient = getClient()
): Promise<void> {
  return await NTHSGroupsRepo.deleteNthsGroupAction(nthsGroupId, action, tc)
}

export async function getActionsForGroup(
  nthsGroupId: Ulid
): Promise<NTHSGroupAction[]> {
  return await NTHSGroupsRepo.getNthsGroupActionsByGroupId(nthsGroupId)
}

export async function getActions(): Promise<NTHSAction[]> {
  return await NTHSGroupsRepo.getNthsActions()
}

export async function addNTHSAdvisor(
  args: {
    nthsGroupId: Ulid
    schoolId?: string
    firstName: string
    lastName: string
    email: string
    phone?: string
    phoneExtension?: string
    title: string
  },
  tc: TransactionClient = getClient()
) {
  return await NTHSGroupsRepo.addNTHSAdvisor(args, tc)
}

export async function addSchoolToSchoolAffiliation(
  args: {
    nthsGroupId: Ulid
    schoolId?: string
  },
  tc: TransactionClient = getClient()
) {
  return await NTHSGroupsRepo.addSchoolToSchoolAffiliation(args, tc)
}

export async function submitSchoolAffiliation({
  nthsGroupId,
  schoolId,
  firstName,
  lastName,
  email,
  phone,
  phoneExtension,
  title,
}: {
  nthsGroupId: Ulid
  schoolId?: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  phoneExtension?: string
  title: string
}) {
  return runInTransaction(async (tc) => {
    try {
      // Goes first because it is what creates the affiliation row: the action
      // maps to PENDING_UPCHIEVE_VERIFICATION, which upserts. The update below
      // only ever touches an existing row.
      const created = await createAction(
        nthsGroupId,
        'SUBMITTED ADVISOR CONTACT INFO',
        tc
      )

      // The update COALESCEs, so a missing schoolId leaves the affiliation
      // untouched and still reports the school already on record. The advisor
      // inherits that rather than being written with no school at all.
      const affiliation = await addSchoolToSchoolAffiliation(
        {
          nthsGroupId,
          schoolId,
        },
        tc
      )
      // A school may already be claimed for this chapter, in which case we
      // don't want to let them use this process to "move" the chapter to
      // another school.
      if (affiliation?.mismatched) throw new NTHSChapterSchoolFixedError()

      const NTHSAdvisor = await addNTHSAdvisor(
        {
          nthsGroupId,
          schoolId: affiliation?.schoolId,
          firstName,
          lastName,
          email,
          phone,
          phoneExtension,
          title,
        },
        tc
      )

      return { groupId: nthsGroupId, NTHSAdvisor, action: created }
    } catch (err) {
      if (err instanceof Error && err.message.includes('unique_school_id')) {
        throw new NTHSSchoolAlreadyClaimedError()
      }

      throw err
    }
  })
}

type ChapterStatusUpdate = { becameOfficial: boolean; membersTutoring: number }

export async function updateChapterStatus(
  groupId: Ulid,
  tc?: TransactionClient
): Promise<ChapterStatusUpdate> {
  return await runInTransaction(async (tc) => {
    await NTHSGroupsRepo.lockGroupForMemberChange(groupId, tc)
    const schoolYear = schoolYearFor(new Date())
    const { hasOfficialStatus, schoolYearToDate } =
      await NTHSGroupsRepo.getNthsChapterImpact(
        groupId,
        schoolYear.startsAt,
        schoolYear.endsAt,
        tc
      )
    const { membersTutoring } = schoolYearToDate
    if (hasOfficialStatus) return { becameOfficial: false, membersTutoring }

    const status =
      membersTutoring >= CHAPTER_GOALS.membersTutoring ? 'OFFICIAL' : 'PENDING'
    const previous = await NTHSGroupsRepo.getChapterStatus(groupId, tc)
    if (previous?.statusName !== status) {
      await insertNthsChapterStatus(groupId, status, tc)
      logger.info('NTHS chapter status updated', {
        groupId,
        status,
        membersTutoring,
      })
    }
    return { becameOfficial: status === 'OFFICIAL', membersTutoring }
  }, tc)
}

export async function notifyOfOfficialStatus(
  groupId: Ulid,
  membersTutoring: number
) {
  const admins = await getNTHSGroupAdminsContactInfo(groupId, getClient())
  if (!admins.length) {
    logger.warn(
      'NTHS chapter has no current admins to notify of official status',
      {
        groupId,
      }
    )
    return
  }
  await sendNTHSChapterImpactPathOfficialStatusNotification(
    admins,
    admins[0].chapterName,
    membersTutoring
  )
  logger.info('Sent official status email to NTHS chapter admins', {
    groupId,
    countUsersNotified: admins.length,
  })
}

export async function insertNthsChapterStatus(
  groupId: Ulid,
  status: NTHSChapterStatusName,
  tc?: TransactionClient
): Promise<NTHSChapterStatus> {
  return NTHSGroupsRepo.insertChapterStatus(groupId, status, tc)
}

export async function getAllNTHSGroupsChapterStatus(): Promise<
  NTHSGroupChapterStatusInfo[]
> {
  return NTHSGroupsRepo.getAllNTHSGroupsChapterStatus()
}

export async function getApprovalExpiresAt(
  userId: Ulid
): Promise<Date | undefined> {
  const application =
    await NTHSApplicationRepo.getActivatedCandidateApplication(userId)
  return application ? approvalExpiry(application.activatedAt) : undefined
}

export async function getLatestCandidateApplicationStatus(
  userId: Ulid
): Promise<NTHSCandidateApplicationStatus | undefined> {
  return NTHSApplicationRepo.getLatestCandidateApplicationStatus(userId)
}

export type CloseChapterStatus =
  | 'closed'
  | 'alreadyClosed'
  | 'notFound'
  | 'failed'

export async function closeChapter(
  groupId: Uuid
): Promise<Exclude<CloseChapterStatus, 'failed'>> {
  return await runInTransaction(async (client: TransactionClient) => {
    // null stamps closed_at with the database clock, which the email retry compares with notifications.sent_at.
    const closed = await closeGroupAndRelease(groupId, null, client)
    if (!closed) {
      const group = await NTHSGroupsRepo.getGroupById(groupId, client)
      return group ? 'alreadyClosed' : 'notFound'
    }
    return 'closed'
  })
}

export async function closeGroupAndRelease(
  groupId: Uuid,
  closedAt: Date | null,
  tc: TransactionClient
): Promise<boolean> {
  const closed = await NTHSGroupsRepo.closeGroup(groupId, closedAt, tc)
  if (!closed) return false
  await NTHSGroupsRepo.endAllGroupMemberships(groupId, tc)
  await NTHSGroupsRepo.releaseGroupSchoolAffiliation(groupId, tc)
  return true
}

export async function closeChapters(
  groupIds: Uuid[]
): Promise<{ chapterId: Uuid; status: CloseChapterStatus }[]> {
  const results: { chapterId: Uuid; status: CloseChapterStatus }[] = []
  for (const chapterId of groupIds) {
    let status: CloseChapterStatus
    try {
      status = await closeChapter(chapterId)
    } catch (err) {
      logger.error('Failed to close NTHS chapter', {
        groupId: chapterId,
        err,
      })
      status = 'failed'
    }
    results.push({ chapterId, status })
    if (status === 'closed') {
      // Not awaited: a stalled Redis leaves queue adds pending, which would hang the staff request.
      queueStaffClosedEmail(chapterId)
    }
  }
  return results
}

function queueStaffClosedEmail(groupId: Uuid) {
  void timeLimit({
    promise: QueueService.add(
      'NTHSStaffChapterClosed',
      { delay: 0, ...NTHS_QUEUE_RETRY },
      { nthsGroupId: groupId }
    ).catch((err: unknown) => {
      logger.error('Failed to queue NTHS staff close email', { groupId, err })
    }),
    fallbackReturnValue: undefined,
    timeLimitReachedErrorMessage: `Slow to queue NTHS staff close email for group ${groupId}, check the queue before resending`,
  })
}

export async function getChapterCloseReport(groupIds: Uuid[]) {
  return await NTHSGroupsRepo.getChapterCloseReport(groupIds)
}

export type ApproveChapterStatus =
  | 'approved'
  | 'alreadyApproved'
  | 'missingAdvisor'
  | 'closed'
  | 'notFound'
  | 'failed'

export async function approveSchoolAffiliations(
  groupIds: Uuid[]
): Promise<{ chapterId: Uuid; status: ApproveChapterStatus }[]> {
  const results: { chapterId: Uuid; status: ApproveChapterStatus }[] = []
  for (const chapterId of groupIds) {
    let status: ApproveChapterStatus
    try {
      status = await approveSchoolAffiliation(chapterId)
    } catch (err) {
      logger.error('Failed to approve NTHS chapter school affiliation', {
        groupId: chapterId,
        err,
      })
      status = 'failed'
    }
    results.push({ chapterId, status })
  }
  return results
}

async function approveSchoolAffiliation(
  groupId: Uuid
): Promise<Exclude<ApproveChapterStatus, 'failed'>> {
  return await runInTransaction(async (tc) => {
    const closedAt = await NTHSGroupsRepo.getGroupClosedAtForShare(groupId, tc)
    if (closedAt) return 'closed'
    const { isAffiliated } = await NTHSGroupsRepo.lockSchoolAffiliation(
      groupId,
      tc
    )
    if (isAffiliated) return 'alreadyApproved'
    const chapterAdvisors = await NTHSGroupsRepo.getAdvisorContactInfo(
      groupId,
      tc
    )
    if (!chapterAdvisors?.length) {
      const group = await NTHSGroupsRepo.getGroupById(groupId, tc)
      return group ? 'missingAdvisor' : 'notFound'
    }

    await NTHSGroupsRepo.updateSchoolAffiliationStatus(
      'AFFILIATED',
      groupId,
      tc
    )
    const chapterAdmins = await getNTHSGroupAdminsContactInfo(groupId, tc)
    if (!chapterAdmins.length) {
      logger.warn(
        'NTHS chapter has no current admins; sending the school affiliation notice to advisors only',
        { groupId }
      )
    }
    const recipients = [...chapterAdmins, ...chapterAdvisors]
    await sendNTHSChapterSchoolAffiliationApprovedNotification(
      recipients,
      recipients[0].chapterName
    )
    return 'approved'
  })
}

export const CHAPTER_GOALS: NTHSChapterGoals = {
  hoursTutored: 40,
  membersTutoring: 3,
}

// The browser sends period starts in its local time. These UTC
// starts are for a client that sends none.
function utcPeriodStartsFor(instant: Date): NTHSChapterPeriodStarts {
  const year = instant.getUTCFullYear()
  const month = instant.getUTCMonth()
  const daysSinceMonday = (instant.getUTCDay() + 6) % 7
  const date = instant.getUTCDate()
  return {
    weekStartsAt: new Date(Date.UTC(year, month, date - daysSinceMonday)),
    lastTwoWeeksStartsAt: new Date(
      Date.UTC(year, month, date - daysSinceMonday - 7)
    ),
    monthStartsAt: new Date(Date.UTC(year, month, 1)),
  }
}

type ClearanceGaps = { needsOccupation: boolean; needsOnboarding: boolean }

export function hasNoGaps({ needsOccupation, needsOnboarding }: ClearanceGaps) {
  return !needsOccupation && !needsOnboarding
}

function clearanceGaps(
  isAdmin: boolean,
  occupations: VolunteerOccupations[],
  readyToCoachStatus: Parameters<typeof isReadyToCoach>[0] | undefined
): ClearanceGaps {
  return {
    needsOccupation: !occupations.includes(
      VolunteerOccupations.HIGH_SCHOOL_STUDENT
    ),
    // Skips isReadyToCoach's ban check: bans govern sessions.
    needsOnboarding:
      !isAdmin &&
      !(readyToCoachStatus?.isOnboarded && readyToCoachStatus.isApproved),
  }
}

function isClearedForRole(
  isAdmin: boolean,
  occupations: VolunteerOccupations[],
  readyToCoachStatus: Parameters<typeof isReadyToCoach>[0] | undefined
): boolean {
  return hasNoGaps(clearanceGaps(isAdmin, occupations, readyToCoachStatus))
}

export async function getChapterClearanceGaps(
  userId: Ulid,
  isAdmin: boolean,
  tc: TransactionClient = getClient()
): Promise<ClearanceGaps> {
  const readyToCoach = isAdmin
    ? []
    : await getVolunteersReadyToCoachStatus([userId], tc)
  const occupations = await getVolunteerOccupations(userId, tc)
  return clearanceGaps(isAdmin, occupations, readyToCoach[0])
}

// Mirrors the chapter page's member-info gate (high-line src/store/modules/
// volunteer.js isOnboardedAndApproved getter + NTHSGroupsView.vue
// hidePageContentReason), so a member the page shows content to never gets a
// 403 here.
export async function isClearedToViewChapterMemberInfo(
  userId: Ulid,
  isAdmin: boolean,
  tc: TransactionClient = getClient()
): Promise<boolean> {
  return hasNoGaps(await getChapterClearanceGaps(userId, isAdmin, tc))
}

export async function getChapterMemberClearance(userId: Ulid): Promise<{
  isClearedAsAdmin: boolean
  isClearedAsMember: boolean
}> {
  const [[readyToCoachStatus], occupations] = await Promise.all([
    getVolunteersReadyToCoachStatus([userId]),
    getVolunteerOccupations(userId),
  ])
  return {
    isClearedAsAdmin: isClearedForRole(true, occupations, readyToCoachStatus),
    isClearedAsMember: isClearedForRole(false, occupations, readyToCoachStatus),
  }
}

export async function getChapterImpact(
  groupId: Ulid,
  at: Date,
  tc: TransactionClient = getRoClient()
): Promise<NTHSChapterImpact> {
  const schoolYear = schoolYearFor(at)
  const totals = await NTHSGroupsRepo.getNthsChapterImpact(
    groupId,
    schoolYear.startsAt,
    schoolYear.endsAt,
    tc
  )
  return {
    groupId,
    schoolYear,
    schoolYearToDate: totals.schoolYearToDate,
    allTime: totals.allTime,
    goals: CHAPTER_GOALS,
    official:
      totals.hasOfficialStatus ||
      totals.schoolYearToDate.membersTutoring >= CHAPTER_GOALS.membersTutoring,
  }
}

type GetChapterRosterOptions = {
  includeClosedAccounts?: boolean
  range?: NTHSChapterRange
}

export async function getChapterRoster(
  groupId: Ulid,
  at: Date,
  periodStarts: Partial<NTHSChapterPeriodStarts> = {},
  options: GetChapterRosterOptions = {},
  tc: TransactionClient = getRoClient()
): Promise<NTHSChapterRoster> {
  const { includeClosedAccounts = false } = options
  const schoolYear = schoolYearFor(at)
  const utcStarts = utcPeriodStartsFor(at)
  const starts: NTHSChapterPeriodStarts = {
    weekStartsAt: periodStarts.weekStartsAt ?? utcStarts.weekStartsAt,
    lastTwoWeeksStartsAt:
      periodStarts.lastTwoWeeksStartsAt ?? utcStarts.lastTwoWeeksStartsAt,
    monthStartsAt: periodStarts.monthStartsAt ?? utcStarts.monthStartsAt,
  }
  const rows = await NTHSGroupsRepo.getNthsChapterRoster(
    groupId,
    schoolYear.startsAt,
    schoolYear.endsAt,
    starts,
    at,
    options.range,
    tc
  )
  return {
    groupId,
    schoolYear,
    members: includeClosedAccounts
      ? rows
      : rows.filter((row) => !row.accountClosed),
  }
}

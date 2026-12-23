import { getClient, getRoClient, TransactionClient } from '../../db'
import {
  RepoCreateError,
  RepoDeleteError,
  RepoReadError,
  RepoUpsertError,
  RepoUpdateError,
} from '../Errors'
import { makeSomeRequired, Ulid, Uuid } from '../pgUtils'
import * as pgQueries from './pg.queries'
import type {
  NTHSAction,
  NTHSActionName,
  NTHSActiveGroupMember,
  NTHSGroup,
  NTHSGroupAction,
  NTHSGroupMemberRole,
  NTHSGroupMemberWithRole,
  NTHSGroupRoleName,
  NTHSSchoolAffiliationStatusName,
  NTHSGroupWithMemberInfo,
  NTHSChapterStatus,
  NTHSChapterStatusName,
  NTHSGroupChapterStatusInfo,
  NTHSCandidateApplicationStatus,
  NTHSChapterImpact,
  NTHSChapterPeriodStarts,
  NTHSChapterRange,
  NTHSChapterRosterMember,
  NTHSGroupMemberCount,
  NTHSGroupTutoringMemberCount,
} from './types'
import type { NTHSTitle } from '../../constants/nths-titles'
import { camelCaseKeys } from '../../tests/db-utils'
import logger from '../../logger'
import config from '../../config'

function toNthsTitle(title?: string | null): NTHSTitle | null {
  return (title ?? null) as NTHSTitle | null
}

export async function getGroupsByUser(
  userId: Ulid,
  tc: TransactionClient = getRoClient()
): Promise<NTHSGroupWithMemberInfo[]> {
  try {
    const results = await pgQueries.getGroupsByUser.run(
      {
        userId,
      },
      tc
    )
    return results.map((row) => {
      const camelCased = makeSomeRequired(row, [
        'groupCreatedAt',
        'groupId',
        'groupKey',
        'groupName',
        'hasSchoolOnRecord',
        'inviteCode',
        'joinedAt',
        'roleName',
      ])
      const memberTitle = toNthsTitle(camelCased.memberTitle)
      return {
        ...camelCased,
        memberTitle,
        roleName: camelCased.roleName as NTHSGroupRoleName,
        schoolAffiliationStatus:
          (camelCased.schoolAffiliationStatus as NTHSSchoolAffiliationStatusName) ??
          null,
        hasSchoolOnRecord: !!camelCased.hasSchoolOnRecord,
        /// TODO: Simplify the return to just the below properties once the type of NTHSGroupWithUser is cleaned up
        groupInfo: {
          id: camelCased.groupId,
          name: camelCased.groupName,
          key: camelCased.groupKey,
          inviteCode: camelCased.inviteCode,
          createdAt: camelCased.groupCreatedAt,
        },
        memberInfo: {
          joinedAt: camelCased.joinedAt,
          title: memberTitle,
          roleName: camelCased.roleName as NTHSGroupRoleName,
        },
      }
    })
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getNTHSWelcomeEmailContext(
  userId: Ulid,
  tc: TransactionClient = getClient()
): Promise<
  { chapterName: string; presidentFirstName: string | null } | undefined
> {
  try {
    const [result] = await pgQueries.getNthsWelcomeEmailContext.run(
      { userId },
      tc
    )
    return result
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getInviteCodeForGroup(groupId: Ulid) {
  try {
    const results = await pgQueries.getInviteCodeForGroup.run(
      { id: groupId },
      getRoClient()
    )
    return results.map((row) => makeSomeRequired(row, ['inviteCode']))[0]
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getGroupByInviteCode(
  inviteCode: string,
  tc: TransactionClient = getRoClient()
): Promise<NTHSGroup | undefined> {
  try {
    const results = await pgQueries.getGroupByInviteCode.run(
      {
        inviteCode,
      },
      tc
    )
    return results.map((row) =>
      makeSomeRequired(row, ['id', 'name', 'key', 'createdAt', 'inviteCode'])
    )[0]
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getGroupById(
  groupId: Ulid,
  tc: TransactionClient = getRoClient()
): Promise<NTHSGroup | undefined> {
  try {
    const results = await pgQueries.getGroupById.run({ groupId }, tc)
    if (results.length) {
      return makeSomeRequired(results[0], [
        'id',
        'name',
        'key',
        'createdAt',
        'inviteCode',
      ])
    }
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getGroupClosedAtForShare(
  groupId: Ulid,
  tc: TransactionClient
): Promise<Date | undefined> {
  try {
    const results = await pgQueries.getGroupClosedAtForShare.run(
      { groupId },
      tc
    )
    return results[0] ? makeSomeRequired(results[0], []).closedAt : undefined
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function hasNthsGroupMemberRow(
  userId: Ulid,
  groupId: Ulid,
  tc: TransactionClient
): Promise<boolean> {
  try {
    const [row] = await pgQueries.hasNthsGroupMemberRow.run(
      { groupId, userId },
      tc
    )
    return row.exists
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function lockGroupForMemberChange(
  groupId: Ulid,
  tc: TransactionClient
): Promise<void> {
  try {
    await pgQueries.lockGroupForMemberChange.run({ groupId }, tc)
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getGroupAdminsContactInfo(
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
  try {
    const results = await pgQueries.getNthsGroupAdminsContactInfo.run(
      {
        groupId,
      },
      tc
    )
    return results.map((row) =>
      makeSomeRequired(row, [
        'userId',
        'nthsGroupId',
        'firstName',
        'email',
        'chapterName',
      ])
    )
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getAdvisorContactInfo(
  groupId: Ulid,
  tc: TransactionClient = getRoClient()
): Promise<
  | {
      firstName: string
      email: string
      nthsGroupId: Ulid
      chapterName: string
    }[]
  | undefined
> {
  try {
    const results = await pgQueries.getAdvisorContactInfo.run({ groupId }, tc)
    if (results.length) {
      return results.map((row) =>
        makeSomeRequired(row, [
          'firstName',
          'lastName',
          'email',
          'nthsGroupId',
          'chapterName',
        ])
      )
    }
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function joinGroupById(
  {
    userId,
    groupId,
    title,
  }: {
    userId: Ulid
    groupId: Ulid
    title: NTHSTitle | null
  },

  tc: TransactionClient = getClient()
) {
  try {
    const results = await pgQueries.joinGroupById.run(
      {
        userId,
        groupId,
        title,
      },
      tc
    )

    const row = makeSomeRequired(results[0], [
      'nthsGroupId',
      'userId',
      'joinedAt',
      'updatedAt',
    ])
    return { ...row, title: toNthsTitle(row.title) }
  } catch (err) {
    throw new RepoCreateError(err)
  }
}

export async function updateNthsGroupMemberTitle(
  args: {
    userId: Ulid
    nthsGroupId: Ulid
    title: NTHSTitle | null
  },
  tc: TransactionClient = getClient()
) {
  try {
    await pgQueries.updateNthsGroupMemberTitle.run(args, tc)
  } catch (err) {
    throw new RepoUpdateError(err)
  }
}

export async function upsertNthsGroupMemberRole(
  args: {
    userId: Ulid
    nthsGroupId: Ulid
    roleName: NTHSGroupRoleName
  },
  tc: TransactionClient = getClient()
): Promise<NTHSGroupMemberRole> {
  try {
    const results = await pgQueries.upsertNthsGroupMemberRole.run(
      {
        ...args,
      },
      tc
    )
    if (!results.length) {
      throw new Error(
        `Failed to insert or update user ${args.userId}'s role in group ${args.nthsGroupId} to ${args.roleName}`
      )
    }
    return makeSomeRequired(results[0], [
      'userId',
      'nthsGroupId',
      'roleId',
      'roleName',
      'updatedAt',
    ])
  } catch (err) {
    throw new RepoUpsertError(err)
  }
}

export async function getActiveNthsGroupMember(
  userId: Ulid,
  nthsGroupId: Ulid,
  tc: TransactionClient = getRoClient()
): Promise<NTHSActiveGroupMember | undefined> {
  try {
    const results = await pgQueries.getActiveGroupMember.run(
      {
        userId,
        nthsGroupId,
      },
      tc
    )
    if (results.length) {
      const member = makeSomeRequired(results[0], [
        'nthsGroupId',
        'userId',
        'joinedAt',
        'updatedAt',
      ])
      return {
        ...member,
        title: toNthsTitle(member.title),
        roleName: camelCaseKeys(results[0]).roleName as NTHSGroupRoleName,
      }
    }
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function nextDefaultChapterNumber(
  tc: TransactionClient
): Promise<number> {
  try {
    const results = await pgQueries.nextDefaultChapterNumber.run(undefined, tc)
    return results[0].number
  } catch (err) {
    throw new RepoUpdateError(err)
  }
}

export async function getGroupMembers(
  groupId: Ulid,
  tc: TransactionClient = getRoClient()
): Promise<NTHSGroupMemberWithRole[]> {
  try {
    const results = await pgQueries.getGroupMembers.run({ groupId }, tc)
    return results.map((row) => {
      const camelCased = makeSomeRequired(row, [
        'nthsGroupId',
        'userId',
        'joinedAt',
        'updatedAt',
        'firstName',
        'lastInitial',
        'roleName',
        'deleted',
      ])
      return {
        ...camelCased,
        title: toNthsTitle(camelCased.title),
        roleName: camelCased.roleName as NTHSGroupRoleName,
      }
    })
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function createGroup(
  {
    inviteCode,
    name,
    key,
  }: {
    inviteCode: string
    name: string
    key: string
  },

  tc: TransactionClient = getClient()
): Promise<NTHSGroup> {
  try {
    const results = await pgQueries.createGroup.run(
      {
        inviteCode,
        name,
        key,
      },
      tc
    )

    return makeSomeRequired(results[0], [
      'id',
      'name',
      'key',
      'createdAt',
      'inviteCode',
    ])
  } catch (err) {
    throw new RepoCreateError(err)
  }
}

export async function deactivateGroupMember(
  userId: Ulid,
  nthsGroupId: Ulid,
  tc: TransactionClient = getClient()
) {
  try {
    await pgQueries.deactivateGroupMember.run(
      {
        userId,
        groupId: nthsGroupId,
      },
      tc
    )
  } catch (err) {
    throw new RepoUpdateError(err)
  }
}

export async function updateGroupName(
  groupId: Ulid,
  name: string,
  tc: TransactionClient = getClient()
): Promise<NTHSGroup> {
  try {
    const [result] = await pgQueries.updateGroupName.run(
      {
        groupId,
        name,
      },
      tc
    )
    if (result) {
      return makeSomeRequired(result, [
        'id',
        'name',
        'key',
        'createdAt',
        'inviteCode',
      ])
    } else {
      throw new RepoUpdateError(`Group id ${groupId} not found`)
    }
  } catch (err) {
    throw new RepoUpdateError(err)
  }
}

export async function insertNthsGroupAction(
  groupId: Ulid,
  actionName: NTHSActionName,
  tc: TransactionClient = getClient()
): Promise<NTHSGroupAction> {
  try {
    const results = await pgQueries.insertNthsGroupAction.run(
      {
        groupId,
        actionName,
      },
      tc
    )
    if (!results.length) {
      const err = new Error('Failed to insert group action')
      logger.error('Failed to insert NTHS group action', {
        err,
        groupId,
        actionName,
      })
      throw err
    }
    return makeSomeRequired(results[0], [
      'id',
      'groupId',
      'actionId',
      'actionName',
      'createdAt',
    ])
  } catch (err) {
    throw new RepoCreateError(err)
  }
}

export async function deleteNthsGroupAction(
  groupId: Ulid,
  actionName: NTHSActionName,
  tc: TransactionClient = getClient()
): Promise<void> {
  try {
    await pgQueries.deleteNthsGroupAction.run(
      {
        groupId,
        actionName,
      },
      tc
    )
  } catch (err) {
    throw new RepoDeleteError(err)
  }
}

export async function getNthsGroupActionsByGroupId(
  nthsGroupId: Ulid,
  tc: TransactionClient = getRoClient()
): Promise<NTHSGroupAction[]> {
  try {
    const results = await pgQueries.getAllNthsGroupActionsByGroupId.run(
      {
        groupId: nthsGroupId,
      },
      tc
    )
    return results.map((row) =>
      makeSomeRequired(row, [
        'id',
        'groupId',
        'actionId',
        'actionName',
        'createdAt',
      ])
    )
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getNthsActions(
  tc: TransactionClient = getRoClient()
): Promise<NTHSAction[]> {
  try {
    const results = await pgQueries.getNthsActions.run(undefined, tc)
    return results.map((row) => makeSomeRequired(row, ['id', 'name']))
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function lockSchoolAffiliation(
  nthsGroupId: Ulid,
  tc: TransactionClient
): Promise<{ isAffiliated: boolean }> {
  try {
    const results = await pgQueries.lockSchoolAffiliation.run(
      { nthsGroupId },
      tc
    )
    if (!results.length) return { isAffiliated: false }
    return makeSomeRequired(results[0], ['isAffiliated'])
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function updateSchoolAffiliationStatus(
  status: NTHSSchoolAffiliationStatusName,
  nthsGroupId: Ulid,
  tc: TransactionClient = getClient()
): Promise<NTHSSchoolAffiliationStatusName> {
  try {
    const result = await pgQueries.upsertSchoolAffiliationStatus.run(
      { status, nthsGroupId },
      tc
    )
    if (!result.length) {
      throw new Error(
        `Failed to upsert school affiliation status for group ${nthsGroupId}`
      )
    }
    return result[0].status! as NTHSSchoolAffiliationStatusName
  } catch (err) {
    throw new RepoUpsertError(err)
  }
}

export async function insertSchoolAffiliation(
  args: {
    nthsGroupId: Ulid
    schoolId: Uuid
    status: NTHSSchoolAffiliationStatusName
  },
  tc: TransactionClient = getClient()
): Promise<void> {
  let result
  try {
    result = await pgQueries.insertSchoolAffiliation.run(args, tc)
  } catch (err) {
    throw new RepoCreateError(err)
  }
  // If the status name doesn't match an actual row, the INSERT ... SELECT
  // silently inserts zero rows instead of erroring so this check is what
  // turns that into a visible failure.
  if (!result.length)
    throw new Error(
      `No ${args.status} school affiliation status to insert for group ${args.nthsGroupId}`
    )
}

type AdvisorArgs = {
  nthsGroupId: Ulid
  schoolId?: Ulid
  firstName: string
  lastName: string
  email: string
  phone?: string
  phoneExtension?: string
  title: string
}

export type Advisor = {
  id: Ulid
} & AdvisorArgs

export async function addNTHSAdvisor(
  args: AdvisorArgs,
  tc: TransactionClient = getClient()
): Promise<Advisor> {
  try {
    const results = await pgQueries.upsertNthsAdvisor.run(args, tc)
    if (!results.length) {
      throw new Error('This advisor already belongs to another chapter')
    }
    return makeSomeRequired(results[0], [
      'id',
      'nthsGroupId',
      'firstName',
      'lastName',
      'email',
      'title',
      'verified',
      'createdAt',
      'updatedAt',
    ])
  } catch (err) {
    throw new RepoCreateError(err)
  }
}

export async function addSchoolToSchoolAffiliation(
  args: {
    nthsGroupId: Ulid
    schoolId?: Ulid
  },
  tc: TransactionClient = getClient()
): Promise<{ schoolId?: Ulid; mismatched: boolean } | undefined> {
  try {
    const result = await pgQueries.addSchoolToSchoolAffiliation.run(args, tc)
    if (!result.length) return
    return makeSomeRequired(result[0], ['mismatched'])
  } catch (err) {
    throw new RepoUpdateError(err)
  }
}

export async function getChapterStatus(
  nthsGroupId: Ulid,
  tc: TransactionClient = getRoClient()
): Promise<NTHSChapterStatus | undefined> {
  try {
    const results = await pgQueries.getLatestNthsChapterStatus.run(
      {
        groupId: nthsGroupId,
      },
      tc
    )
    if (results.length) {
      const row = makeSomeRequired(results[0], [
        'groupId',
        'statusName',
        'createdAt',
        'statusId',
      ])
      return { ...row, statusName: row.statusName as NTHSChapterStatusName }
    }
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function insertChapterStatus(
  nthsGroupId: Ulid,
  status: NTHSChapterStatusName,
  tc: TransactionClient = getClient()
): Promise<NTHSChapterStatus> {
  try {
    const results = await pgQueries.insertStatusForNthsChapter.run(
      {
        groupId: nthsGroupId,
        statusName: status,
      },
      tc
    )
    if (!results.length) {
      throw new Error(
        'Did not get back insert results when inserting NTHS chapter status'
      )
    }
    const row = makeSomeRequired(results[0], [
      'groupId',
      'statusName',
      'createdAt',
      'statusId',
    ])
    return { ...row, statusName: row.statusName as NTHSChapterStatusName }
  } catch (err) {
    throw new RepoCreateError(err)
  }
}

export async function getAllNTHSGroupsChapterStatus(
  tc: TransactionClient = getRoClient()
): Promise<NTHSGroupChapterStatusInfo[]> {
  try {
    const results = await pgQueries.getAllNthsGroupsWithStatus.run(
      undefined,
      tc
    )
    return results.map((row) => {
      const camelCased = makeSomeRequired(row, ['groupId'])
      return {
        ...camelCased,
        statusName: camelCased?.statusName as NTHSChapterStatusName,
        schoolAffiliationStatusName:
          camelCased?.schoolAffiliationStatusName as NTHSSchoolAffiliationStatusName,
      }
    })
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getNthsChapterImpact(
  groupId: Ulid,
  startsAt: Date,
  endsAt: Date,
  tc: TransactionClient = getRoClient()
): Promise<
  Pick<NTHSChapterImpact, 'schoolYearToDate' | 'allTime'> & {
    hasOfficialStatus: boolean
  }
> {
  try {
    const results = await pgQueries.getNthsChapterImpact.run(
      { groupId, startsAt, endsAt, minSessionLength: config.minSessionLength },
      tc
    )
    const row = makeSomeRequired(results[0], [
      'sessionsCompletedThisYear',
      'studentsHelpedThisYear',
      'hoursTutoredThisYear',
      'membersTutoringThisYear',
      'sessionsCompletedAllTime',
      'studentsHelpedAllTime',
      'hoursTutoredAllTime',
      'hasOfficialStatus',
    ])
    return {
      hasOfficialStatus: row.hasOfficialStatus,
      schoolYearToDate: {
        studentsHelped: row.studentsHelpedThisYear,
        sessionsCompleted: row.sessionsCompletedThisYear,
        hoursTutored: row.hoursTutoredThisYear,
        membersTutoring: row.membersTutoringThisYear,
      },
      allTime: {
        studentsHelped: row.studentsHelpedAllTime,
        sessionsCompleted: row.sessionsCompletedAllTime,
        hoursTutored: row.hoursTutoredAllTime,
      },
    }
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getActiveMemberCounts(
  groupIds: Ulid[],
  tc: TransactionClient = getRoClient()
): Promise<NTHSGroupMemberCount[]> {
  try {
    const results = await pgQueries.getActiveMemberCounts.run({ groupIds }, tc)
    return results.map((row) =>
      makeSomeRequired(row, ['groupId', 'membersCount'])
    )
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getTutoringMemberCounts(
  groupIds: Ulid[],
  tc: TransactionClient = getRoClient()
): Promise<NTHSGroupTutoringMemberCount[]> {
  try {
    const results = await pgQueries.getTutoringMemberCounts.run(
      { groupIds, minSessionLength: config.minSessionLength },
      tc
    )
    return results.map((row) =>
      makeSomeRequired(row, ['groupId', 'tutoringMembersCount'])
    )
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getNthsChapterRoster(
  groupId: Ulid,
  startsAt: Date,
  endsAt: Date,
  periodStarts: NTHSChapterPeriodStarts,
  periodEndsAt: Date,
  range?: NTHSChapterRange,
  tc: TransactionClient = getRoClient()
): Promise<NTHSChapterRosterMember[]> {
  try {
    const results = await pgQueries.getNthsChapterRoster.run(
      {
        groupId,
        startsAt,
        endsAt,
        ...periodStarts,
        periodEndsAt,
        rangeStartsAt: range?.startsAt,
        rangeEndsAt: range?.endsAt,
        minSessionLength: config.minSessionLength,
      },
      tc
    )
    return results.map((row) => {
      const {
        hoursThisWeek,
        hoursLastTwoWeeks,
        hoursThisMonth,
        hoursAllTime,
        sessionsThisWeek,
        sessionsLastTwoWeeks,
        sessionsThisMonth,
        sessionsAllTime,
        hoursRange,
        sessionsRange,
        ...member
      } = makeSomeRequired(row, [
        'userId',
        'firstName',
        'lastInitial',
        'joinedAt',
        'roleName',
        'trainingComplete',
        'safetyApproved',
        'accountClosed',
        'sessionsThisYear',
        'hoursThisYear',
        'hoursThisWeek',
        'hoursLastTwoWeeks',
        'hoursThisMonth',
        'hoursAllTime',
        'sessionsThisWeek',
        'sessionsLastTwoWeeks',
        'sessionsThisMonth',
        'sessionsAllTime',
        'hoursRange',
        'sessionsRange',
        'studentsHelpedThisYear',
        'subjects',
      ])
      return {
        ...member,
        rangeHours: hoursRange,
        rangeSessions: sessionsRange,
        title: toNthsTitle(member.title),
        roleName: member.roleName as NTHSGroupRoleName,
        periodHours: {
          thisWeek: hoursThisWeek,
          lastTwoWeeks: hoursLastTwoWeeks,
          thisMonth: hoursThisMonth,
          thisSchoolYear: member.hoursThisYear,
          allTime: hoursAllTime,
        },
        periodSessions: {
          thisWeek: sessionsThisWeek,
          lastTwoWeeks: sessionsLastTwoWeeks,
          thisMonth: sessionsThisMonth,
          thisSchoolYear: member.sessionsThisYear,
          allTime: sessionsAllTime,
        },
      }
    })
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function closeGroup(
  groupId: Uuid,
  closedAt: Date | null,
  tc: TransactionClient
): Promise<boolean> {
  try {
    const results = await pgQueries.closeGroup.run({ groupId, closedAt }, tc)
    return results.length > 0
  } catch (err) {
    throw new RepoUpdateError(err)
  }
}

export async function endAllGroupMemberships(
  groupId: Uuid,
  tc: TransactionClient
): Promise<void> {
  try {
    await pgQueries.endAllGroupMemberships.run({ groupId }, tc)
  } catch (err) {
    throw new RepoUpdateError(err)
  }
}

export async function releaseGroupSchoolAffiliation(
  groupId: Uuid,
  tc: TransactionClient
): Promise<void> {
  try {
    await pgQueries.releaseGroupSchoolAffiliation.run({ groupId }, tc)
  } catch (err) {
    throw new RepoUpdateError(err)
  }
}

export type ChapterCloseReportRow = {
  id: Uuid
  name: string
  createdAt: Date
  closedAt: Date | null
  schoolName: string | null
  currentMemberCount: number
  presidents: { firstName: string; lastName: string }[]
}

export async function getChapterCloseReport(
  groupIds: Uuid[]
): Promise<ChapterCloseReportRow[]> {
  try {
    const tc = getRoClient()
    const chapters = await pgQueries.getChapterCloseReport.run({ groupIds }, tc)
    const presidents = await pgQueries.getChapterPresidents.run(
      { groupIds },
      tc
    )
    return chapters.map((row) => {
      const chapter = makeSomeRequired(row, [
        'id',
        'name',
        'createdAt',
        'currentMemberCount',
      ])
      return {
        id: chapter.id,
        name: chapter.name,
        createdAt: chapter.createdAt,
        closedAt: chapter.closedAt ?? null,
        schoolName: chapter.schoolName ?? null,
        currentMemberCount: chapter.currentMemberCount,
        presidents: presidents
          .map((p) =>
            makeSomeRequired(p, ['nthsGroupId', 'firstName', 'lastName'])
          )
          .filter((p) => p.nthsGroupId === chapter.id)
          .map((p) => ({ firstName: p.firstName, lastName: p.lastName })),
      }
    })
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export type NthsGroupMemberForStaff = {
  firstName: string
  lastName: string
  email: string
  chapterName: string
  chapterClosedAt: Date | null
}

export async function getNthsGroupMemberForStaff(
  userId: Ulid,
  groupId: Uuid,
  tc: TransactionClient = getClient()
): Promise<NthsGroupMemberForStaff> {
  try {
    const [row] = await pgQueries.getNthsGroupMemberForStaff.run(
      { groupId, userId },
      tc
    )
    if (!row) {
      throw new RepoReadError(
        `User ${userId} is not a member of group ${groupId}`
      )
    }
    const member = makeSomeRequired(row, [
      'firstName',
      'lastName',
      'email',
      'chapterName',
    ])
    return {
      firstName: member.firstName,
      lastName: member.lastName,
      email: member.email,
      chapterName: member.chapterName,
      chapterClosedAt: member.chapterClosedAt ?? null,
    }
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getSchoolHasOpenChapter(
  schoolId: Uuid,
  tc: TransactionClient = getRoClient()
): Promise<boolean> {
  try {
    const results = await pgQueries.getSchoolHasOpenChapter.run(
      { schoolId },
      tc
    )
    return makeSomeRequired(results[0], ['hasOpenChapter']).hasOpenChapter
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getMemberDay3Recipients(
  tc: TransactionClient = getClient()
) {
  try {
    const rows = await pgQueries.getMemberDay3Recipients.run(
      { emailTemplateId: config.sendgrid.nthsMemberDay3 },
      tc
    )
    return rows.map((row) =>
      makeSomeRequired(row, [
        'userId',
        'email',
        'chapterName',
        'groupId',
        'onboarded',
      ])
    )
  } catch (err) {
    throw new RepoReadError(err)
  }
}

import * as NTHSGroupsRepo from '../../models/NTHSGroups'
import * as VolunteerRepo from '../../models/Volunteer'
import * as MailService from '../../services/MailService'
import * as NTHSService from '../../services/NTHSGroupsService'
import QueueService from '../../services/QueueService'
import * as db from '../../db'
import logger from '../../logger'
import { getDbUlid } from '../../models/pgUtils'
import { describe, test, it, expect, beforeEach, afterEach, vi } from 'vitest'
import {
  CannotRemoveSoleNTHSAdminError,
  InputError,
  LookupError,
} from '../../models/Errors'
import { VolunteerOccupations } from '../../models/Volunteer'
import { USER_BAN_TYPES } from '../../constants'
import {
  buildNTHSGroupMemberWithRole,
  buildNTHSChapterRosterMember,
} from '../mocks/generate'

vi.mock(import('../../db'))
vi.mock(import('../../models/NTHSGroups'))
vi.mock(import('../../models/Volunteer'))
vi.mock(import('../../services/MailService'))
vi.mock(import('../../services/QueueService'))
vi.mock(import('../../logger'))

const mockedLogger = vi.mocked(logger)
const mockedMailService = vi.mocked(MailService)
const mockedNTHSRepo = vi.mocked(NTHSGroupsRepo)
const mockedVolunteerRepo = vi.mocked(VolunteerRepo)

const transactionClient = {} as db.TransactionClient

beforeEach(() => {
  vi.resetAllMocks()

  vi.mocked(db.runInTransaction).mockImplementation((callback) => {
    return callback(transactionClient)
  })
})

describe('updateGroupName', () => {
  it('records naming in the same transaction as the name change', async () => {
    mockedNTHSRepo.getGroupById.mockResolvedValueOnce({
      id: 'group-id',
      name: 'Old name',
      key: 'key',
      inviteCode: 'code',
      createdAt: new Date(),
    })
    mockedNTHSRepo.getNthsGroupActionsByGroupId.mockResolvedValueOnce([])
    await NTHSService.updateGroupName('group-id', 'New name')
    expect(mockedNTHSRepo.updateGroupName).toHaveBeenCalledWith(
      'group-id',
      'New name',
      transactionClient
    )
    expect(mockedNTHSRepo.insertNthsGroupAction).toHaveBeenCalledWith(
      'group-id',
      'NAMED YOUR TEAM',
      transactionClient
    )
  })

  it('does not duplicate an existing naming action', async () => {
    mockedNTHSRepo.getGroupById.mockResolvedValueOnce({
      id: 'group-id',
      name: 'Old name',
      key: 'key',
      inviteCode: 'code',
      createdAt: new Date(),
    })
    mockedNTHSRepo.getNthsGroupActionsByGroupId.mockResolvedValueOnce([
      {
        id: 1,
        groupId: 'group-id',
        actionId: 1,
        actionName: 'NAMED YOUR TEAM',
        createdAt: new Date(),
      },
    ])
    await NTHSService.updateGroupName('group-id', 'New name')
    expect(mockedNTHSRepo.insertNthsGroupAction).not.toHaveBeenCalled()
  })

  it('does not record naming when the name is unchanged', async () => {
    mockedNTHSRepo.getGroupById.mockResolvedValueOnce({
      id: 'group-id',
      name: 'New name',
      key: 'key',
      inviteCode: 'code',
      createdAt: new Date(),
    })
    await NTHSService.updateGroupName('group-id', 'New name')
    expect(mockedNTHSRepo.insertNthsGroupAction).not.toHaveBeenCalled()
  })
})
describe('makeChaptersSchoolOfficial', () => {
  const baseContact1 = {
    nthsGroupId: 'group-id-1',
    userId: getDbUlid(),
    chapterName: "Bob's Burgers",
  }
  const chapter1AdminContacts = [
    { ...baseContact1, firstName: 'Malzie', email: 'malzie@test.com' },
    { ...baseContact1, firstName: 'Louise', email: 'louise@test.com' },
  ]
  const chapter1AdvisorContacts = [
    { ...baseContact1, firstName: 'Bob Belcher', email: 'bob@burgers.com' },
    {
      ...baseContact1,
      firstName: 'Linda Belcher',
      email: 'linda@burgers.com',
    },
  ]

  const baseContact2 = {
    nthsGroupId: 'group-id-2',
    userId: getDbUlid(),
    chapterName: 'Those Who Can, Dle Candles',
  }
  const chapter2AdminContacts = [
    { ...baseContact2, firstName: 'Mort', email: 'mort@burgers.com' },
  ]
  const chapter2AdvisorContacts = [
    { ...baseContact2, firstName: 'Teddy', email: 'teddy@burgers.com' },
  ]

  it('Sends emails to chapter admins and advisor', async () => {
    // First chapter
    mockedNTHSRepo.getGroupAdminsContactInfo.mockResolvedValueOnce(
      chapter1AdminContacts
    )
    mockedNTHSRepo.getAdvisorContactInfo.mockResolvedValueOnce(
      chapter1AdvisorContacts
    )

    // Second chapter
    mockedNTHSRepo.getGroupAdminsContactInfo.mockResolvedValueOnce(
      chapter2AdminContacts
    )
    mockedNTHSRepo.getAdvisorContactInfo.mockResolvedValueOnce(
      chapter2AdvisorContacts
    )

    await NTHSService.makeChaptersSchoolOfficial([
      baseContact1.nthsGroupId,
      baseContact2.nthsGroupId,
    ])
    expect(
      mockedNTHSRepo.updateSchoolAffiliationStatus
    ).toHaveBeenNthCalledWith(
      1,
      'AFFILIATED',
      baseContact1.nthsGroupId,
      transactionClient
    )
    expect(
      mockedNTHSRepo.updateSchoolAffiliationStatus
    ).toHaveBeenNthCalledWith(
      2,
      'AFFILIATED',
      baseContact2.nthsGroupId,
      transactionClient
    )
    expect(
      mockedMailService.sendNTHSChapterSchoolAffiliationApprovedNotification
    ).toHaveBeenNthCalledWith(
      1,
      [...chapter1AdminContacts, ...chapter1AdvisorContacts],
      baseContact1.chapterName
    )
    expect(
      mockedMailService.sendNTHSChapterSchoolAffiliationApprovedNotification
    ).toHaveBeenNthCalledWith(
      2,
      [...chapter2AdminContacts, ...chapter2AdvisorContacts],
      baseContact2.chapterName
    )
  })

  it.each([undefined, []])(
    'Throws an error if the chapter is missing advisors',
    async (advisorsResult) => {
      mockedNTHSRepo.getGroupAdminsContactInfo.mockResolvedValueOnce(
        chapter1AdminContacts
      )
      mockedNTHSRepo.getAdvisorContactInfo.mockResolvedValueOnce(advisorsResult)
      await expect(async () =>
        NTHSService.makeChaptersSchoolOfficial([baseContact1.nthsGroupId])
      ).rejects.toThrow(
        `Could not mark NTHS chapter ${baseContact1.nthsGroupId} as official: Missing chapter advisors`
      )
    }
  )

  it('Emails only the advisors of a chapter with no current admin, and continues the batch', async () => {
    mockedNTHSRepo.getGroupAdminsContactInfo.mockResolvedValueOnce([])
    mockedNTHSRepo.getAdvisorContactInfo.mockResolvedValueOnce(
      chapter1AdvisorContacts
    )
    mockedNTHSRepo.getGroupAdminsContactInfo.mockResolvedValueOnce(
      chapter2AdminContacts
    )
    mockedNTHSRepo.getAdvisorContactInfo.mockResolvedValueOnce(
      chapter2AdvisorContacts
    )

    await NTHSService.makeChaptersSchoolOfficial([
      baseContact1.nthsGroupId,
      baseContact2.nthsGroupId,
    ])

    expect(mockedLogger.warn).toHaveBeenCalledWith(expect.any(String), {
      groupId: baseContact1.nthsGroupId,
    })
    expect(mockedNTHSRepo.updateSchoolAffiliationStatus).toHaveBeenCalledTimes(
      2
    )
    expect(
      mockedMailService.sendNTHSChapterSchoolAffiliationApprovedNotification
    ).toHaveBeenNthCalledWith(
      1,
      chapter1AdvisorContacts,
      baseContact1.chapterName
    )
    expect(
      mockedMailService.sendNTHSChapterSchoolAffiliationApprovedNotification
    ).toHaveBeenNthCalledWith(
      2,
      [...chapter2AdminContacts, ...chapter2AdvisorContacts],
      baseContact2.chapterName
    )
    expect(
      mockedMailService.sendNTHSChapterSchoolAffiliationApprovedNotification
    ).toHaveBeenCalledTimes(2)
  })

  it('Skips a closed chapter and continues the batch', async () => {
    mockedNTHSRepo.getGroupClosedAtForShare.mockResolvedValueOnce(
      new Date('2026-10-01T00:00:00.000Z')
    )
    mockedNTHSRepo.getGroupAdminsContactInfo.mockResolvedValueOnce(
      chapter2AdminContacts
    )
    mockedNTHSRepo.getAdvisorContactInfo.mockResolvedValueOnce(
      chapter2AdvisorContacts
    )

    await NTHSService.makeChaptersSchoolOfficial([
      baseContact1.nthsGroupId,
      baseContact2.nthsGroupId,
    ])

    expect(mockedLogger.warn).toHaveBeenCalledWith(expect.any(String), {
      groupId: baseContact1.nthsGroupId,
    })
    expect(mockedNTHSRepo.updateSchoolAffiliationStatus).toHaveBeenCalledTimes(
      1
    )
    expect(mockedNTHSRepo.updateSchoolAffiliationStatus).toHaveBeenCalledWith(
      'AFFILIATED',
      baseContact2.nthsGroupId,
      transactionClient
    )
    expect(
      mockedMailService.sendNTHSChapterSchoolAffiliationApprovedNotification
    ).toHaveBeenCalledTimes(1)
    expect(
      mockedMailService.sendNTHSChapterSchoolAffiliationApprovedNotification
    ).toHaveBeenCalledWith(
      [...chapter2AdminContacts, ...chapter2AdvisorContacts],
      baseContact2.chapterName
    )
  })
})

describe('getChapterImpact', () => {
  const groupId = getDbUlid()
  const at = new Date('2026-09-13T12:00:00.000Z')
  const totals = {
    hasOfficialStatus: false,
    schoolYearToDate: {
      sessionsCompleted: 4,
      studentsHelped: 2,
      hoursTutored: 3,
      membersTutoring: 2,
    },
    allTime: {
      sessionsCompleted: 6,
      studentsHelped: 2,
      hoursTutored: 4.5,
    },
  }

  beforeEach(() => {
    mockedNTHSRepo.getNthsChapterImpact.mockResolvedValue(totals)
  })

  it('reports the totals and goals for the school year containing `at`', async () => {
    const impact = await NTHSService.getChapterImpact(groupId, at)

    const startsAt = new Date('2026-07-01T00:00:00.000Z')
    const endsAt = new Date('2027-07-01T00:00:00.000Z')
    expect(mockedNTHSRepo.getNthsChapterImpact).toHaveBeenCalledWith(
      groupId,
      startsAt,
      endsAt,
      undefined
    )
    expect(impact).toEqual({
      groupId,
      schoolYear: { label: '2026–27', startsAt, endsAt },
      schoolYearToDate: totals.schoolYearToDate,
      allTime: totals.allTime,
      goals: NTHSService.CHAPTER_GOALS,
      official: false,
    })
  })

  it.each([
    ['a stored OFFICIAL status below the goal', true, 2, true],
    ['no stored status with the goal reached', false, 3, true],
    ['no stored status below the goal', false, 2, false],
  ])(
    'reports official for %s',
    async (_label, hasOfficialStatus, membersTutoring, expected) => {
      mockedNTHSRepo.getNthsChapterImpact.mockResolvedValue({
        ...totals,
        hasOfficialStatus,
        schoolYearToDate: { ...totals.schoolYearToDate, membersTutoring },
      })

      const impact = await NTHSService.getChapterImpact(groupId, at)

      expect(impact.official).toBe(expected)
    }
  )
})

describe('isClearedToViewChapterMemberInfo', () => {
  const userId = getDbUlid()
  const readyToCoachStatus = {
    id: userId,
    isOnboarded: true,
    isApproved: true,
    banType: undefined,
  }

  beforeEach(() => {
    mockedVolunteerRepo.getVolunteersReadyToCoachStatus.mockResolvedValue([
      readyToCoachStatus,
    ])
    mockedVolunteerRepo.getVolunteerOccupations.mockResolvedValue([
      VolunteerOccupations.HIGH_SCHOOL_STUDENT,
    ])
  })

  it('clears an onboarded, approved, unbanned high-school volunteer', async () => {
    await expect(
      NTHSService.isClearedToViewChapterMemberInfo(userId, false)
    ).resolves.toBe(true)
  })

  it('clears a high-school admin who is not ready to coach', async () => {
    mockedVolunteerRepo.getVolunteersReadyToCoachStatus.mockResolvedValue([])

    await expect(
      NTHSService.isClearedToViewChapterMemberInfo(userId, true)
    ).resolves.toBe(true)
  })

  it.each(Object.values(USER_BAN_TYPES))(
    'clears a ready member with a %s ban',
    async (banType) => {
      mockedVolunteerRepo.getVolunteersReadyToCoachStatus.mockResolvedValue([
        { ...readyToCoachStatus, banType },
      ])

      await expect(
        NTHSService.isClearedToViewChapterMemberInfo(userId, false)
      ).resolves.toBe(true)
    }
  )

  it.each([
    [
      'not onboarded',
      false,
      () => {
        mockedVolunteerRepo.getVolunteersReadyToCoachStatus.mockResolvedValue([
          { ...readyToCoachStatus, isOnboarded: false },
        ])
      },
    ],
    [
      'not approved',
      false,
      () => {
        mockedVolunteerRepo.getVolunteersReadyToCoachStatus.mockResolvedValue([
          { ...readyToCoachStatus, isApproved: false },
        ])
      },
    ],
    [
      'there is no volunteer profile row at all',
      false,
      () => {
        mockedVolunteerRepo.getVolunteersReadyToCoachStatus.mockResolvedValue(
          []
        )
      },
    ],
    [
      'the high-school occupation is missing',
      false,
      () => {
        mockedVolunteerRepo.getVolunteerOccupations.mockResolvedValue([
          VolunteerOccupations.WORKING_PART_TIME,
        ])
      },
    ],
    [
      'the high-school occupation is missing for an admin',
      true,
      () => {
        mockedVolunteerRepo.getVolunteerOccupations.mockResolvedValue([])
      },
    ],
  ])('is not cleared when %s', async (_label, isAdmin, setup) => {
    setup()

    await expect(
      NTHSService.isClearedToViewChapterMemberInfo(userId, isAdmin)
    ).resolves.toBe(false)
  })
})

describe('getChapterRoster', () => {
  const groupId = getDbUlid()
  // A Monday.
  const at = new Date('2027-02-01T12:00:00.000Z')

  it('passes the school year containing `at` and returns its members', async () => {
    const member = buildNTHSChapterRosterMember()
    mockedNTHSRepo.getNthsChapterRoster.mockResolvedValue([member])

    const roster = await NTHSService.getChapterRoster(groupId, at)

    expect(mockedNTHSRepo.getNthsChapterRoster).toHaveBeenCalledWith(
      groupId,
      new Date('2026-07-01T00:00:00.000Z'),
      new Date('2027-07-01T00:00:00.000Z'),
      expect.anything(),
      at,
      undefined,
      undefined
    )
    expect(roster.schoolYear.label).toBe('2026–27')
    expect(roster.members).toEqual([member])
  })

  it('keeps closed accounts on the roster only when asked', async () => {
    const closedMember = buildNTHSChapterRosterMember({
      userId: 'closed-user',
      accountClosed: true,
    })
    const openMember = buildNTHSChapterRosterMember({
      userId: 'open-user',
      accountClosed: false,
    })
    mockedNTHSRepo.getNthsChapterRoster.mockResolvedValue([
      closedMember,
      openMember,
    ])

    const withoutClosedAccounts = await NTHSService.getChapterRoster(
      groupId,
      at
    )
    expect(withoutClosedAccounts.members.map((m) => m.userId)).toEqual([
      'open-user',
    ])

    const withClosedAccounts = await NTHSService.getChapterRoster(
      groupId,
      at,
      undefined,
      { includeClosedAccounts: true }
    )
    expect(withClosedAccounts.members.map((m) => m.userId).sort()).toEqual(
      ['closed-user', 'open-user'].sort()
    )
  })

  it.each([
    {
      day: 'a Monday at midnight',
      at: '2027-02-01T00:00:00.000Z',
      weekStartsAt: '2027-02-01T00:00:00.000Z',
      lastTwoWeeksStartsAt: '2027-01-25T00:00:00.000Z',
      monthStartsAt: '2027-02-01T00:00:00.000Z',
    },
    {
      day: 'a Thursday, the last instant of a year',
      at: '2026-12-31T23:59:59.999Z',
      weekStartsAt: '2026-12-28T00:00:00.000Z',
      lastTwoWeeksStartsAt: '2026-12-21T00:00:00.000Z',
      monthStartsAt: '2026-12-01T00:00:00.000Z',
    },
    {
      day: 'a Sunday whose week began last month',
      at: '2027-01-03T23:59:59.999Z',
      weekStartsAt: '2026-12-28T00:00:00.000Z',
      lastTwoWeeksStartsAt: '2026-12-21T00:00:00.000Z',
      monthStartsAt: '2027-01-01T00:00:00.000Z',
    },
  ])(
    'falls back to UTC period starts on $day',
    async ({ at, weekStartsAt, lastTwoWeeksStartsAt, monthStartsAt }) => {
      mockedNTHSRepo.getNthsChapterRoster.mockResolvedValue([])

      await NTHSService.getChapterRoster(groupId, new Date(at))

      expect(mockedNTHSRepo.getNthsChapterRoster).toHaveBeenCalledWith(
        groupId,
        expect.any(Date),
        expect.any(Date),
        {
          weekStartsAt: new Date(weekStartsAt),
          lastTwoWeeksStartsAt: new Date(lastTwoWeeksStartsAt),
          monthStartsAt: new Date(monthStartsAt),
        },
        new Date(at),
        undefined,
        undefined
      )
    }
  )

  it('uses each period start it is given and falls back only for the missing ones', async () => {
    mockedNTHSRepo.getNthsChapterRoster.mockResolvedValue([])
    const weekStartsAt = new Date('2027-02-01T05:00:00.000Z')
    const monthStartsAt = new Date('2027-01-01T05:00:00.000Z')

    await NTHSService.getChapterRoster(groupId, at, {
      weekStartsAt,
      monthStartsAt,
    })

    expect(mockedNTHSRepo.getNthsChapterRoster).toHaveBeenCalledWith(
      groupId,
      expect.any(Date),
      expect.any(Date),
      {
        weekStartsAt,
        lastTwoWeeksStartsAt: new Date('2027-01-25T00:00:00.000Z'),
        monthStartsAt,
      },
      at,
      undefined,
      undefined
    )
  })
})

describe('updateGroupMember', () => {
  const groupId = getDbUlid()

  it('rejects a userId with no membership row in the group', async () => {
    mockedNTHSRepo.getGroupMembers.mockResolvedValueOnce([
      buildNTHSGroupMemberWithRole(),
    ])

    await expect(
      NTHSService.updateGroupMember(getDbUlid(), groupId, { role: 'admin' })
    ).rejects.toThrow(LookupError)
    expect(mockedNTHSRepo.upsertNthsGroupMemberRole).not.toHaveBeenCalled()
    expect(mockedNTHSRepo.deactivateGroupMember).not.toHaveBeenCalled()
  })

  it('lets the sole admin step down while another member is current', async () => {
    const soleAdmin = buildNTHSGroupMemberWithRole({ roleName: 'admin' })
    mockedNTHSRepo.getGroupMembers.mockResolvedValueOnce([
      soleAdmin,
      buildNTHSGroupMemberWithRole(),
    ])

    await NTHSService.updateGroupMember(soleAdmin.userId, groupId, {
      role: 'member',
    })
    expect(mockedNTHSRepo.upsertNthsGroupMemberRole).toHaveBeenCalled()
  })

  it.each([
    ['demoting', { role: 'member' as const }],
    ['deactivating', { isActive: false as const }],
  ])(
    'refuses %s the sole admin whose other members have all departed',
    async (_, update) => {
      const soleAdmin = buildNTHSGroupMemberWithRole({ roleName: 'admin' })
      mockedNTHSRepo.getGroupMembers.mockResolvedValueOnce([
        soleAdmin,
        buildNTHSGroupMemberWithRole({ deactivatedAt: new Date() }),
      ])

      await expect(
        NTHSService.updateGroupMember(soleAdmin.userId, groupId, update)
      ).rejects.toThrow(CannotRemoveSoleNTHSAdminError)
      expect(mockedNTHSRepo.upsertNthsGroupMemberRole).not.toHaveBeenCalled()
      expect(mockedNTHSRepo.deactivateGroupMember).not.toHaveBeenCalled()
    }
  )

  it('refuses to make a deleted account an admin', async () => {
    const deletedMember = buildNTHSGroupMemberWithRole({
      roleName: 'member',
      deleted: true,
    })
    mockedNTHSRepo.getGroupMembers.mockResolvedValueOnce([deletedMember])

    await expect(
      NTHSService.updateGroupMember(deletedMember.userId, groupId, {
        role: 'admin',
      })
    ).rejects.toThrow(InputError)
    expect(mockedNTHSRepo.upsertNthsGroupMemberRole).not.toHaveBeenCalled()
    expect(mockedNTHSRepo.deactivateGroupMember).not.toHaveBeenCalled()
  })

  it.each([
    ['role', { isActive: false as const, role: 'admin' as const }],
    [
      'title',
      { isActive: false as const, title: 'Executive Board Member' as const },
    ],
  ])('refuses a removal that also changes the %s', async (_, update) => {
    const member = buildNTHSGroupMemberWithRole({ roleName: 'member' })
    mockedNTHSRepo.getGroupMembers.mockResolvedValueOnce([member])

    await expect(
      NTHSService.updateGroupMember(member.userId, groupId, update)
    ).rejects.toThrow(InputError)
    expect(mockedNTHSRepo.deactivateGroupMember).not.toHaveBeenCalled()
    expect(mockedNTHSRepo.upsertNthsGroupMemberRole).not.toHaveBeenCalled()
  })

  it('refuses a role or title change to a departed member', async () => {
    const departed = buildNTHSGroupMemberWithRole({
      deactivatedAt: new Date(),
    })
    mockedNTHSRepo.getGroupMembers.mockResolvedValueOnce([departed])

    await expect(
      NTHSService.updateGroupMember(departed.userId, groupId, {
        role: 'admin',
      })
    ).rejects.toThrow(InputError)
    expect(mockedNTHSRepo.upsertNthsGroupMemberRole).not.toHaveBeenCalled()
  })

  it('lets a sole admin save an update that keeps them an active admin', async () => {
    const soleAdmin = buildNTHSGroupMemberWithRole({ roleName: 'admin' })
    mockedNTHSRepo.getGroupMembers.mockResolvedValueOnce([
      soleAdmin,
      buildNTHSGroupMemberWithRole(),
    ])

    await NTHSService.updateGroupMember(soleAdmin.userId, groupId, {
      role: 'admin',
    })

    expect(mockedNTHSRepo.upsertNthsGroupMemberRole).toHaveBeenCalledWith(
      { userId: soleAdmin.userId, nthsGroupId: groupId, roleName: 'admin' },
      transactionClient
    )
    expect(mockedNTHSRepo.deactivateGroupMember).not.toHaveBeenCalled()
  })
})

describe('updateGroupMemberAsStaff', () => {
  const groupId = getDbUlid()

  it('lets staff demote the last admin and retitles a President to Member', async () => {
    const soleAdmin = buildNTHSGroupMemberWithRole({
      roleName: 'admin',
      title: 'President',
    })
    mockedNTHSRepo.getGroupMembers.mockResolvedValueOnce([
      soleAdmin,
      buildNTHSGroupMemberWithRole(),
    ])

    await NTHSService.updateGroupMemberAsStaff(soleAdmin.userId, groupId, {
      role: 'member',
    })

    expect(mockedNTHSRepo.upsertNthsGroupMemberRole).toHaveBeenCalledWith(
      { userId: soleAdmin.userId, nthsGroupId: groupId, roleName: 'member' },
      transactionClient
    )
    expect(mockedNTHSRepo.updateNthsGroupMemberTitle).toHaveBeenCalledWith(
      { userId: soleAdmin.userId, nthsGroupId: groupId, title: 'Member' },
      transactionClient
    )
  })

  it('lets staff remove the last admin', async () => {
    const soleAdmin = buildNTHSGroupMemberWithRole({ roleName: 'admin' })
    mockedNTHSRepo.getGroupMembers.mockResolvedValueOnce([
      soleAdmin,
      buildNTHSGroupMemberWithRole(),
    ])

    await NTHSService.updateGroupMemberAsStaff(soleAdmin.userId, groupId, {
      isActive: false,
    })

    expect(mockedNTHSRepo.deactivateGroupMember).toHaveBeenCalledWith(
      soleAdmin.userId,
      groupId,
      transactionClient
    )
  })

  it('refuses to make a deleted account an admin', async () => {
    const deletedMember = buildNTHSGroupMemberWithRole({
      roleName: 'member',
      deleted: true,
    })
    mockedNTHSRepo.getGroupMembers.mockResolvedValueOnce([deletedMember])

    await expect(
      NTHSService.updateGroupMemberAsStaff(deletedMember.userId, groupId, {
        role: 'admin',
      })
    ).rejects.toThrow(InputError)
    expect(mockedNTHSRepo.upsertNthsGroupMemberRole).not.toHaveBeenCalled()
  })
})

describe('getMemberForStaff', () => {
  const groupId = getDbUlid()

  const target = buildNTHSGroupMemberWithRole({ roleName: 'admin' })
  const otherAdmin = buildNTHSGroupMemberWithRole({
    roleName: 'admin',
    title: 'Vice President',
  })
  const departedAdmin = buildNTHSGroupMemberWithRole({
    roleName: 'admin',
    deactivatedAt: new Date(),
  })
  const deletedAdmin = buildNTHSGroupMemberWithRole({
    roleName: 'admin',
    deleted: true,
  })
  const plainMember = buildNTHSGroupMemberWithRole({ roleName: 'member' })

  it.each([
    {
      name: 'another current admin exists',
      members: [target, otherAdmin, departedAdmin, plainMember],
      isLastAdmin: false,
      otherAdminIds: [otherAdmin.userId],
    },
    {
      name: 'the target is the only current admin',
      members: [target, departedAdmin],
      isLastAdmin: true,
      otherAdminIds: [],
    },
    {
      name: 'the only other admin is a deleted account',
      members: [target, deletedAdmin],
      isLastAdmin: true,
      otherAdminIds: [deletedAdmin.userId],
    },
  ])(
    'reports the last admin flag and other current admins when $name',
    async ({ members, isLastAdmin, otherAdminIds }) => {
      mockedNTHSRepo.getGroupMembers.mockResolvedValue(members)
      mockedNTHSRepo.getNthsGroupMemberForStaff.mockResolvedValue({
        firstName: 'Ada',
        lastName: 'Lovelace',
        email: 'ada@example.com',
        chapterName: 'Chapter',
        chapterClosedAt: null,
      })

      const result = await NTHSService.getMemberForStaff(target.userId, groupId)
      expect(result.member.isLastAdmin).toBe(isLastAdmin)
      expect(result.otherAdmins.map((a) => a.userId)).toEqual(otherAdminIds)
    }
  )
})

describe('leaveGroup', () => {
  const groupId = getDbUlid()

  it.each(['member', 'admin'] as const)(
    'lets a high school %s who is not the sole admin leave',
    async (roleName) => {
      const member = buildNTHSGroupMemberWithRole({ roleName })
      mockedNTHSRepo.getGroupMembers.mockResolvedValueOnce([
        buildNTHSGroupMemberWithRole({ roleName: 'admin' }),
        member,
      ])
      mockedVolunteerRepo.getVolunteerOccupations.mockResolvedValue([
        VolunteerOccupations.HIGH_SCHOOL_STUDENT,
      ])

      await NTHSService.leaveGroup(member.userId, groupId)

      expect(mockedNTHSRepo.deactivateGroupMember).toHaveBeenCalledWith(
        member.userId,
        groupId
      )
    }
  )

  it('rejects a user with no membership row in the group', async () => {
    mockedNTHSRepo.getGroupMembers.mockResolvedValueOnce([
      buildNTHSGroupMemberWithRole({ roleName: 'admin' }),
    ])

    await expect(NTHSService.leaveGroup(getDbUlid(), groupId)).rejects.toThrow(
      LookupError
    )
    expect(mockedNTHSRepo.deactivateGroupMember).not.toHaveBeenCalled()
  })

  it.each([
    ['high school, with another current member', true, true, {}],
    [
      'high school, with only a departed member',
      false,
      true,
      { deactivatedAt: new Date() },
    ],
    [
      'high school, with only a deleted account',
      false,
      true,
      { deleted: true },
    ],
    [
      'not high school, with only a departed member',
      true,
      false,
      { deactivatedAt: new Date() },
    ],
  ])(
    'a sole admin who is %s: can leave is %s',
    async (_label, canLeave, isHs, other) => {
      const soleAdmin = buildNTHSGroupMemberWithRole({ roleName: 'admin' })
      mockedNTHSRepo.getGroupMembers.mockResolvedValueOnce([
        soleAdmin,
        buildNTHSGroupMemberWithRole(other),
      ])
      mockedVolunteerRepo.getVolunteerOccupations.mockResolvedValueOnce(
        isHs ? [VolunteerOccupations.HIGH_SCHOOL_STUDENT] : []
      )

      const result = NTHSService.leaveGroup(soleAdmin.userId, groupId)

      if (canLeave) {
        await result
        expect(mockedNTHSRepo.deactivateGroupMember).toHaveBeenCalled()
      } else {
        await expect(result).rejects.toThrow(CannotRemoveSoleNTHSAdminError)
        expect(mockedNTHSRepo.deactivateGroupMember).not.toHaveBeenCalled()
      }
    }
  )
})

describe('closeChapters', () => {
  beforeEach(() => {
    vi.mocked(QueueService.add).mockResolvedValue(undefined as never)
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  test('reports statuses in input order, and keeps going after a failure', async () => {
    const [a, b, c] = ['a', 'b', 'c']
    mockedNTHSRepo.closeGroup.mockImplementation(async (id) => {
      if (id === b) throw new Error('boom')
      return true
    })

    const results = await NTHSService.closeChapters([a, b, c])

    expect(results).toEqual([
      { chapterId: a, status: 'closed' },
      { chapterId: b, status: 'failed' },
      { chapterId: c, status: 'closed' },
    ])
    expect(mockedLogger.error).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({ groupId: b })
    )
    expect(mockedNTHSRepo.closeGroup.mock.calls[0][1]).toBeNull()
  })

  test('queues the closed email only for chapters this close closed, and a failed or stalled queue still reports closed', async () => {
    vi.useFakeTimers()
    mockedNTHSRepo.closeGroup.mockImplementation(async (id) => {
      if (id === 'd') {
        throw new Error('boom')
      }
      return !['b', 'x'].includes(id)
    })
    mockedNTHSRepo.getGroupById.mockImplementation(async (id) =>
      id === 'b' ? ({ id } as never) : undefined
    )
    vi.mocked(QueueService.add).mockImplementation(async (_name, _o, data) => {
      const { nthsGroupId } = data as { nthsGroupId: string }
      if (nthsGroupId === 'a') {
        throw new Error('redis down')
      }
      if (nthsGroupId === 'c') {
        await new Promise(() => {})
      }
    })

    const results = await NTHSService.closeChapters(['a', 'b', 'c', 'd', 'x'])
    await vi.advanceTimersByTimeAsync(2000)

    expect(results.map(({ status }) => status)).toEqual([
      'closed',
      'alreadyClosed',
      'closed',
      'failed',
      'notFound',
    ])
    expect(
      vi.mocked(QueueService.add).mock.calls.map(([, , data]) => data)
    ).toEqual([{ nthsGroupId: 'a' }, { nthsGroupId: 'c' }])
    expect(vi.mocked(QueueService.add).mock.calls[0][1]).toEqual(
      expect.objectContaining({ attempts: 3 })
    )
    expect(mockedLogger.error).toHaveBeenCalledWith(
      'Failed to queue NTHS staff close email',
      { groupId: 'a', err: new Error('redis down') }
    )
    expect(mockedLogger.error).toHaveBeenCalledWith(
      expect.stringContaining('group c'),
      expect.objectContaining({ err: 'Time limit reached' })
    )
  })
})

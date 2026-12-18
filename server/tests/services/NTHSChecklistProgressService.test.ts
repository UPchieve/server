import { describe, test, expect, beforeEach, vi } from 'vitest'
import * as db from '../../db'
import * as NTHSChecklistProgressRepo from '../../models/NTHSChecklistProgress'
import * as NTHSGroupsRepo from '../../models/NTHSGroups'
import { InputError, LookupError } from '../../models/Errors'
import * as NTHSChecklistService from '../../services/NTHSChecklistService'
import {
  getChecklistWithProgress,
  LEGACY_CHECKLIST_ACTION_TO_ITEM_KEY,
  updateChecklistItemProgress,
} from '../../services/NTHSChecklistProgressService'

vi.mock(import('../../models/NTHSChecklistProgress'))
vi.mock(import('../../models/NTHSGroups'))
vi.mock(import('../../services/NTHSChecklistService'))
vi.mock(import('../../db'))

const transactionClient = {} as db.TransactionClient
const pool = {} as ReturnType<typeof db.getClient>

const checklist = {
  spreadsheetId: 'spreadsheet-id',
  sections: [
    {
      id: 1,
      title: 'Get started',
      order: 0,
      items: [
        {
          key: 'checkable-item',
          order: 1,
          title: 'Checkable item',
          resources: [],
          checkable: true,
          skippable: false,
        },
        {
          key: 'skippable-item',
          order: 2,
          title: 'Skippable item',
          resources: [],
          checkable: false,
          skippable: true,
        },
      ],
    },
  ],
}

const savedProgress = {
  id: '1',
  nthsGroupId: 'group-id',
  itemKey: 'checkable-item',
  status: 'complete' as const,
  updatedByUserId: 'user-id',
  createdAt: new Date('2026-10-14T12:00:00.000Z'),
  updatedAt: new Date('2026-10-14T12:00:00.000Z'),
}

beforeEach(() => {
  vi.resetAllMocks()
  vi.mocked(db.runInTransaction).mockImplementation(async (callback) =>
    callback(transactionClient)
  )
  vi.mocked(NTHSChecklistService.getChecklist).mockResolvedValue(checklist)
  vi.mocked(NTHSGroupsRepo.getNthsGroupActionsByGroupId).mockResolvedValue([])
  vi.mocked(
    NTHSChecklistProgressRepo.getNTHSChecklistProgressByGroupId
  ).mockResolvedValue([])
  vi.mocked(NTHSGroupsRepo.getGroupById).mockResolvedValue({
    id: 'group-id',
    name: 'Chapter',
    key: 'chapter',
    inviteCode: 'ABC123',
    createdAt: new Date('2026-10-01T12:00:00.000Z'),
  })
})

describe('LEGACY_CHECKLIST_ACTION_TO_ITEM_KEY', () => {
  test('maps only legacy actions with equivalent current checklist items', () => {
    expect(LEGACY_CHECKLIST_ACTION_TO_ITEM_KEY).toEqual({
      'ATTENDED ORIENTATION': 'complete-president-orientation',
      'NAMED YOUR TEAM': 'name-your-chapter',
      'RECRUITMENT SPRINT': 'text-five-friends-or-peers',
    })
    expect(LEGACY_CHECKLIST_ACTION_TO_ITEM_KEY).not.toHaveProperty(
      'REVIEWED RESOURCES'
    )
  })
})

describe('getChecklistWithProgress', () => {
  test.each([
    [2, false],
    [3, true],
  ])(
    'automatically records the three-member milestone with %i active members',
    async (membersCount, expected) => {
      vi.mocked(NTHSChecklistService.getChecklist).mockResolvedValue({
        ...checklist,
        sections: [
          {
            ...checklist.sections[0],
            items: [
              {
                ...checklist.sections[0].items[0],
                key: 'three-members-tutoring',
              },
            ],
          },
        ],
      })
      vi.mocked(NTHSGroupsRepo.getActiveMemberCounts).mockResolvedValue([
        { groupId: 'group-id', membersCount },
      ])

      await getChecklistWithProgress('group-id', 'user-id')

      expect(
        NTHSChecklistProgressRepo.upsertNTHSChecklistItemProgress
      ).toHaveBeenCalledTimes(expected ? 1 : 0)
      if (expected)
        expect(
          NTHSChecklistProgressRepo.upsertNTHSChecklistItemProgress
        ).toHaveBeenCalledWith(
          {
            nthsGroupId: 'group-id',
            itemKey: 'three-members-tutoring',
            status: 'complete',
            updatedByUserId: 'user-id',
          },
          transactionClient
        )
    }
  )
  test.each([
    [2, 'incomplete', false],
    [3, 'incomplete', true],
    [3, 'complete', false],
  ] as const)(
    'updates existing %s-member progress with status %s only when needed',
    async (membersCount, status, shouldComplete) => {
      vi.mocked(NTHSChecklistService.getChecklist).mockResolvedValue({
        ...checklist,
        sections: [
          {
            ...checklist.sections[0],
            items: [
              {
                ...checklist.sections[0].items[0],
                key: 'three-members-tutoring',
              },
            ],
          },
        ],
      })
      vi.mocked(NTHSGroupsRepo.getActiveMemberCounts).mockResolvedValue([
        { groupId: 'group-id', membersCount },
      ])
      vi.mocked(
        NTHSChecklistProgressRepo.getNTHSChecklistProgressByGroupId
      ).mockResolvedValue([
        { ...savedProgress, itemKey: 'three-members-tutoring', status },
      ])
      await getChecklistWithProgress('group-id', 'user-id')
      expect(
        NTHSChecklistProgressRepo.upsertNTHSChecklistItemProgress
      ).toHaveBeenCalledTimes(shouldComplete ? 1 : 0)
    }
  )
  test('loads the checklist definition and chapter progress', async () => {
    vi.mocked(
      NTHSChecklistProgressRepo.getNTHSChecklistProgressByGroupId
    ).mockResolvedValue([savedProgress])

    await expect(
      getChecklistWithProgress('group-id', 'user-id')
    ).resolves.toEqual({
      checklist,
      progress: [savedProgress],
      groupCreatedAt: new Date('2026-10-01T12:00:00.000Z'),
    })
    expect(
      NTHSChecklistProgressRepo.getNTHSChecklistProgressByGroupId
    ).toHaveBeenCalledWith('group-id', transactionClient)
    expect(NTHSGroupsRepo.getGroupById).toHaveBeenCalledWith('group-id')
  })

  test('backfills mapped legacy actions that still exist in the checklist', async () => {
    vi.mocked(NTHSChecklistService.getChecklist).mockResolvedValue({
      ...checklist,
      sections: [
        {
          ...checklist.sections[0],
          items: [
            ...checklist.sections[0].items,
            {
              key: 'name-your-chapter',
              order: 3,
              title: 'Name your chapter',
              resources: [],
              checkable: true,
              skippable: false,
            },
          ],
        },
      ],
    })
    vi.mocked(NTHSGroupsRepo.getNthsGroupActionsByGroupId).mockResolvedValue([
      {
        id: 1,
        groupId: 'group-id',
        actionId: 1,
        actionName: 'NAMED YOUR TEAM',
        createdAt: new Date('2025-01-01T00:00:00.000Z'),
      },
      {
        id: 2,
        groupId: 'group-id',
        actionId: 2,
        actionName: 'REVIEWED RESOURCES',
        createdAt: new Date('2025-01-01T00:00:00.000Z'),
      },
    ])

    await getChecklistWithProgress('group-id', 'user-id')

    expect(
      NTHSChecklistProgressRepo.insertNTHSChecklistItemProgressIfMissing
    ).toHaveBeenCalledTimes(1)
    expect(
      NTHSChecklistProgressRepo.insertNTHSChecklistItemProgressIfMissing
    ).toHaveBeenCalledWith(
      {
        nthsGroupId: 'group-id',
        itemKey: 'name-your-chapter',
        status: 'complete',
        updatedByUserId: 'user-id',
      },
      transactionClient
    )
    expect(NTHSGroupsRepo.getNthsGroupActionsByGroupId).toHaveBeenCalledWith(
      'group-id',
      transactionClient
    )
  })

  test('reads progress after backfill so the response uses the stored state', async () => {
    vi.mocked(NTHSChecklistService.getChecklist).mockResolvedValue({
      ...checklist,
      sections: [
        {
          ...checklist.sections[0],
          items: [
            {
              ...checklist.sections[0].items[0],
              key: 'name-your-chapter',
            },
          ],
        },
      ],
    })
    vi.mocked(NTHSGroupsRepo.getNthsGroupActionsByGroupId).mockResolvedValue([
      {
        id: 1,
        groupId: 'group-id',
        actionId: 1,
        actionName: 'NAMED YOUR TEAM',
        createdAt: new Date('2025-01-01T00:00:00.000Z'),
      },
    ])
    vi.mocked(
      NTHSChecklistProgressRepo.getNTHSChecklistProgressByGroupId
    ).mockResolvedValue([{ ...savedProgress, status: 'incomplete' }])

    await expect(
      getChecklistWithProgress('group-id', 'user-id')
    ).resolves.toMatchObject({
      progress: [{ status: 'incomplete' }],
    })
    expect(
      NTHSChecklistProgressRepo.insertNTHSChecklistItemProgressIfMissing
    ).toHaveBeenCalled()
  })

  test('rejects a group that no longer exists', async () => {
    vi.mocked(NTHSGroupsRepo.getGroupById).mockResolvedValue(undefined)

    await expect(
      getChecklistWithProgress('group-id', 'user-id')
    ).rejects.toThrow(LookupError)
  })
})

describe('updateChecklistItemProgress', () => {
  test('preserves an existing completion when unchecked and checked again', async () => {
    vi.mocked(NTHSChecklistService.getChecklist).mockResolvedValue({
      ...checklist,
      sections: [
        {
          ...checklist.sections[0],
          items: [
            { ...checklist.sections[0].items[0], key: 'name-your-chapter' },
          ],
        },
      ],
    })
    const entry = { ...savedProgress, itemKey: 'name-your-chapter' }
    vi.mocked(
      NTHSChecklistProgressRepo.getNTHSChecklistProgressByGroupId
    ).mockResolvedValue([{ ...entry, status: 'incomplete' }])
    const args = {
      nthsGroupId: 'group-id',
      itemKey: 'name-your-chapter',
      updatedByUserId: 'user-id',
    }

    await updateChecklistItemProgress({ ...args, status: 'incomplete' })
    expect(NTHSGroupsRepo.insertNthsGroupAction).not.toHaveBeenCalled()
    expect(
      NTHSChecklistProgressRepo.upsertNTHSChecklistItemProgress
    ).toHaveBeenCalledWith({ ...args, status: 'incomplete' })

    await expect(
      updateChecklistItemProgress({ ...args, status: 'complete' })
    ).resolves.not.toThrow()
  })

  test.each([
    { action: false, existing: false, allowed: false },
    { action: true, existing: false, allowed: true },
    { action: false, existing: true, allowed: true },
  ])(
    'validates naming with action=$action and existing=$existing',
    async ({ action, existing, allowed }) => {
      vi.mocked(NTHSChecklistService.getChecklist).mockResolvedValue({
        ...checklist,
        sections: [
          {
            ...checklist.sections[0],
            items: [
              { ...checklist.sections[0].items[0], key: 'name-your-chapter' },
            ],
          },
        ],
      })
      vi.mocked(NTHSGroupsRepo.getNthsGroupActionsByGroupId).mockResolvedValue(
        action
          ? [
              {
                id: 1,
                groupId: 'group-id',
                actionId: 1,
                actionName: 'NAMED YOUR TEAM',
                createdAt: new Date(),
              },
            ]
          : []
      )
      vi.mocked(
        NTHSChecklistProgressRepo.getNTHSChecklistProgressByGroupId
      ).mockResolvedValue(
        existing ? [{ ...savedProgress, itemKey: 'name-your-chapter' }] : []
      )
      const update = updateChecklistItemProgress({
        nthsGroupId: 'group-id',
        itemKey: 'name-your-chapter',
        status: 'complete',
        updatedByUserId: 'user-id',
      })
      if (allowed) await expect(update).resolves.not.toThrow()
      else await expect(update).rejects.toThrow(InputError)
      expect(
        NTHSChecklistProgressRepo.upsertNTHSChecklistItemProgress
      ).toHaveBeenCalledTimes(allowed ? 1 : 0)
    }
  )

  test.each([
    { members: 0, allowed: false },
    { members: 2, allowed: false },
    { members: 3, allowed: true },
    { members: 4, allowed: true },
  ])(
    'requires three active chapter members: $members',
    async ({ members, allowed }) => {
      vi.mocked(NTHSChecklistService.getChecklist).mockResolvedValue({
        ...checklist,
        sections: [
          {
            ...checklist.sections[0],
            items: [
              {
                ...checklist.sections[0].items[0],
                key: 'three-members-tutoring',
              },
            ],
          },
        ],
      })
      vi.mocked(db.getClient).mockReturnValue(pool)
      vi.mocked(
        NTHSChecklistProgressRepo.getNTHSChecklistProgressByGroupId
      ).mockResolvedValue([])
      vi.mocked(NTHSGroupsRepo.getActiveMemberCounts).mockResolvedValue(
        members ? [{ groupId: 'group-id', membersCount: members }] : []
      )
      const update = updateChecklistItemProgress({
        nthsGroupId: 'group-id',
        itemKey: 'three-members-tutoring',
        status: 'complete',
        updatedByUserId: 'user-id',
      })
      if (allowed) await expect(update).resolves.not.toThrow()
      else await expect(update).rejects.toThrow(InputError)
      expect(
        NTHSChecklistProgressRepo.upsertNTHSChecklistItemProgress
      ).toHaveBeenCalledTimes(allowed ? 1 : 0)
      expect(NTHSGroupsRepo.getActiveMemberCounts).toHaveBeenCalledWith(
        ['group-id'],
        pool
      )
    }
  )

  test('allows rechecking previous progress without a current member threshold', async () => {
    vi.mocked(NTHSChecklistService.getChecklist).mockResolvedValue({
      ...checklist,
      sections: [
        {
          ...checklist.sections[0],
          items: [
            {
              ...checklist.sections[0].items[0],
              key: 'three-members-tutoring',
            },
          ],
        },
      ],
    })
    vi.mocked(
      NTHSChecklistProgressRepo.getNTHSChecklistProgressByGroupId
    ).mockResolvedValue([
      {
        ...savedProgress,
        itemKey: 'three-members-tutoring',
        status: 'incomplete',
      },
    ])
    await updateChecklistItemProgress({
      nthsGroupId: 'group-id',
      itemKey: 'three-members-tutoring',
      status: 'complete',
      updatedByUserId: 'user-id',
    })
    expect(NTHSGroupsRepo.getActiveMemberCounts).not.toHaveBeenCalled()
    expect(
      NTHSChecklistProgressRepo.upsertNTHSChecklistItemProgress
    ).toHaveBeenCalled()
  })

  test.each(['complete', 'incomplete'] as const)(
    'stores %s for a checkable item',
    async (status) => {
      vi.mocked(
        NTHSChecklistProgressRepo.upsertNTHSChecklistItemProgress
      ).mockResolvedValue({ ...savedProgress, status })

      await updateChecklistItemProgress({
        nthsGroupId: 'group-id',
        itemKey: 'checkable-item',
        status,
        updatedByUserId: 'user-id',
      })

      expect(
        NTHSChecklistProgressRepo.upsertNTHSChecklistItemProgress
      ).toHaveBeenCalledWith({
        nthsGroupId: 'group-id',
        itemKey: 'checkable-item',
        status,
        updatedByUserId: 'user-id',
      })
    }
  )

  test('stores skipped for a skippable item', async () => {
    vi.mocked(
      NTHSChecklistProgressRepo.upsertNTHSChecklistItemProgress
    ).mockResolvedValue({
      ...savedProgress,
      itemKey: 'skippable-item',
      status: 'skipped',
    })

    await updateChecklistItemProgress({
      nthsGroupId: 'group-id',
      itemKey: 'skippable-item',
      status: 'skipped',
      updatedByUserId: 'user-id',
    })

    expect(
      NTHSChecklistProgressRepo.upsertNTHSChecklistItemProgress
    ).toHaveBeenCalled()
  })

  test('stores incomplete for a skippable-only item', async () => {
    vi.mocked(
      NTHSChecklistProgressRepo.upsertNTHSChecklistItemProgress
    ).mockResolvedValue({
      ...savedProgress,
      itemKey: 'skippable-item',
      status: 'incomplete',
    })

    await updateChecklistItemProgress({
      nthsGroupId: 'group-id',
      itemKey: 'skippable-item',
      status: 'incomplete',
      updatedByUserId: 'user-id',
    })

    expect(
      NTHSChecklistProgressRepo.upsertNTHSChecklistItemProgress
    ).toHaveBeenCalledWith({
      nthsGroupId: 'group-id',
      itemKey: 'skippable-item',
      status: 'incomplete',
      updatedByUserId: 'user-id',
    })
  })

  test('rejects an unknown item', async () => {
    await expect(
      updateChecklistItemProgress({
        nthsGroupId: 'group-id',
        itemKey: 'missing-item',
        status: 'complete',
        updatedByUserId: 'user-id',
      })
    ).rejects.toThrow(LookupError)
  })

  test('rejects checking a non-checkable item', async () => {
    await expect(
      updateChecklistItemProgress({
        nthsGroupId: 'group-id',
        itemKey: 'skippable-item',
        status: 'complete',
        updatedByUserId: 'user-id',
      })
    ).rejects.toThrow(InputError)
  })

  test('rejects skipping a non-skippable item', async () => {
    await expect(
      updateChecklistItemProgress({
        nthsGroupId: 'group-id',
        itemKey: 'checkable-item',
        status: 'skipped',
        updatedByUserId: 'user-id',
      })
    ).rejects.toThrow(InputError)
  })
})

import type { NTHSChecklistItemStatus } from '../models/NTHSChecklistProgress'
import { getClient, runInTransaction, TransactionClient } from '../db'
import type { Ulid } from '../models/pgUtils'
import { InputError, LookupError } from '../models/Errors'
import * as NTHSChecklistProgressRepo from '../models/NTHSChecklistProgress'
import * as NTHSGroupsRepo from '../models/NTHSGroups'
import type { NTHSActionName } from '../models/NTHSGroups'
import { getChecklist } from './NTHSChecklistService'

export const LEGACY_CHECKLIST_ACTION_TO_ITEM_KEY = {
  'ATTENDED ORIENTATION': 'complete-president-orientation',
  'NAMED YOUR TEAM': 'name-your-chapter',
  'RECRUITMENT SPRINT': 'text-five-friends-or-peers',
} as const satisfies Partial<Record<NTHSActionName, string>>

export async function getChecklistWithProgress(
  nthsGroupId: Ulid,
  updatedByUserId: Ulid
) {
  const [checklist, group] = await Promise.all([
    getChecklist(),
    NTHSGroupsRepo.getGroupById(nthsGroupId),
  ])
  if (!group) throw new LookupError('NTHS group not found')

  const checklistItemKeys = new Set(
    checklist.sections.flatMap((section) =>
      section.items.map((item) => item.key)
    )
  )
  const progress = await runInTransaction(async (tc: TransactionClient) => {
    const legacyActions = await NTHSGroupsRepo.getNthsGroupActionsByGroupId(
      nthsGroupId,
      tc
    )
    await Promise.all(
      legacyActions.map(async ({ actionName }) => {
        const itemKey =
          LEGACY_CHECKLIST_ACTION_TO_ITEM_KEY[
            actionName as keyof typeof LEGACY_CHECKLIST_ACTION_TO_ITEM_KEY
          ]
        if (!itemKey || !checklistItemKeys.has(itemKey)) return

        await NTHSChecklistProgressRepo.insertNTHSChecklistItemProgressIfMissing(
          {
            nthsGroupId,
            itemKey,
            status: 'complete',
            updatedByUserId,
          },
          tc
        )
      })
    )

    const progress =
      await NTHSChecklistProgressRepo.getNTHSChecklistProgressByGroupId(
        nthsGroupId,
        tc
      )
    if (checklistItemKeys.has('three-members-tutoring')) {
      const counts = await NTHSGroupsRepo.getActiveMemberCounts(
        [nthsGroupId],
        tc
      )
      const existing = progress.find(
        (entry) => entry.itemKey === 'three-members-tutoring'
      )
      if (
        (counts[0]?.membersCount ?? 0) >= 3 &&
        (!existing || existing.status === 'incomplete')
      ) {
        const saved =
          await NTHSChecklistProgressRepo.upsertNTHSChecklistItemProgress(
            {
              nthsGroupId,
              itemKey: 'three-members-tutoring',
              status: 'complete',
              updatedByUserId,
            },
            tc
          )
        return [
          ...progress.filter(
            (entry) => entry.itemKey !== 'three-members-tutoring'
          ),
          saved,
        ]
      }
    }
    return progress
  })
  return { checklist, progress, groupCreatedAt: group.createdAt }
}

export async function updateChecklistItemProgress(args: {
  nthsGroupId: Ulid
  itemKey: string
  status: NTHSChecklistItemStatus
  updatedByUserId: Ulid
}) {
  const checklist = await getChecklist()
  const item = checklist.sections
    .flatMap((section) => section.items)
    .find((candidate) => candidate.key === args.itemKey)

  if (!item) throw new LookupError('NTHS checklist item not found')
  if (args.status === 'skipped' && !item.skippable)
    throw new InputError('NTHS checklist item cannot be skipped')
  if (args.status === 'complete' && !item.checkable)
    throw new InputError('NTHS checklist item cannot be checked')

  if (
    args.itemKey === 'three-members-tutoring' &&
    args.status !== 'incomplete'
  ) {
    const client = getClient()
    const progress =
      await NTHSChecklistProgressRepo.getNTHSChecklistProgressByGroupId(
        args.nthsGroupId,
        client
      )
    if (!progress.some((entry) => entry.itemKey === args.itemKey)) {
      const counts = await NTHSGroupsRepo.getActiveMemberCounts(
        [args.nthsGroupId],
        client
      )
      if ((counts[0]?.membersCount ?? 0) < 3)
        throw new InputError(
          'At least three chapter members, including you, must join before completing this item'
        )
    }
  }

  if (args.itemKey === 'name-your-chapter' && args.status !== 'incomplete') {
    const [actions, progress] = await Promise.all([
      NTHSGroupsRepo.getNthsGroupActionsByGroupId(args.nthsGroupId),
      NTHSChecklistProgressRepo.getNTHSChecklistProgressByGroupId(
        args.nthsGroupId
      ),
    ])
    const hasPreviousProgress = progress.some(
      (entry) => entry.itemKey === args.itemKey
    )
    if (
      !hasPreviousProgress &&
      !actions.some(({ actionName }) => actionName === 'NAMED YOUR TEAM')
    )
      throw new InputError('Choose a chapter name before completing this item')
  }

  return NTHSChecklistProgressRepo.upsertNTHSChecklistItemProgress(args)
}

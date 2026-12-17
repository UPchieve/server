import { describe, expect, test, vi } from 'vitest'
import { getClient, TransactionClient } from '../../db'
import { AlreadyInNTHSGroupError } from '../../models/Errors'
import { Ulid } from '../../models/pgUtils'
import * as NTHSGroupsService from '../../services/NTHSGroupsService'
import { createApprovedCoach, sqlText, withRealTransaction } from './seed-utils'

const client = getClient()

const CHAPTER_TABLES = [
  'nths_advisors',
  'nths_chapters_statuses',
  'nths_group_actions',
  'nths_group_checklist_item_progress',
  'nths_group_member_roles',
  'nths_group_members',
  'nths_group_renewal_candidates',
  'nths_group_school_affiliation',
]

function chapterNumber(group: { groupInfo: { name: string; key: string } }) {
  const [, number] = /^NTHS Chapter (\d+)$/.exec(group.groupInfo.name) ?? []
  expect(group.groupInfo.key).toBe(`nths-chapter-${number}`)
  return Number(number)
}

async function deleteChapter(tc: TransactionClient, groupId: Ulid) {
  for (const table of CHAPTER_TABLES) {
    await tc.query(`DELETE FROM ${table} WHERE nths_group_id = $1`, [groupId])
  }
  await tc.query('DELETE FROM nths_groups WHERE id = $1', [groupId])
}

describe('foundGroup default names', () => {
  test('numbers keep rising after the highest chapter is deleted', async () => {
    const first = await NTHSGroupsService.foundGroup(
      await createApprovedCoach(client)
    )
    await deleteChapter(client, first.groupInfo.id)

    const second = await NTHSGroupsService.foundGroup(
      await createApprovedCoach(client)
    )

    expect(chapterNumber(second)).toBeGreaterThan(chapterNumber(first))
  })

  test('two coaches founding at once each get their own number', async () => {
    const coaches = [
      await createApprovedCoach(client),
      await createApprovedCoach(client),
    ]
    withRealTransaction()
    withRealTransaction()

    const groups = await Promise.all(
      coaches.map((id) => NTHSGroupsService.foundGroup(id))
    )

    expect(new Set(groups.map(chapterNumber)).size).toBe(2)
  })

  test.each([
    ['name', (number: number) => [`NTHS Chapter ${number}`, 'other-key']],
    ['key', (number: number) => ['Other name', `nths-chapter-${number}`]],
  ])(
    'retries once with the next number when a chapter already holds the default %s',
    async (_label, competitorFor) => {
      const userId = await createApprovedCoach(client)
      const { rows } = await client.query(
        'SELECT last_value, is_called FROM upchieve.nths_chapter_number_seq'
      )
      const defaultNumber =
        Number(rows[0].last_value) + (rows[0].is_called ? 1 : 0)
      const competitorIds: Ulid[] = []
      withRealTransaction((tc) => ({
        query: async (...args: unknown[]) => {
          if (
            competitorIds.length === 0 &&
            sqlText(args).includes('INSERT INTO nths_groups')
          ) {
            const [name, key] = competitorFor(defaultNumber)
            const { rows } = await client.query(
              `INSERT INTO nths_groups (id, invite_code, name, key)
               VALUES (generate_ulid(), 'RACE01', $1, $2) RETURNING id`,
              [name, key]
            )
            competitorIds.push(rows[0].id)
          }
          return await tc.query(...(args as [string]))
        },
      }))

      try {
        const group = await NTHSGroupsService.foundGroup(userId)

        expect(chapterNumber(group)).toBe(defaultNumber + 1)
      } finally {
        for (const id of competitorIds) await deleteChapter(client, id)
      }
    }
  )
})

describe('foundGroup from two requests at once', () => {
  // Each request waits at its insert until the other has checked membership or
  // is stuck waiting on a lock. Without the user-row lock both pass the check
  // before either inserts; with it one request blocks and the other goes on.
  test('one coach founding twice at once ends up in one chapter', async () => {
    const userId = await createApprovedCoach(client)
    const pids: number[] = []
    const checked = [false, false]

    async function isWaitingOnLock(pid: number | undefined) {
      if (pid === undefined) return false
      const { rows } = await client.query(
        'SELECT wait_event_type FROM pg_stat_activity WHERE pid = $1',
        [pid]
      )
      return rows[0]?.wait_event_type === 'Lock'
    }

    ;[0, 1].forEach((self) => {
      withRealTransaction((tc) => ({
        query: async (...args: unknown[]) => {
          if (pids[self] === undefined) {
            const { rows } = await tc.query('SELECT pg_backend_pid() AS pid')
            pids[self] = rows[0].pid
          }
          const text = sqlText(args)
          if (text.includes('INSERT INTO nths_groups')) {
            const other = 1 - self
            await vi.waitFor(
              async () => {
                if (!checked[other] && !(await isWaitingOnLock(pids[other]))) {
                  throw new Error('the other request is still running')
                }
              },
              { timeout: 4000, interval: 20 }
            )
          }
          const result = await tc.query(...args)
          if (text.includes('member_title')) checked[self] = true
          return result
        },
      }))
    })

    const results = await Promise.allSettled([
      NTHSGroupsService.foundGroup(userId),
      NTHSGroupsService.foundGroup(userId),
    ])

    expect(results.map((r) => r.status).sort()).toEqual([
      'fulfilled',
      'rejected',
    ])
    const rejected = results.find(
      (r): r is PromiseRejectedResult => r.status === 'rejected'
    )
    expect(rejected?.reason).toBeInstanceOf(AlreadyInNTHSGroupError)
    const { rows } = await client.query(
      'SELECT count(*)::int AS count FROM nths_group_members WHERE user_id = $1',
      [userId]
    )
    expect(rows[0].count).toBe(1)
  })
})

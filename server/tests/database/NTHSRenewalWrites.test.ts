import { describe, test, expect, beforeEach, vi } from 'vitest'
import { getClient } from '../../db'
import { Ulid } from '../../models/pgUtils'
import type { NTHSTitle } from '../../constants/nths-titles'
import { COMMITMENTS } from '../../services/NTHSApplicationService'
import { insertNthsGroupAction } from '../../models/NTHSGroups/queries'
import * as FeatureFlagService from '../../services/FeatureFlagService'
import * as NTHSRenewalDatesService from '../../services/NTHSRenewalDatesService'
import * as NTHSChecklistService from '../../services/NTHSChecklistService'
import {
  acceptPresidency,
  closeDueChapter,
  nextRenewalCycle,
  type RenewalCommitments,
} from '../../services/NTHSRenewalService'
import {
  createChapter,
  createChapterMember,
  sqlText,
  withRealTransaction,
} from './seed-utils'

vi.mock(import('../../services/NTHSRenewalDatesService'))
vi.mock(import('../../services/NTHSChecklistService'))
vi.mock(import('../../services/MailService'))

const client = getClient()

const DATES = {
  nominationsOpen: '05-01',
  successorConfirmation: '08-01',
  memberStage: '09-15',
  closeDate: '09-30',
}
const SCHOOL_YEAR = '2027-07-01'
const FOUNDED_AT = '2027-02-10T15:00:00.000Z'
const CREATED_AT = new Date('2027-08-03T15:00:00.000Z')

const AUGUST = new Date('2027-08-12T15:00:00.000Z')
const SEPTEMBER = new Date('2027-09-16T15:00:00.000Z')
const OCT_1_AFTER_CLOSE = new Date('2027-10-01T13:00:00.000Z')

const ALL_COMMITMENTS: RenewalCommitments = Object.fromEntries(
  COMMITMENTS.map(({ key }) => [key, true])
)
const ACCEPT = { reason: 'renewal' as const, commitments: ALL_COMMITMENTS }

type MemberOptions = { admin?: boolean; title?: NTHSTitle }
const PRESIDENT: MemberOptions = { admin: true, title: 'President' }

async function chapter(): Promise<Ulid> {
  const groupId = await createChapter(client)
  await client.query(`UPDATE nths_groups SET created_at = $2 WHERE id = $1`, [
    groupId,
    FOUNDED_AT,
  ])
  return groupId
}

function addMember(groupId: Ulid, options: MemberOptions = {}): Promise<Ulid> {
  return createChapterMember(client, groupId, {
    ...options,
    highSchool: true,
    volunteerProfile: true,
    joinedAt: FOUNDED_AT,
  })
}

// Raw insert: the app never writes a second row for one member.
async function insertCandidateRow(groupId: Ulid, userId: Ulid): Promise<void> {
  await client.query(
    `INSERT INTO nths_group_renewal_candidates
       (nths_group_id, school_year_starts_on, user_id, created_at)
     VALUES ($1, $2, $3, $4)`,
    [groupId, SCHOOL_YEAR, userId, CREATED_AT]
  )
}

async function candidate(groupId: Ulid, userId: Ulid) {
  const { rows } = await client.query(
    `SELECT commitments
     FROM nths_group_renewal_candidates
     WHERE nths_group_id = $1 AND user_id = $2 AND school_year_starts_on = $3`,
    [groupId, userId, SCHOOL_YEAR]
  )
  return rows[0]
}

async function memberState(groupId: Ulid, userId: Ulid) {
  const { rows } = await client.query(
    `SELECT m.title, roles.name AS role
     FROM nths_group_members m
     JOIN nths_group_member_roles member_roles
       ON member_roles.nths_group_id = m.nths_group_id AND member_roles.user_id = m.user_id
     JOIN nths_group_roles roles ON roles.id = member_roles.role_id
     WHERE m.nths_group_id = $1 AND m.user_id = $2`,
    [groupId, userId]
  )
  return rows[0]
}

beforeEach(() => {
  vi.mocked(NTHSChecklistService.getChecklist).mockResolvedValue({
    spreadsheetId: 'test',
    sections: [],
  })
  vi.mocked(FeatureFlagService.isNthsChapterRenewalEnabled).mockResolvedValue(
    true
  )
  vi.mocked(
    NTHSRenewalDatesService.getNthsChapterRenewalDates
  ).mockResolvedValue(DATES)
})

describe('acceptPresidency', () => {
  test('leaves the chapter unchanged when the checklist cannot be loaded', async () => {
    const groupId = await chapter()
    await addMember(groupId, PRESIDENT)
    const caller = await addMember(groupId)
    await addMember(groupId)
    await insertNthsGroupAction(groupId, 'ATTENDED ORIENTATION', client)
    vi.mocked(NTHSChecklistService.getChecklist).mockRejectedValueOnce(
      new Error('Checklist unavailable')
    )
    withRealTransaction()

    await expect(
      acceptPresidency(caller, groupId, ACCEPT, SEPTEMBER)
    ).rejects.toThrow('Checklist unavailable')
    expect(await memberState(groupId, caller)).toEqual({
      title: null,
      role: 'member',
    })
    expect(await candidate(groupId, caller)).toBeUndefined()
  })

  test('allows the takeover if the recruitment section cannot be identified', async () => {
    const groupId = await chapter()
    await addMember(groupId, PRESIDENT)
    const caller = await addMember(groupId)
    await addMember(groupId)
    await insertNthsGroupAction(groupId, 'ATTENDED ORIENTATION', client)
    vi.mocked(NTHSChecklistService.getChecklist).mockResolvedValueOnce({
      spreadsheetId: 'test',
      sections: [],
    })
    await expect(
      acceptPresidency(caller, groupId, ACCEPT, SEPTEMBER)
    ).resolves.toMatchObject({ outcome: 'accepted' })
    expect(await memberState(groupId, caller)).toEqual({
      title: 'President',
      role: 'admin',
    })
  })

  test('stores only the program commitments', async () => {
    const groupId = await chapter()
    const president = await addMember(groupId, PRESIDENT)

    await acceptPresidency(
      president,
      groupId,
      { ...ACCEPT, commitments: { ...ALL_COMMITMENTS, extra: true } },
      AUGUST
    )

    expect((await candidate(groupId, president)).commitments).toEqual(
      ALL_COMMITMENTS
    )
  })
})

test('the database allows one candidate row per chapter, school year and member', async () => {
  const groupId = await chapter()
  const member = await addMember(groupId)
  await insertCandidateRow(groupId, member)

  await expect(insertCandidateRow(groupId, member)).rejects.toMatchObject({
    constraint: 'nths_group_renewal_candidates_group_school_year_user_key',
  })
})

describe('chapter lock', () => {
  const LOCK_STATEMENT = /FOR\s+(NO\s+KEY\s+)?UPDATE/i

  async function probeChapterLock(groupId: Ulid): Promise<string | undefined> {
    const other = await globalThis.__TEST_DB_CLIENT__.connect()
    try {
      await other.query(`SET lock_timeout = '200ms'`)
      // FOR SHARE is the join path's mode; only a stronger lock blocks it.
      await other.query(`SELECT id FROM nths_groups WHERE id = $1 FOR SHARE`, [
        groupId,
      ])
    } catch (err) {
      return (err as { code?: string }).code
    } finally {
      await other.query(`RESET lock_timeout`)
      other.release()
    }
  }

  test.each<[string, (groupId: Ulid) => Promise<() => Promise<unknown>>]>([
    [
      'acceptPresidency',
      async (groupId) => {
        const president = await addMember(groupId, PRESIDENT)
        return () => acceptPresidency(president, groupId, ACCEPT, AUGUST)
      },
    ],
    [
      'acceptPresidency to step up',
      async (groupId) => {
        const member = await addMember(groupId)
        return () =>
          acceptPresidency(
            member,
            groupId,
            { ...ACCEPT, reason: 'step-up' },
            AUGUST
          )
      },
    ],
    [
      'closeDueChapter',
      async (groupId) => {
        await addMember(groupId, PRESIDENT)
        return () =>
          closeDueChapter(
            groupId,
            nextRenewalCycle(DATES, AUGUST),
            OCT_1_AFTER_CLOSE
          )
      },
    ],
  ])(
    '%s locks the chapter row before its first read',
    async (_label, arrange) => {
      const groupId = await chapter()
      const act = await arrange(groupId)
      let lockErrorCode: string | undefined
      let probed = false

      withRealTransaction((tc) => ({
        query: async (...args: unknown[]) => {
          const sql = sqlText(args)
          if (
            !probed &&
            !LOCK_STATEMENT.test(sql) &&
            /\b(FROM|INTO|UPDATE)\b/i.test(sql)
          ) {
            probed = true
            lockErrorCode = await probeChapterLock(groupId)
          }
          return tc.query(...args)
        },
      }))

      await act()

      expect(probed).toBe(true)
      // 55P03 is lock_not_available
      expect(lockErrorCode).toBe('55P03')
    }
  )
})

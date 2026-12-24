import { Job } from 'bull'
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  test,
  vi,
} from 'vitest'
import * as PgClient from '../../db'
import { getClient } from '../../db'
import { Ulid } from '../../models/pgUtils'
import {
  ChapterMemberOptions,
  createChapter,
  createChapterMember,
  createTestUser,
  sqlText,
  withRealTransaction,
} from './seed-utils'
import * as VolunteerRepo from '../../models/Volunteer'
import * as UserRepo from '../../models/User'
import * as NTHSGroupsRepo from '../../models/NTHSGroups'
import * as NTHSGroupsService from '../../services/NTHSGroupsService'
import * as MailService from '../../services/MailService'
import { InputError, NTHSChapterClosedError } from '../../models/Errors'
import checkChapterStatus, {
  UpdateNTHSChapterStatusJobData,
} from '../../worker/jobs/updateNTHSChapterStatusForImpactPath'

const client = getClient()

// Anywhere inside the 2026-27 school year, starting 2026-07-01.
const NOW = new Date('2026-11-15T00:00:00.000Z')
const YEAR_STARTS_AT = '2026-07-01T00:00:00.000Z'

let subjectId: number
let defaultStudentId: Ulid

function addMember(
  groupId: Ulid,
  options: ChapterMemberOptions = {}
): Promise<Ulid> {
  return createChapterMember(client, groupId, {
    volunteerProfile: true,
    joinedAt: YEAR_STARTS_AT,
    ...options,
  })
}

type AddSessionOptions = {
  volunteerJoinedAt: string
  timeTutoredMs?: number
  ended?: boolean
  studentId?: Ulid
}

const DEFAULT_SESSION_LENGTH_MS = 2_700_000 // 45 minutes

async function addSession(
  volunteerId: Ulid,
  options: AddSessionOptions
): Promise<void> {
  const ended = options.ended ?? true
  await client.query(
    `INSERT INTO sessions (id, student_id, volunteer_id, subject_id, volunteer_joined_at, ended_at, time_tutored)
     VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6)`,
    [
      options.studentId ?? defaultStudentId,
      volunteerId,
      subjectId,
      options.volunteerJoinedAt,
      ended
        ? new Date(
            new Date(options.volunteerJoinedAt).getTime() +
              DEFAULT_SESSION_LENGTH_MS
          ).toISOString()
        : null,
      options.timeTutoredMs ?? DEFAULT_SESSION_LENGTH_MS,
    ]
  )
}

async function getActionNames(groupId: Ulid): Promise<string[]> {
  const { rows } = await client.query(
    `SELECT actions.name AS action_name
     FROM nths_group_actions nga
     JOIN nths_actions actions ON actions.id = nga.nths_action_id
     WHERE nga.nths_group_id = $1
     ORDER BY nga.id`,
    [groupId]
  )
  return rows.map((row) => row.action_name)
}

beforeAll(async () => {
  subjectId = (
    await client.query(`SELECT id FROM subjects ORDER BY id LIMIT 1`)
  ).rows[0].id
  const student = await createTestUser(client)
  defaultStudentId = student.id
})

function closeFromOtherConnection(groupId: Ulid) {
  return errorCodeFromOtherConnection(
    `UPDATE nths_groups SET closed_at = now() WHERE id = $1`,
    groupId
  )
}

async function errorCodeFromOtherConnection(
  sql: string,
  groupId: Ulid
): Promise<string | undefined> {
  const other = await globalThis.__TEST_DB_CLIENT__.connect()
  try {
    await other.query(`SET lock_timeout = '200ms'`)
    await other.query(sql, [groupId])
  } catch (err) {
    return (err as { code?: string }).code
  } finally {
    try {
      await other.query('RESET lock_timeout')
    } finally {
      other.release()
    }
  }
}

describe('getChapterImpact', () => {
  test('the school year starts July 1, inclusive', async () => {
    const groupId = await createChapter(client)
    const memberId = await addMember(groupId, {
      joinedAt: '2026-01-01T00:00:00.000Z',
    })
    const otherStudent = await createTestUser(client)
    await addSession(memberId, {
      volunteerJoinedAt: '2026-06-30T00:00:00.000Z',
      studentId: otherStudent.id,
    })
    await addSession(memberId, { volunteerJoinedAt: YEAR_STARTS_AT })

    const impact = await NTHSGroupsService.getChapterImpact(groupId, NOW)

    expect(impact.schoolYearToDate).toMatchObject({
      sessionsCompleted: 1,
      hoursTutored: 0.75,
      studentsHelped: 1,
    })
    expect(impact.allTime).toEqual({
      sessionsCompleted: 2,
      hoursTutored: 1.5,
      studentsHelped: 2,
    })
  })

  test('keeps the hours tutored before the chapter closed', async () => {
    const groupId = await createChapter(client)
    const memberId = await addMember(groupId)
    await addSession(memberId, { volunteerJoinedAt: YEAR_STARTS_AT })
    withRealTransaction()

    await NTHSGroupsService.closeChapter(groupId)

    const impact = await NTHSGroupsService.getChapterImpact(groupId, NOW)
    expect(impact.schoolYearToDate.hoursTutored).toBe(0.75)
  })

  test('counts distinct students helped rather than sessions', async () => {
    const groupId = await createChapter(client)
    const memberId = await addMember(groupId)
    const otherStudent = await createTestUser(client)
    await addSession(memberId, {
      volunteerJoinedAt: '2026-10-01T00:00:00.000Z',
    })
    await addSession(memberId, {
      volunteerJoinedAt: '2026-10-02T00:00:00.000Z',
    })
    await addSession(memberId, {
      volunteerJoinedAt: '2026-10-03T00:00:00.000Z',
      studentId: otherStudent.id,
    })

    const impact = await NTHSGroupsService.getChapterImpact(groupId, NOW)

    expect(impact.schoolYearToDate.sessionsCompleted).toBe(3)
    expect(impact.schoolYearToDate.studentsHelped).toBe(2)
  })

  test.each([
    [61_000, 0.02],
    [3_600_000, 1],
    // Exact half-hundredths round up.
    [90_000, 0.03],
  ])('reports %i ms as %f hours', async (timeTutoredMs, hours) => {
    const groupId = await createChapter(client)
    const memberId = await addMember(groupId)
    await addSession(memberId, {
      volunteerJoinedAt: '2026-10-01T00:00:00.000Z',
      timeTutoredMs,
    })

    const impact = await NTHSGroupsService.getChapterImpact(groupId, NOW)

    expect(impact.schoolYearToDate.hoursTutored).toBe(hours)
    expect(impact.allTime.hoursTutored).toBe(hours)
  })

  test.each([
    ['a test_user member', { testUser: true }, 0, 0],
    ['a banned member', { banType: 'complete' }, 1, 1],
    ['a deleted member', { deleted: true }, 1, 0],
    // users.deactivated is the Profile "stop notifications" toggle, not
    // account closure: a deactivated member still tutors and still counts.
    ['a deactivated member', { deactivated: true }, 1, 1],
    // Departed: the session still counts toward the chapter total, but a
    // member who has left never counts as currently tutoring.
    ['a departed member', { deactivatedAt: '2026-10-15T00:00:00.000Z' }, 1, 0],
    ['a member not onboarded', { onboarded: false }, 1, 0],
    ['a member not approved', { approved: false }, 1, 0],
  ] as const)(
    '%s counts sessionsCompleted and membersTutoring correctly',
    async (_label, options, sessionsCompleted, membersTutoring) => {
      const groupId = await createChapter(client)
      const memberId = await addMember(groupId, options)
      await addSession(memberId, {
        volunteerJoinedAt: '2026-10-01T00:00:00.000Z',
      })

      const impact = await NTHSGroupsService.getChapterImpact(groupId, NOW)

      expect(impact.schoolYearToDate.sessionsCompleted).toBe(sessionsCompleted)
      expect(impact.schoolYearToDate.membersTutoring).toBe(membersTutoring)
    }
  )

  test('counts each tutoring member once, and only for this school year', async () => {
    const groupId = await createChapter(client)
    const busyId = await addMember(groupId, {
      joinedAt: '2026-01-01T00:00:00.000Z',
    })
    const lastYearOnlyId = await addMember(groupId, {
      joinedAt: '2026-01-01T00:00:00.000Z',
    })
    await addMember(groupId)
    await addSession(busyId, { volunteerJoinedAt: '2026-10-01T00:00:00.000Z' })
    await addSession(busyId, { volunteerJoinedAt: '2026-10-02T00:00:00.000Z' })
    await addSession(lastYearOnlyId, {
      volunteerJoinedAt: '2026-06-01T00:00:00.000Z',
    })

    const impact = await NTHSGroupsService.getChapterImpact(groupId, NOW)

    expect(impact.schoolYearToDate.membersTutoring).toBe(1)
  })

  test.each([
    ['an OFFICIAL row then a later PENDING row', ['OFFICIAL', 'PENDING'], true],
    ['only PENDING rows', ['PENDING'], false],
  ] as const)(
    'hasOfficialStatus with %s is %s',
    async (_label, statuses, expected) => {
      const otherGroupId = await createChapter(client)
      await NTHSGroupsService.insertNthsChapterStatus(otherGroupId, 'OFFICIAL')
      const groupId = await createChapter(client)
      for (const status of statuses) {
        await NTHSGroupsService.insertNthsChapterStatus(groupId, status)
      }

      const { hasOfficialStatus } = await NTHSGroupsRepo.getNthsChapterImpact(
        groupId,
        new Date(YEAR_STARTS_AT),
        new Date('2027-07-01T00:00:00.000Z')
      )

      expect(hasOfficialStatus).toBe(expected)
    }
  )
})

describe('updateGroupMember', () => {
  test('writes the role and title in a transaction it starts itself', async () => {
    const groupId = await createChapter(client)
    await addMember(groupId, { admin: true })
    const memberId = await addMember(groupId)
    vi.mocked(PgClient).runInTransaction.mockClear()

    await NTHSGroupsService.updateGroupMember(memberId, groupId, {
      role: 'admin',
      title: 'President',
    })

    // A client passed in is used as-is with no BEGIN, so the writes would commit one by one.
    expect(vi.mocked(PgClient).runInTransaction.mock.calls).toEqual([
      [expect.any(Function)],
    ])
    const { rows } = await client.query(
      `SELECT m.title, roles.name AS role_name FROM nths_group_members m
       JOIN nths_group_member_roles member_roles
         ON member_roles.nths_group_id = m.nths_group_id AND member_roles.user_id = m.user_id
       JOIN nths_group_roles roles ON roles.id = member_roles.role_id
       WHERE m.nths_group_id = $1 AND m.user_id = $2`,
      [groupId, memberId]
    )
    expect(rows[0]).toEqual({ title: 'President', role_name: 'admin' })
  })
})

describe('updateGroupName reserved names', () => {
  const groupIds: Ulid[] = []

  async function chapterNamed(currentName: string) {
    const groupId = await createChapter(client)
    groupIds.push(groupId)
    // A reserved current name can't be set through the service.
    await client.query('UPDATE nths_groups SET name = $2 WHERE id = $1', [
      groupId,
      currentName,
    ])
    return groupId
  }

  afterEach(async () => {
    for (const groupId of groupIds.splice(0)) {
      await client.query(
        'DELETE FROM nths_group_actions WHERE nths_group_id = $1',
        [groupId]
      )
      await client.query('DELETE FROM nths_groups WHERE id = $1', [groupId])
    }
  })

  test.each([
    ['a default-style name', 'Lincoln', 'NTHS Chapter 500'],
    ['another capitalization', 'Lincoln', 'nths chapter 500'],
    ['two spaces', 'Lincoln', 'NTHS  Chapter 500'],
    ['surrounding spaces', 'Lincoln', ' NTHS Chapter 500 '],
    ['a leading zero', 'Lincoln', 'NTHS Chapter 0500'],
    ['another default number', 'NTHS Chapter 9012', 'NTHS Chapter 9013'],
    ['the same number in new casing', 'NTHS Chapter 9012', 'nths chapter 9012'],
  ])('refuses %s', async (_label, currentName, newName) => {
    const groupId = await chapterNamed(currentName)

    await expect(
      NTHSGroupsService.updateGroupName(groupId, newName)
    ).rejects.toBeInstanceOf(InputError)

    const group = await NTHSGroupsService.getNTHSGroupByID(groupId, client)
    expect(group?.name).toBe(currentName)
  })

  test.each([
    ['a dash', 'Lincoln', 'NTHS Chapter - 500'],
    ['a suffix', 'Lincoln', 'NTHS Chapter 500 Lincoln'],
    ['a prefix', 'Lincoln', 'Lincoln NTHS Chapter 5'],
    ['no number', 'Lincoln', 'NTHS Chapter'],
    ['the current name unchanged', 'NTHS Chapter 9012', 'NTHS Chapter 9012'],
  ])('allows %s', async (_label, currentName, newName) => {
    const groupId = await chapterNamed(currentName)

    await expect(
      NTHSGroupsService.updateGroupName(groupId, newName)
    ).resolves.toMatchObject({ name: newName })
  })

  test('the refusal suggests the typed number without leading zeros', async () => {
    const groupId = await createChapter(client)

    await expect(
      NTHSGroupsService.updateGroupName(groupId, 'NTHS Chapter 0500')
    ).rejects.toThrow('"NTHS Chapter - 500"')
  })

  test('the refusal keeps every digit of a long number', async () => {
    const groupId = await createChapter(client)

    await expect(
      NTHSGroupsService.updateGroupName(
        groupId,
        'NTHS Chapter 000012345678901234567890'
      )
    ).rejects.toThrow('"NTHS Chapter - 12345678901234567890"')
  })
})

describe('getChapterRoster', () => {
  test('reports a member without a coach profile as untrained and unapproved', async () => {
    const groupId = await createChapter(client)
    await addMember(groupId, { volunteerProfile: false })

    const roster = await NTHSGroupsService.getChapterRoster(groupId, NOW)

    expect(roster.members).toMatchObject([
      { trainingComplete: false, safetyApproved: false },
    ])
  })

  test('counts this year and all time per member, reports last active with no year bound, and leaves it unset for a member who never tutored', async () => {
    const groupId = await createChapter(client)
    const memberId = await addMember(groupId, {
      joinedAt: '2026-01-01T00:00:00.000Z',
    })
    await addSession(memberId, {
      volunteerJoinedAt: '2026-06-20T00:00:00.000Z',
    })
    await addSession(memberId, {
      volunteerJoinedAt: '2026-09-01T00:00:00.000Z',
    })
    await addSession(memberId, {
      volunteerJoinedAt: '2026-10-05T00:00:00.000Z',
    })
    await addSession(memberId, {
      volunteerJoinedAt: '2026-10-06T00:00:00.000Z',
      timeTutoredMs: 30_000,
    })
    const neverTutoredId = await addMember(groupId)

    const roster = await NTHSGroupsService.getChapterRoster(groupId, NOW)
    const byId = Object.fromEntries(roster.members.map((m) => [m.userId, m]))

    expect(byId[memberId].sessionsThisYear).toBe(2)
    expect(byId[memberId].hoursThisYear).toBe(1.5)
    expect(byId[memberId].periodSessions.thisSchoolYear).toBe(2)
    expect(byId[memberId].periodHours.thisSchoolYear).toBe(1.5)
    expect(byId[memberId].periodHours.allTime).toBe(2.25)
    expect(byId[memberId].periodSessions.allTime).toBe(3)
    expect(byId[memberId].lastActiveAt?.toISOString()).toBe(
      '2026-10-05T00:00:00.000Z'
    )
    expect(byId[neverTutoredId].sessionsThisYear).toBe(0)
    expect(byId[neverTutoredId].hoursThisYear).toBe(0)
    expect(byId[neverTutoredId].periodHours.allTime).toBe(0)
    expect(byId[neverTutoredId].periodSessions.allTime).toBe(0)
    expect(byId[neverTutoredId].lastActiveAt).toBeUndefined()
  })
  test('lists the active subjects a member is certified for, alphabetical, with computed and muted ones included and retired ones left out', async () => {
    const groupId = await createChapter(client)
    const memberId = await addMember(groupId)
    const noneId = await addMember(groupId)
    for (const quiz of [
      'precalculus',
      'calculusBC',
      'usHistory',
      'applications',
    ]) {
      await VolunteerRepo.addVolunteerCertification(memberId, quiz, client)
    }
    await UserRepo.updateSubjectAlerts(memberId, ['precalculus'], client)

    // Integrated Math Three also needs statistics, which the member lacks.
    const roster = await NTHSGroupsService.getChapterRoster(groupId, NOW)
    const byId = Object.fromEntries(roster.members.map((m) => [m.userId, m]))

    expect(byId[memberId].subjects).toEqual([
      'AP U.S. History',
      'Applications',
      'Integrated Math Four',
      'Precalculus',
      'U.S. History',
    ])
    expect(byId[noneId].subjects).toEqual([])
  })

  test('counts a student tutored twice once, and skips sessions outside the school year', async () => {
    const groupId = await createChapter(client)
    const memberId = await addMember(groupId, {
      joinedAt: '2026-06-01T00:00:00.000Z',
    })
    const otherStudent = (await createTestUser(client)).id
    const lastYearStudent = (await createTestUser(client)).id
    await addSession(memberId, {
      volunteerJoinedAt: '2026-10-01T00:00:00.000Z',
    })
    await addSession(memberId, {
      volunteerJoinedAt: '2026-10-02T00:00:00.000Z',
    })
    await addSession(memberId, {
      volunteerJoinedAt: '2026-10-03T00:00:00.000Z',
      studentId: otherStudent,
    })
    await addSession(memberId, {
      volunteerJoinedAt: '2026-06-20T00:00:00.000Z',
      studentId: lastYearStudent,
    })

    const roster = await NTHSGroupsService.getChapterRoster(groupId, NOW)

    expect(roster.members[0].studentsHelpedThisYear).toBe(2)
  })
})

// NOW is Sunday 2026-11-15T00:00Z. Starts as a browser in New York sends them:
// EST from Nov 1, so Monday Nov 9 00:00 local is 05:00Z, and Nov 1 00:00 local is
// still EDT, 04:00Z.
const NEW_YORK_STARTS = {
  weekStartsAt: new Date('2026-11-09T05:00:00.000Z'),
  lastTwoWeeksStartsAt: new Date('2026-11-02T05:00:00.000Z'),
  monthStartsAt: new Date('2026-11-01T04:00:00.000Z'),
}

describe('getChapterRoster periodHours', () => {
  test('counts each period from its start, inclusive', async () => {
    const groupId = await createChapter(client)
    const memberId = await addMember(groupId)
    for (const volunteerJoinedAt of [
      '2026-11-01T03:59:59.999Z',
      '2026-11-01T04:00:00.000Z',
      '2026-11-02T05:00:00.000Z',
      '2026-11-09T04:59:59.999Z',
      '2026-11-09T05:00:00.000Z',
      '2026-11-14T23:59:59.999Z',
    ]) {
      await addSession(memberId, { volunteerJoinedAt })
    }

    const roster = await NTHSGroupsService.getChapterRoster(
      groupId,
      NOW,
      NEW_YORK_STARTS
    )

    expect(roster.members[0].periodHours).toEqual({
      thisWeek: 1.5,
      lastTwoWeeks: 3,
      thisMonth: 3.75,
      thisSchoolYear: 4.5,
      allTime: 4.5,
    })
    expect(roster.members[0].periodSessions).toEqual({
      thisWeek: 2,
      lastTwoWeeks: 4,
      thisMonth: 5,
      thisSchoolYear: 6,
      allTime: 6,
    })
    expect(roster.members[0].hoursThisYear).toBe(4.5)
  })
})

describe('getChapterRoster range counts', () => {
  test('counts only sessions in the range that start after the member joined', async () => {
    const groupId = await createChapter(client)
    const memberId = await addMember(groupId, {
      joinedAt: '2026-11-05T00:00:00.000Z',
    })
    for (const volunteerJoinedAt of [
      '2026-11-03T12:00:00.000Z',
      '2026-11-07T12:00:00.000Z',
      '2026-11-12T12:00:00.000Z',
    ]) {
      await addSession(memberId, { volunteerJoinedAt })
    }

    const roster = await NTHSGroupsService.getChapterRoster(
      groupId,
      NOW,
      undefined,
      {
        range: {
          startsAt: new Date('2026-11-01T00:00:00.000Z'),
          endsAt: new Date('2026-11-10T00:00:00.000Z'),
        },
      }
    )

    expect(roster.members[0].rangeHours).toBe(0.75)
    expect(roster.members[0].rangeSessions).toBe(1)
  })

  test('counts a session at the range start and leaves out one at the range end', async () => {
    const groupId = await createChapter(client)
    const memberId = await addMember(groupId, {
      joinedAt: '2026-11-01T00:00:00.000Z',
    })
    for (const volunteerJoinedAt of [
      '2026-11-05T00:00:00.000Z',
      '2026-11-10T00:00:00.000Z',
    ]) {
      await addSession(memberId, { volunteerJoinedAt })
    }

    const roster = await NTHSGroupsService.getChapterRoster(
      groupId,
      NOW,
      undefined,
      {
        range: {
          startsAt: new Date('2026-11-05T00:00:00.000Z'),
          endsAt: new Date('2026-11-10T00:00:00.000Z'),
        },
      }
    )

    expect(roster.members[0].rangeSessions).toBe(1)
  })

  test('reports zero when no range is sent', async () => {
    const groupId = await createChapter(client)
    const memberId = await addMember(groupId)
    await addSession(memberId, {
      volunteerJoinedAt: '2026-11-07T12:00:00.000Z',
    })

    const roster = await NTHSGroupsService.getChapterRoster(groupId, NOW)

    expect(roster.members[0].rangeHours).toBe(0)
    expect(roster.members[0].rangeSessions).toBe(0)
  })
})

// nths_groups.sql repeats the counted-session predicate in each query, so each reader gets the same fixture.
describe('the counted-session rule, across every reader', () => {
  type CountedSessionReader = (
    groupId: Ulid,
    memberId: Ulid
  ) => Promise<{ sessions?: number; hours: number }>

  async function buildActiveMemberFixture(): Promise<{
    groupId: Ulid
    memberId: Ulid
  }> {
    const groupId = await createChapter(client)
    const memberId = await addMember(groupId, {
      joinedAt: '2026-11-05T00:00:00.000Z',
    })
    // Valid: ended, over the minimum, after joining.
    await addSession(memberId, {
      volunteerJoinedAt: '2026-11-08T00:00:00.000Z',
    })
    // Exactly at joining, which counts (`>=`, not `>`).
    await addSession(memberId, {
      volunteerJoinedAt: '2026-11-05T00:00:00.000Z',
    })
    // Never ended.
    await addSession(memberId, {
      volunteerJoinedAt: '2026-11-09T00:00:00.000Z',
      ended: false,
    })
    // At the minSessionLength floor, not over it.
    await addSession(memberId, {
      volunteerJoinedAt: '2026-11-09T00:00:00.000Z',
      timeTutoredMs: 60_000,
    })
    // Before joining.
    await addSession(memberId, {
      volunteerJoinedAt: '2026-11-04T23:59:59.999Z',
    })
    const testStudent = await createTestUser(client)
    await client.query(`UPDATE users SET test_user = TRUE WHERE id = $1`, [
      testStudent.id,
    ])
    await addSession(memberId, {
      volunteerJoinedAt: '2026-11-08T00:00:00.000Z',
      studentId: testStudent.id,
    })
    return { groupId, memberId }
  }

  const readers: [string, CountedSessionReader][] = [
    [
      'chapter schoolYearToDate',
      async (groupId) => {
        const impact = await NTHSGroupsService.getChapterImpact(groupId, NOW)
        return {
          sessions: impact.schoolYearToDate.sessionsCompleted,
          hours: impact.schoolYearToDate.hoursTutored,
        }
      },
    ],
    [
      'roster hoursThisYear',
      async (groupId, memberId) => {
        const roster = await NTHSGroupsService.getChapterRoster(groupId, NOW)
        const member = roster.members.find((m) => m.userId === memberId)
        return {
          sessions: member?.sessionsThisYear,
          hours: member?.hoursThisYear ?? -1,
        }
      },
    ],
    [
      'roster allTime periodHours and periodSessions',
      async (groupId, memberId) => {
        const roster = await NTHSGroupsService.getChapterRoster(groupId, NOW)
        const member = roster.members.find((m) => m.userId === memberId)
        return {
          sessions: member?.periodSessions.allTime,
          hours: member?.periodHours.allTime ?? -1,
        }
      },
    ],
  ]

  test.each(readers)(
    '%s counts only the ended, long-enough sessions on or after joining with a real student',
    async (_label, read) => {
      const { groupId, memberId } = await buildActiveMemberFixture()

      const result = await read(groupId, memberId)

      if (result.sessions !== undefined) expect(result.sessions).toBe(2)
      expect(result.hours).toBe(1.5)
    }
  )

  test('chapter schoolYearToDate stops counting at the moment the member left', async () => {
    const groupId = await createChapter(client)
    const departedId = await addMember(groupId, {
      deactivatedAt: '2026-11-10T00:00:00.000Z',
    })
    await addSession(departedId, {
      volunteerJoinedAt: '2026-11-09T23:59:59.999Z',
    })
    await addSession(departedId, {
      volunteerJoinedAt: '2026-11-10T00:00:00.000Z',
      timeTutoredMs: 5_400_000,
    })

    const impact = await NTHSGroupsService.getChapterImpact(groupId, NOW)
    expect(impact.schoolYearToDate.hoursTutored).toBe(0.75)
  })
})

// Every chapter route guard relies on this to reject a departed member, whose
// nths_group_member_roles row stays behind when they leave.
describe('getNTHSWelcomeEmailContext', () => {
  test('chooses the most recently appointed active president', async () => {
    const groupId = await createChapter(client)
    await client.query('UPDATE nths_groups SET name = $2 WHERE id = $1', [
      groupId,
      'Oak Chapter',
    ])
    const memberId = await addMember(groupId)
    const olderPresident = await addMember(groupId, {
      title: 'President',
      admin: true,
    })
    const newerPresident = await addMember(groupId, {
      title: 'President',
      admin: true,
    })
    const departedPresident = await addMember(groupId, {
      title: 'President',
      admin: true,
      deactivatedAt: '2026-10-01',
    })
    await client.query('UPDATE users SET first_name = $2 WHERE id = $1', [
      olderPresident,
      'Older',
    ])
    await client.query('UPDATE users SET first_name = $2 WHERE id = $1', [
      newerPresident,
      'Jordan',
    ])
    await client.query('UPDATE users SET first_name = $2 WHERE id = $1', [
      departedPresident,
      'Departed',
    ])
    await client.query(
      'UPDATE nths_group_member_title_histories SET recorded_at = $2 WHERE user_id = $1',
      [olderPresident, '2025-01-01']
    )
    await client.query(
      'UPDATE nths_group_member_title_histories SET recorded_at = $2 WHERE user_id = $1',
      [newerPresident, '2026-01-01']
    )
    await client.query(
      'UPDATE nths_group_member_title_histories SET recorded_at = $2 WHERE user_id = $1',
      [departedPresident, '2027-01-01']
    )

    expect(
      await NTHSGroupsRepo.getNTHSWelcomeEmailContext(memberId, client)
    ).toEqual({
      chapterName: 'Oak Chapter',
      presidentFirstName: 'Jordan',
    })
  })

  test('returns no president when none is active and excludes departed members', async () => {
    const groupId = await createChapter(client)
    await client.query('UPDATE nths_groups SET name = $2 WHERE id = $1', [
      groupId,
      'Maple Chapter',
    ])
    const memberId = await addMember(groupId)
    const departedId = await addMember(groupId, { deactivatedAt: '2026-10-01' })
    await addMember(groupId, {
      title: 'President',
      admin: true,
      deactivated: true,
    })
    expect(
      await NTHSGroupsRepo.getNTHSWelcomeEmailContext(memberId, client)
    ).toEqual({
      chapterName: 'Maple Chapter',
      presidentFirstName: null,
    })
    expect(
      await NTHSGroupsRepo.getNTHSWelcomeEmailContext(departedId, client)
    ).toBeUndefined()
  })
})

describe('stored member title', () => {
  test.each(['Member', 'Co-President'])(
    'the database refuses %s',
    async (title) => {
      const groupId = await createChapter(client)

      await expect(addMember(groupId, { title })).rejects.toThrow(
        /nths_group_members_title_check/
      )
    }
  )
})

describe('getActiveMemberCounts', () => {
  test('counts active members for the requested chapters only', async () => {
    const firstGroupId = await createChapter(client)
    const secondGroupId = await createChapter(client)
    const otherGroupId = await createChapter(client)
    await addMember(firstGroupId)
    await addMember(firstGroupId)
    await addMember(firstGroupId, {
      deactivatedAt: '2026-10-01T00:00:00.000Z',
    })
    await addMember(secondGroupId)
    await addMember(otherGroupId)

    const counts = await NTHSGroupsService.getActiveMemberCounts([
      firstGroupId,
      secondGroupId,
    ])
    const countsByGroupId = new Map(
      counts.map(({ groupId, membersCount }) => [
        groupId.replaceAll('-', '').toUpperCase(),
        membersCount,
      ])
    )

    expect(countsByGroupId.get(firstGroupId)).toBe(2)
    expect(countsByGroupId.get(secondGroupId)).toBe(1)
    expect(counts).toHaveLength(2)
  })

  test('returns no row for a requested chapter with no active members', async () => {
    const groupId = await createChapter(client)
    await addMember(groupId, {
      deactivatedAt: '2026-10-01T00:00:00.000Z',
    })

    await expect(
      NTHSGroupsService.getActiveMemberCounts([groupId])
    ).resolves.toEqual([])
  })
})

describe('getTutoringMemberCounts', () => {
  test('counts each active member with a qualifying session once', async () => {
    const firstGroupId = await createChapter(client)
    const secondGroupId = await createChapter(client)
    const otherGroupId = await createChapter(client)
    const firstMemberId = await addMember(firstGroupId)
    const secondMemberId = await addMember(secondGroupId)
    const otherMemberId = await addMember(otherGroupId)
    await addSession(firstMemberId, {
      volunteerJoinedAt: '2026-07-02T00:00:00.000Z',
      timeTutoredMs: 60001,
    })
    await addSession(firstMemberId, {
      volunteerJoinedAt: '2026-07-03T00:00:00.000Z',
    })
    await addSession(secondMemberId, {
      volunteerJoinedAt: '2026-07-02T00:00:00.000Z',
    })
    await addSession(otherMemberId, {
      volunteerJoinedAt: '2026-07-02T00:00:00.000Z',
    })

    const counts = await NTHSGroupsService.getTutoringMemberCounts([
      firstGroupId,
      secondGroupId,
    ])
    const countsByGroupId = new Map(
      counts.map(({ groupId, tutoringMembersCount }) => [
        groupId.replaceAll('-', '').toUpperCase(),
        tutoringMembersCount,
      ])
    )

    expect(countsByGroupId.get(firstGroupId)).toBe(1)
    expect(countsByGroupId.get(secondGroupId)).toBe(1)
    expect(counts).toHaveLength(2)
  })

  test('does not combine short sessions or count otherwise ineligible sessions', async () => {
    const groupId = await createChapter(client)
    const shortSessionMemberId = await addMember(groupId)
    const boundaryMemberId = await addMember(groupId)
    const beforeJoiningMemberId = await addMember(groupId, {
      joinedAt: '2026-07-10T00:00:00.000Z',
    })
    const unendedSessionMemberId = await addMember(groupId)
    const testStudentMemberId = await addMember(groupId)
    const departedMemberId = await addMember(groupId, {
      deactivatedAt: '2026-10-01T00:00:00.000Z',
    })
    const testStudent = await createTestUser(client)
    await client.query(`UPDATE users SET test_user = TRUE WHERE id = $1`, [
      testStudent.id,
    ])

    await addSession(shortSessionMemberId, {
      volunteerJoinedAt: '2026-07-02T00:00:00.000Z',
      timeTutoredMs: 30000,
    })
    await addSession(shortSessionMemberId, {
      volunteerJoinedAt: '2026-07-03T00:00:00.000Z',
      timeTutoredMs: 30000,
    })
    await addSession(boundaryMemberId, {
      volunteerJoinedAt: '2026-07-02T00:00:00.000Z',
      timeTutoredMs: 60000,
    })
    await addSession(beforeJoiningMemberId, {
      volunteerJoinedAt: '2026-07-09T00:00:00.000Z',
    })
    await addSession(unendedSessionMemberId, {
      volunteerJoinedAt: '2026-07-02T00:00:00.000Z',
      ended: false,
    })
    await addSession(testStudentMemberId, {
      volunteerJoinedAt: '2026-07-02T00:00:00.000Z',
      studentId: testStudent.id,
    })
    await addSession(departedMemberId, {
      volunteerJoinedAt: '2026-07-02T00:00:00.000Z',
    })

    await expect(
      NTHSGroupsService.getTutoringMemberCounts([groupId])
    ).resolves.toEqual([])
  })
})

describe('the hourly chapter status job', () => {
  const officialEmail = vi.mocked(
    MailService.sendNTHSChapterImpactPathOfficialStatusNotification
  )

  beforeEach(() => {
    officialEmail.mockClear()
    vi.useFakeTimers({ toFake: ['Date'], now: NOW })
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  const runJob = (nthsGroupId: Ulid) =>
    checkChapterStatus({
      data: { nthsGroupId },
    } as Job<UpdateNTHSChapterStatusJobData>)

  async function addTutoringMembers(groupId: Ulid, count: number) {
    for (let i = 0; i < count; i++) {
      await addSession(await addMember(groupId), {
        volunteerJoinedAt: '2026-10-01T00:00:00.000Z',
      })
    }
  }

  async function savedStatuses(groupId: Ulid) {
    const { rows } = await client.query(
      `SELECT statuses.name FROM nths_chapters_statuses saved
         JOIN nths_chapter_statuses statuses ON statuses.id = saved.nths_chapter_status_id
        WHERE saved.nths_group_id = $1 ORDER BY saved.created_at`,
      [groupId]
    )
    return rows.map(({ name }) => name)
  }

  test('saves pending once while fewer than three members have tutored', async () => {
    const groupId = await createChapter(client)
    await addTutoringMembers(groupId, 2)

    await runJob(groupId)
    await runJob(groupId)

    expect(await savedStatuses(groupId)).toEqual(['PENDING'])
    expect(officialEmail).not.toHaveBeenCalled()
  })

  test('saves official and emails the admins once when a third member tutors', async () => {
    const groupId = await createChapter(client)
    const admin = await addMember(groupId, { admin: true })
    await addTutoringMembers(groupId, 2)
    await runJob(groupId)
    await addTutoringMembers(groupId, 1)

    await runJob(groupId)
    await runJob(groupId)

    expect(await savedStatuses(groupId)).toEqual(['PENDING', 'OFFICIAL'])
    expect(officialEmail).toHaveBeenCalledTimes(1)
    const [recipients, chapterName, membersTutoring] =
      officialEmail.mock.calls[0]
    expect(recipients).toEqual([expect.objectContaining({ userId: admin })])
    expect(chapterName).toBe(
      (await NTHSGroupsService.getNTHSGroupByID(groupId))?.name
    )
    expect(membersTutoring).toBe(3)
  })

  test('never takes official away once a member who tutored has gone', async () => {
    const groupId = await createChapter(client)
    await addTutoringMembers(groupId, 2)
    const leaver = await addMember(groupId)
    await addSession(leaver, { volunteerJoinedAt: '2026-10-01T00:00:00.000Z' })
    await runJob(groupId)
    await NTHSGroupsRepo.deactivateGroupMember(leaver, groupId)

    await runJob(groupId)

    expect(await savedStatuses(groupId)).toEqual(['OFFICIAL'])
  })

  test('leaves out tutoring from last school year', async () => {
    const groupId = await createChapter(client)
    await addTutoringMembers(groupId, 2)
    const lastYear = await addMember(groupId, {
      joinedAt: '2026-01-01T00:00:00.000Z',
    })
    await addSession(lastYear, {
      volunteerJoinedAt: '2026-06-30T23:00:00.000Z',
    })

    await runJob(groupId)

    expect(await savedStatuses(groupId)).toEqual(['PENDING'])
  })

  test('saves official for a chapter with no admin to email', async () => {
    const groupId = await createChapter(client)
    await addTutoringMembers(groupId, 3)

    await runJob(groupId)

    expect(await savedStatuses(groupId)).toEqual(['OFFICIAL'])
    expect(officialEmail).not.toHaveBeenCalled()
  })
})

describe('createAction', () => {
  test('refuses a school affiliation status for a closed chapter and writes nothing', async () => {
    const groupId = await createChapter(client, '2026-10-02T00:00:00.000Z')

    await expect(
      NTHSGroupsService.createAction(
        groupId,
        'MARKED SCHOOL AFFILIATION IN PROGRESS'
      )
    ).rejects.toThrow(NTHSChapterClosedError)

    expect(await getActionNames(groupId)).toEqual([])
    const { rows } = await client.query(
      `SELECT 1 FROM nths_group_school_affiliation WHERE nths_group_id = $1`,
      [groupId]
    )
    expect(rows).toHaveLength(0)
  })

  test('makes a concurrent close wait until the action commits', async () => {
    const groupId = await createChapter(client)
    let closeErrorCode: string | undefined
    let attempted = false

    withRealTransaction((tc) => ({
      query: async (...args: unknown[]) => {
        const result = await tc.query(...args)
        if (
          !attempted &&
          /closed_at\s+FROM\s+nths_groups/.test(sqlText(args))
        ) {
          attempted = true
          closeErrorCode = await closeFromOtherConnection(groupId)
        }
        return result
      },
    }))

    await NTHSGroupsService.createAction(
      groupId,
      'MARKED SCHOOL AFFILIATION IN PROGRESS'
    )

    expect(attempted).toBe(true)
    expect(closeErrorCode).toBe('55P03')
    expect(await getActionNames(groupId)).toEqual([
      'MARKED SCHOOL AFFILIATION IN PROGRESS',
    ])
    const chapter = await client.query(
      `SELECT closed_at FROM nths_groups WHERE id = $1`,
      [groupId]
    )
    expect(chapter.rows[0].closed_at).toBeNull()
  })

  test('makes staff marking the chapter affiliated wait until the action commits', async () => {
    const groupId = await createChapter(client)
    await NTHSGroupsRepo.updateSchoolAffiliationStatus(
      'PENDING_UPCHIEVE_VERIFICATION',
      groupId,
      client
    )
    let affiliateErrorCode: string | undefined
    let attempted = false

    withRealTransaction((tc) => ({
      query: async (...args: unknown[]) => {
        const sql = sqlText(args)
        if (!attempted && /INSERT INTO nths_group_actions/.test(sql)) {
          attempted = true
          affiliateErrorCode = await errorCodeFromOtherConnection(
            `UPDATE nths_group_school_affiliation SET updated_at = now() WHERE nths_group_id = $1`,
            groupId
          )
        }
        return tc.query(...args)
      },
    }))

    await NTHSGroupsService.createAction(groupId, 'OPTED OUT')

    expect(attempted).toBe(true)
    expect(affiliateErrorCode).toBe('55P03')
  })
})

describe('joinGroupAsMemberByGroupId', () => {
  test('holds the chapter open until the join commits', async () => {
    const groupId = await createChapter(client)
    const userId = (await createTestUser(client)).id
    let closeErrorCode: string | undefined
    let attempted = false

    withRealTransaction((tc) => ({
      query: async (...args: unknown[]) => {
        const result = await tc.query(...args)
        const sql = sqlText(args)
        if (!attempted && /closed_at\s+FROM\s+nths_groups/.test(sql)) {
          attempted = true
          closeErrorCode = await closeFromOtherConnection(groupId)
        }
        return result
      },
    }))

    await NTHSGroupsService.joinGroupAsMemberByGroupId(userId, groupId)

    expect(attempted).toBe(true)
    expect(closeErrorCode).toBe('55P03')
    const members = await client.query(
      `SELECT 1 FROM nths_group_members WHERE nths_group_id = $1 AND user_id = $2`,
      [groupId, userId]
    )
    expect(members.rows).toHaveLength(1)
    const chapter = await client.query(
      `SELECT closed_at FROM nths_groups WHERE id = $1`,
      [groupId]
    )
    expect(chapter.rows[0].closed_at).toBeNull()
  })
})

describe('closeChapter', () => {
  test('makes a concurrent invite join wait, then refuses it', async () => {
    const groupId = await createChapter(client)
    const userId = (await createTestUser(client)).id
    let join: Promise<unknown> | undefined

    withRealTransaction((tc) => ({
      query: async (...args: unknown[]) => {
        const result = await tc.query(...args)
        if (!join && /SET\s+closed_at\s*=/.test(sqlText(args))) {
          join = NTHSGroupsService.joinGroupAsMemberByGroupId(
            userId,
            groupId
          ).then(
            () => 'joined',
            (err: unknown) => err
          )
          await new Promise((resolve) => setTimeout(resolve, 300))
        }
        return result
      },
    }))
    withRealTransaction()

    await NTHSGroupsService.closeChapter(groupId)

    expect(await join).toBeInstanceOf(NTHSChapterClosedError)
    const members = await client.query(
      `SELECT 1 FROM nths_group_members WHERE nths_group_id = $1`,
      [groupId]
    )
    expect(members.rows).toEqual([])
  })
})

describe('getAllNTHSGroupsChapterStatus', () => {
  test('leaves out closed chapters', async () => {
    const openId = await createChapter(client)
    const closedId = await createChapter(client, '2026-10-02T00:00:00.000Z')

    const ids = (await NTHSGroupsService.getAllNTHSGroupsChapterStatus()).map(
      (chapter) => chapter.groupId.replace(/-/g, '').toUpperCase()
    )

    expect(ids).toContain(openId)
    expect(ids).not.toContain(closedId)
  })
})

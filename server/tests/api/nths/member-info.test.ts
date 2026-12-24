import { randomUUID } from 'node:crypto'
import { Job } from 'bull'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { getClient } from '../../../db'
import { Ulid } from '../../../models/pgUtils'
import { USER_BAN_TYPES } from '../../../constants'
import { VolunteerOccupations } from '../../../models/Volunteer'
import * as MailService from '../../../services/MailService'
import updateChapterStatus, {
  UpdateNTHSChapterStatusJobData,
} from '../../../worker/jobs/updateNTHSChapterStatusForImpactPath'
import { signedInAs, signedOut } from '../app'
import { createCoach, deleteAccount, emailOf } from '../people'
import {
  addAdmin,
  addMember,
  Chapter,
  foundChapter,
  leaveChapter,
  removeMember,
  staff,
  tutored,
} from './chapters'
import { AUGUST, setToday } from './renewals'
import { setUpNthsApi } from './sheets'

beforeEach(setUpNthsApi)

afterEach(() => {
  vi.useRealTimers()
})

const ENDPOINTS = ['impact', 'roster', 'home-content', 'resources']

const MINUTE = 60_000
const DAY = 24 * 60 * MINUTE

const fromNow = (ms: number) => new Date(Date.now() + ms).toISOString()

function view(
  chapter: Chapter,
  userId: Ulid,
  endpoint: string,
  query: Record<string, string> = {}
) {
  return signedInAs(userId).get(
    `/api/nths-groups/${chapter.id}/${endpoint}`,
    query
  )
}

async function finishHighSchool(userId: Ulid) {
  await signedInAs(userId)
    .put('/api/user', { occupation: [VolunteerOccupations.UNDERGRAD_STUDENT] })
    .expect(200)
}

// Raw SQL to give contact details that can't turn up in a response by chance.
async function givePrivateDetails(userId: Ulid) {
  const lastName = `Qprivate${randomUUID()}`
  const phone = `+1555${Math.floor(1_000_000 + Math.random() * 9_000_000)}`
  await getClient().query(
    `UPDATE users SET last_name = $2, phone = $3 WHERE id = $1`,
    [userId, lastName, phone]
  )
  return [lastName, phone, await emailOf(userId)]
}

describe('who can see what a chapter shows its members', () => {
  test.each(ENDPOINTS)('%s', async (endpoint) => {
    const chapter = await foundChapter()
    const member = await addMember(chapter)
    const admin = await addAdmin(chapter)

    const formerMember = await addMember(chapter)
    await leaveChapter(chapter, formerMember).expect(204)

    const untrainedMember = await addMember(chapter, { onboarded: false })
    const unapprovedMember = await addMember(chapter, { approved: false })
    const collegeMember = await addMember(chapter)
    await finishHighSchool(collegeMember)
    const collegeAdmin = await addAdmin(chapter)
    await finishHighSchool(collegeAdmin)
    const untrainedAdmin = await addAdmin(chapter, { onboarded: false })
    const unapprovedAdmin = await addAdmin(chapter, { approved: false })

    const elsewhere = await foundChapter()
    const callers = {
      outsider: await createCoach(),
      formerMember,
      adminElsewhere: elsewhere.president,
      untrainedMember,
      unapprovedMember,
      collegeMember,
      collegeAdmin,
      untrainedAdmin,
      unapprovedAdmin,
      member,
      admin,
    }

    const url = `/api/nths-groups/${chapter.id}/${endpoint}`
    const statuses: Record<string, number> = {
      signedOut: (await signedOut.get(url)).status,
    }
    for (const [who, userId] of Object.entries(callers)) {
      statuses[who] = (await signedInAs(userId).get(url)).status
    }

    expect(statuses).toEqual({
      signedOut: 401,
      outsider: 403,
      formerMember: 403,
      adminElsewhere: 403,
      untrainedMember: 403,
      unapprovedMember: 403,
      collegeMember: 403,
      collegeAdmin: 403,
      untrainedAdmin: 200,
      unapprovedAdmin: 200,
      member: 200,
      admin: 200,
    })
  })
})

test.each(Object.values(USER_BAN_TYPES))(
  'a member with a %s ban still sees their chapter',
  async (banType) => {
    const chapter = await foundChapter()
    const member = await addMember(chapter, { banType })

    for (const endpoint of ENDPOINTS) {
      await view(chapter, member, endpoint).expect(200)
    }
  }
)

test.each(['impact', 'roster'])(
  '%s names the school year it counts',
  async (endpoint) => {
    const chapter = await foundChapter()
    setToday(AUGUST)

    const { body } = await view(chapter, chapter.president, endpoint).expect(
      200
    )

    expect(body[endpoint].schoolYear).toEqual({
      label: '2027–28',
      startsAt: '2027-07-01T00:00:00.000Z',
      endsAt: '2028-07-01T00:00:00.000Z',
    })
  }
)

describe('the member list', () => {
  test('shows every current member, banned or not, and how far they are with training', async () => {
    const chapter = await foundChapter()
    const banned = await addMember(chapter, {
      banType: USER_BAN_TYPES.COMPLETE,
    })
    const untrained = await addMember(chapter, { onboarded: false })
    const unapproved = await addMember(chapter, { approved: false })
    await leaveChapter(chapter, await addMember(chapter)).expect(204)
    const testUser = await addMember(chapter)
    await getClient().query('UPDATE users SET test_user = TRUE WHERE id = $1', [
      testUser,
    ])

    const { body } = await view(chapter, chapter.president, 'roster').expect(
      200
    )

    const row = {
      firstName: expect.any(String),
      lastInitial: expect.stringMatching(/^.$/),
      roleName: 'member',
      title: null,
      joinedAt: expect.any(String),
      trainingComplete: true,
      safetyApproved: true,
      subjects: [],
      studentsHelpedThisYear: 0,
    }
    expect(body.roster.members).toHaveLength(4)
    expect(body.roster.members).toEqual(
      expect.arrayContaining(
        [
          {
            ...row,
            userId: chapter.president,
            roleName: 'admin',
            title: 'President',
          },
          { ...row, userId: banned },
          { ...row, userId: untrained, trainingComplete: false },
          { ...row, userId: unapproved, safetyApproved: false },
        ].map((expected) => expect.objectContaining(expected))
      )
    )
  })

  test.each(['member', 'admin'])(
    'keeps email, phone and full last names out of the %s view',
    async (viewer) => {
      const chapter = await foundChapter()
      const member = await addMember(chapter)
      const hidden = [
        ...(await givePrivateDetails(chapter.president)),
        ...(await givePrivateDetails(member)),
      ]
      const userId = viewer === 'admin' ? chapter.president : member

      const { body } = await view(chapter, userId, 'roster').expect(200)

      expect(
        body.roster.members.map(
          (row: { lastInitial: string }) => row.lastInitial
        )
      ).toEqual(['Q', 'Q'])
      const sent = JSON.stringify(body)
      for (const secret of hidden) {
        expect(sent).not.toContain(secret)
      }
    }
  )

  test('shows a deleted account to admins only', async () => {
    const chapter = await foundChapter()
    const member = await addMember(chapter)
    const deleted = await addMember(chapter)
    await deleteAccount(deleted)
    const closedByUserId = async (userId: Ulid) => {
      const { body } = await view(chapter, userId, 'roster').expect(200)
      return Object.fromEntries(
        body.roster.members.map(
          (row: { userId: string; accountClosed: boolean }) => [
            row.userId,
            row.accountClosed,
          ]
        )
      )
    }

    expect(await closedByUserId(chapter.president)).toEqual({
      [chapter.president]: false,
      [member]: false,
      [deleted]: true,
    })
    expect(await closedByUserId(member)).toEqual({
      [chapter.president]: false,
      [member]: false,
    })
  })
})

describe('becoming an official chapter', () => {
  const officialEmail = vi.mocked(
    MailService.sendNTHSChapterImpactPathOfficialStatusNotification
  )

  beforeEach(() => {
    officialEmail.mockReset()
  })

  function runStatusJob(chapter: Chapter) {
    return updateChapterStatus({
      data: { nthsGroupId: chapter.id },
    } as Job<UpdateNTHSChapterStatusJobData>)
  }

  async function impactOf(chapter: Chapter) {
    const { body } = await view(chapter, chapter.president, 'impact').expect(
      200
    )
    return body.impact
  }

  async function officialChapter() {
    const chapter = await foundChapter()
    const second = await addMember(chapter)
    const third = await addMember(chapter)
    for (const userId of [chapter.president, second, third]) {
      await tutored(chapter, userId)
    }
    return { chapter, third }
  }

  test('takes three members tutoring', async () => {
    const chapter = await foundChapter()
    const second = await addMember(chapter)
    const third = await addMember(chapter)
    await tutored(chapter, chapter.president)
    await tutored(chapter, second)
    expect(await impactOf(chapter)).toMatchObject({
      schoolYearToDate: { membersTutoring: 2 },
      goals: { membersTutoring: 3, hoursTutored: 40 },
      official: false,
    })

    await tutored(chapter, third)
    expect(await impactOf(chapter)).toMatchObject({
      groupId: chapter.id,
      schoolYearToDate: {
        membersTutoring: 3,
        hoursTutored: 2.25,
        sessionsCompleted: 3,
        studentsHelped: 3,
      },
      allTime: { hoursTutored: 2.25, sessionsCompleted: 3, studentsHelped: 3 },
      official: true,
    })
  })

  test('lasts after a member goes, once the status job has recorded it', async () => {
    const { chapter, third } = await officialChapter()
    await runStatusJob(chapter)

    await removeMember(chapter, third).expect(204)

    expect(await impactOf(chapter)).toMatchObject({
      schoolYearToDate: { membersTutoring: 2 },
      official: true,
    })
  })

  async function removeAsStaff(chapter: Chapter, userId: Ulid) {
    return (await staff()).put(
      `/api/admin/nths/chapters/${chapter.id}/members/${userId}`,
      { isActive: false }
    )
  }

  test.each([
    ['is removed', removeMember],
    ['is removed by staff', removeAsStaff],
    ['leaves', leaveChapter],
  ])(
    'lasts when a member %s before the status job runs',
    async (_what, endMembership) => {
      const { chapter, third } = await officialChapter()

      const { status } = await endMembership(chapter, third)

      const { schoolYearToDate, official } = await impactOf(chapter)
      expect({
        status,
        membersTutoring: schoolYearToDate.membersTutoring,
        official,
      }).toEqual({ status: 204, membersTutoring: 2, official: true })
    }
  )

  test.each([
    ['is removed', removeMember],
    ['leaves', leaveChapter],
  ])(
    'still emails the admins once when a member %s first',
    async (_what, endMembership) => {
      const { chapter, third } = await officialChapter()

      await endMembership(chapter, third).expect(204)
      await runStatusJob(chapter)

      expect(officialEmail).toHaveBeenCalledTimes(1)
      const [recipients, , membersTutoring] = officialEmail.mock.calls[0]
      expect(recipients.map(({ email }) => email)).toEqual([
        await emailOf(chapter.president),
      ])
      expect(membersTutoring).toBe(3)
    }
  )

  test('emails the admins once when two checks run at the same moment', async () => {
    const { chapter } = await officialChapter()

    await Promise.all([runStatusJob(chapter), runStatusJob(chapter)])

    expect(officialEmail).toHaveBeenCalledTimes(1)
  })

  test.each([
    ['is removed', 'fails', removeMember],
    ['leaves', 'fails', leaveChapter],
    ['leaves', 'never finishes', leaveChapter],
  ])(
    'does not stop a member who %s when the email %s',
    async (_what, problem, endMembership) => {
      const { chapter, third } = await officialChapter()
      officialEmail.mockImplementation(() =>
        problem === 'fails'
          ? Promise.reject(new Error('SendGrid is down'))
          : new Promise(() => {})
      )

      await endMembership(chapter, third).expect(204)

      await view(chapter, third, 'impact').expect(403)
    }
  )
})

describe('the dates the member list counts from', () => {
  // Older than any week or month the server would pick itself.
  test('each date sent sets its own count', async () => {
    const chapter = await foundChapter()
    const member = await addMember(chapter)
    await tutored(chapter, member, { daysAgo: 40, minutes: 30 })
    await tutored(chapter, member, { daysAgo: 50, minutes: 60 })
    await tutored(chapter, member, { daysAgo: 60, minutes: 90 })

    const { body } = await view(chapter, chapter.president, 'roster', {
      weekStartsAt: fromNow(-45 * DAY),
      lastTwoWeeksStartsAt: fromNow(-55 * DAY),
      monthStartsAt: fromNow(-61 * DAY),
      rangeStartsAt: fromNow(-61 * DAY),
      rangeEndsAt: fromNow(-45 * DAY),
    }).expect(200)

    const row = body.roster.members.find(
      ({ userId }: { userId: string }) => userId === member
    )
    expect(row).toMatchObject({
      periodSessions: { thisWeek: 1, lastTwoWeeks: 2, thisMonth: 3 },
      periodHours: { thisWeek: 0.5, lastTwoWeeks: 1.5, thisMonth: 3 },
      rangeSessions: 2,
      rangeHours: 2.5,
      lastActiveAt: expect.any(String),
    })
  })

  test('a member who sends a range gets no range counts', async () => {
    const chapter = await foundChapter()
    const member = await addMember(chapter)
    await tutored(chapter, member, { daysAgo: 1 })

    const { body } = await view(chapter, member, 'roster', {
      rangeStartsAt: fromNow(-2 * DAY),
      rangeEndsAt: fromNow(0),
    }).expect(200)

    expect(
      body.roster.members.map(
        (row: { rangeSessions: number; rangeHours: number }) => [
          row.rangeSessions,
          row.rangeHours,
        ]
      )
    ).toEqual([
      [0, 0],
      [0, 0],
    ])
  })

  test.each([
    ['weekStartsAt', '4 minutes ahead', () => fromNow(4 * MINUTE), 200],
    ['weekStartsAt', '6 minutes ahead', () => fromNow(6 * MINUTE), 422],
    [
      'weekStartsAt',
      'just under 62 days old',
      () => fromNow(-62 * DAY + MINUTE),
      200,
    ],
    [
      'weekStartsAt',
      'just over 62 days old',
      () => fromNow(-62 * DAY - MINUTE),
      422,
    ],
    ['lastTwoWeeksStartsAt', '63 days old', () => fromNow(-63 * DAY), 422],
    ['monthStartsAt', '63 days old', () => fromNow(-63 * DAY), 422],
    ['weekStartsAt', 'that is not a date', () => 'last monday', 422],
    ['weekStartsAt', 'left blank', () => '', 422],
  ])('%s %s', async (name, _case, value, expected) => {
    const chapter = await foundChapter()
    await view(chapter, chapter.president, 'roster', {
      [name]: value(),
    }).expect(expected)
  })

  test.each([
    [
      'an end before the start',
      () => ({ rangeStartsAt: fromNow(-DAY), rangeEndsAt: fromNow(-2 * DAY) }),
    ],
    [
      'wholly in the future',
      () => ({ rangeStartsAt: fromNow(DAY), rangeEndsAt: fromNow(2 * DAY) }),
    ],
    ['only a start', () => ({ rangeStartsAt: fromNow(-DAY) })],
    ['only an end', () => ({ rangeEndsAt: fromNow(-DAY) })],
    [
      'a malformed start',
      () => ({ rangeStartsAt: 'monday', rangeEndsAt: fromNow(-DAY) }),
    ],
  ])('refuses an admin a range with %s', async (_case, range) => {
    const chapter = await foundChapter()
    await view(chapter, chapter.president, 'roster', range()).expect(422)
  })

  test.each([
    [
      'reaching past today',
      () => ({ rangeStartsAt: fromNow(-DAY), rangeEndsAt: fromNow(DAY) }),
    ],
    [
      'starting a year ago',
      () => ({ rangeStartsAt: fromNow(-365 * DAY), rangeEndsAt: fromNow(0) }),
    ],
  ])('accepts an admin a range %s', async (_case, range) => {
    const chapter = await foundChapter()
    await view(chapter, chapter.president, 'roster', range()).expect(200)
  })
})

describe('tips, links and resources from the team sheet', () => {
  const card = (title: string, forMembers?: boolean) => ({
    title,
    body: `About ${title}`,
    link: 'https://example.org/page',
    ...(forMembers === undefined ? { icon: '' } : { forMembers }),
  })

  async function read(endpoint: string, viewer: 'member' | 'admin') {
    const chapter = await foundChapter()
    const userId =
      viewer === 'admin' ? chapter.president : await addMember(chapter)
    return (await view(chapter, userId, endpoint).expect(200)).body
  }

  test('an admin gets the tips and every live link, with admin addresses', async () => {
    expect(await read('home-content', 'admin')).toEqual({
      tips: ['Meet every week'],
      links: [
        { ...card('For everyone', true), link: '/for-admins' },
        card('Admins only', false),
      ],
    })
  })

  test('a member gets no tips and only the links marked for members', async () => {
    expect(await read('home-content', 'member')).toEqual({
      tips: [],
      links: [card('For everyone', true)],
    })
  })

  const tutoring = {
    title: 'Tutoring',
    subtitle: 'Before a session',
    icon: 'book',
  }

  test('an admin gets every resource in its group', async () => {
    expect(await read('resources', 'admin')).toEqual({
      groups: [
        { ...tutoring, cards: [card('Tutor well'), card('Plan')] },
        {
          title: 'Running a chapter',
          subtitle: 'For admins',
          icon: 'flag',
          cards: [card('Run a meeting')],
        },
      ],
    })
  })

  test('a member gets only member resources and no empty group', async () => {
    expect(await read('resources', 'member')).toEqual({
      groups: [{ ...tutoring, cards: [card('Tutor well')] }],
    })
  })
})

import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { USER_BAN_TYPES } from '../../../constants'
import { isNthsChapterRenewalEnabled } from '../../../services/FeatureFlagService'
import {
  acceptPresidency,
  NTHSRenewalNotEligibleError,
} from '../../../services/NTHSRenewalService'
import { signedInAs, signedOut } from '../app'
import { createCoach, deleteAccount } from '../people'
import {
  addAdmin,
  addMember,
  checklistOf,
  leaveChapter,
  markTask,
} from './chapters'
import {
  accept,
  AFTER_CLOSE_DATE,
  AUGUST,
  chapterWithEveryone,
  EVERY_COMMITMENT,
  finishHighSchool,
  forEachPerson,
  foundRenewingChapter,
  MARCH,
  MAY,
  NEXT_AUGUST,
  promptsOf,
  renewalOf,
  SEPTEMBER,
  setToday,
  setUpRenewal,
  stateOf,
} from './renewals'

beforeEach(setUpRenewal)

afterEach(() => {
  vi.useRealTimers()
})

const NOBODY_ASKED = {
  president: 'none',
  admin: 'none',
  member: 'none',
  unclearedMember: 'none',
  unclearedPresident: 'none',
}

describe('what renewal asks each person', () => {
  test.each([
    [
      'during handoff',
      MAY,
      { ...NOBODY_ASKED, president: 'handoff-banner', admin: 'handoff-banner' },
    ],
    [
      'once confirmation opens',
      AUGUST,
      {
        ...NOBODY_ASKED,
        president: 'confirm-return',
        admin: 'confirm-reminder',
        unclearedPresident: 'president-not-cleared',
      },
    ],
    [
      'in the member stage',
      SEPTEMBER,
      {
        president: 'member-countdown',
        admin: 'member-countdown',
        member: 'member-countdown',
        unclearedMember: 'member-not-cleared',
        unclearedPresident: 'member-not-cleared',
      },
    ],
  ])('%s', async (_stage, today, expected) => {
    const { people } = await chapterWithEveryone()
    setToday(today)

    expect(await promptsOf(people)).toEqual(expected)
  })

  test("comes with the team's close and confirmation dates", async () => {
    const chapter = await foundRenewingChapter()
    setToday(AUGUST)

    expect(await renewalOf(chapter.president)).toEqual({
      prompt: 'confirm-return',
      closesOn: '2027-09-30',
      successorConfirmationOn: '2027-08-01',
    })
  })

  test('is nothing while renewal is switched off, and nobody can confirm', async () => {
    const { chapter, people } = await chapterWithEveryone()
    vi.mocked(isNthsChapterRenewalEnabled).mockResolvedValue(false)
    setToday(SEPTEMBER)

    expect(await promptsOf(people)).toEqual(NOBODY_ASKED)
    await accept(chapter, chapter.president).expect(422)
  })

  test('is nothing in a chapter founded this school year, and nobody can confirm', async () => {
    const chapter = await foundRenewingChapter('2027-07-15')
    setToday(AUGUST)

    expect((await renewalOf(chapter.president)).prompt).toBe('none')
    await accept(chapter, chapter.president).expect(422)
  })
})

describe('confirming a chapter for another year', () => {
  test.each([
    ['the president', 'president', 'once confirmation opens', AUGUST],
    ['another admin', 'admin', 'in the member stage', SEPTEMBER],
    ['a plain member', 'member', 'in the member stage', SEPTEMBER],
  ] as const)(
    '%s can (%s, %s), which makes them president and changes nobody else',
    async (_name, caller, _stage, today) => {
      const { chapter, people } = await chapterWithEveryone()
      const { memberships: before } = await stateOf(chapter, people)
      setToday(today)

      const { body } = await accept(chapter, people[caller]).expect(200)

      expect(body).toMatchObject({
        outcome: 'accepted',
        renewal: { prompt: 'none', closesOn: '2027-09-30' },
      })
      expect(await stateOf(chapter, people)).toEqual({
        memberships: {
          ...before,
          [caller]: { role: 'admin', title: 'President', current: true },
        },
        prompts: NOBODY_ASKED,
      })
    }
  )

  test('lasts into the member stage unless the confirmed president leaves', async () => {
    const { chapter, people } = await chapterWithEveryone()
    const { president, ...others } = people
    setToday(AUGUST)
    await accept(chapter, president).expect(200)

    setToday(SEPTEMBER)
    expect(await promptsOf(people)).toEqual(NOBODY_ASKED)

    await leaveChapter(chapter, president).expect(204)
    expect(await promptsOf(others)).toEqual({
      admin: 'member-countdown',
      member: 'member-countdown',
      unclearedMember: 'member-not-cleared',
      unclearedPresident: 'member-not-cleared',
    })
    await accept(chapter, others.member).expect(200)
  })

  test('is needed again once the confirmed president deletes their account', async () => {
    const chapter = await foundRenewingChapter()
    const member = await addMember(chapter)
    setToday(AUGUST)
    await accept(chapter, chapter.president).expect(200)
    await deleteAccount(chapter.president)

    expect((await renewalOf(member)).prompt).toBe('member-countdown')
  })

  test('is needed again the next year', async () => {
    const chapter = await foundRenewingChapter()
    setToday(AUGUST)
    await accept(chapter, chapter.president).expect(200)

    setToday(NEXT_AUGUST)

    expect(await renewalOf(chapter.president)).toMatchObject({
      prompt: 'confirm-return',
      closesOn: '2028-09-30',
    })
    await accept(chapter, chapter.president).expect(200)
    expect((await renewalOf(chapter.president)).prompt).toBe('none')
  })

  test('can be repeated by the confirmed president with no further effect', async () => {
    const { chapter, people } = await chapterWithEveryone()
    setToday(AUGUST)
    await accept(chapter, people.president).expect(200)
    const before = await stateOf(chapter, people)

    const { body } = await accept(chapter, people.president).expect(200)

    expect(body.outcome).toBe('accepted')
    expect(await stateOf(chapter, people)).toEqual(before)
  })

  test('is open to an admin who has not finished onboarding', async () => {
    const chapter = await foundRenewingChapter()
    const admin = await addAdmin(chapter, { onboarded: false })
    setToday(SEPTEMBER)

    expect((await renewalOf(admin)).prompt).toBe('member-countdown')
    await accept(chapter, admin).expect(200)
  })

  test.each(Object.values(USER_BAN_TYPES))(
    'is open to a member with a %s ban',
    async (banType) => {
      const chapter = await foundRenewingChapter()
      const member = await addMember(chapter, { banType })
      setToday(SEPTEMBER)

      expect((await renewalOf(member)).prompt).toBe('member-countdown')
      await accept(chapter, member).expect(200)
    }
  )

  test('changes nothing for someone who answers after the president confirmed', async () => {
    const { chapter, people } = await chapterWithEveryone()
    setToday(SEPTEMBER)
    await accept(chapter, people.president).expect(200)
    const before = await stateOf(chapter, people)

    const { body } = await accept(chapter, people.member).expect(200)

    expect(body).toMatchObject({
      outcome: 'has_president',
      renewal: { prompt: 'none' },
    })
    expect(await stateOf(chapter, people)).toEqual(before)
  })

  test.each<[string, object | null | undefined]>([
    ['nothing agreed to', undefined],
    ['null commitments', null],
    ...Object.keys(EVERY_COMMITMENT).map((commitment): [string, object] => [
      `${commitment} refused`,
      { ...EVERY_COMMITMENT, [commitment]: false },
    ]),
  ])('is refused with %s', async (_name, commitments) => {
    const chapter = await foundRenewingChapter()
    setToday(AUGUST)

    const { body } = await accept(chapter, chapter.president, {
      commitments,
    }).expect(400)

    expect(body.code).toBe('commitments_required')
    expect((await renewalOf(chapter.president)).prompt).toBe('confirm-return')
  })
})

describe('the checklist when a president takes over', () => {
  test.each([
    ['renewal', AUGUST],
    ['step-up', MARCH],
  ])(
    'keeps only the name and recruitment tasks after %s',
    async (reason, today) => {
      const chapter = await foundRenewingChapter()
      const member = await addMember(chapter)
      const thirdMember = await addMember(chapter)
      await signedInAs(chapter.president)
        .put(`/api/nths-groups/${chapter.id}`, {
          name: `Named ${chapter.inviteCode}`,
        })
        .expect(200)
      for (const task of [
        'complete-president-orientation',
        'plan-first-meeting',
        'text-five-friends-or-peers',
      ]) {
        await markTask(chapter, task, 'complete').expect(200)
      }
      await markTask(chapter, 'name-your-chapter', 'skipped').expect(200)
      const before = {
        'complete-president-orientation': 'complete',
        'name-your-chapter': 'skipped',
        'read-the-guide': 'incomplete',
        'plan-first-meeting': 'complete',
        'three-members-tutoring': 'complete',
        'text-five-friends-or-peers': 'complete',
      }
      expect(await checklistOf(chapter)).toEqual(before)
      await leaveChapter(chapter, thirdMember).expect(204)
      expect(await checklistOf(chapter)).toEqual(before)
      await finishHighSchool(chapter.president)
      setToday(today)

      await accept(chapter, member, { reason }).expect(200)

      expect(await checklistOf(chapter, member)).toEqual({
        ...before,
        'complete-president-orientation': 'incomplete',
        'plan-first-meeting': 'incomplete',
        'three-members-tutoring': 'incomplete',
      })
    }
  )

  test('stays as it was when the president confirms their own return', async () => {
    const chapter = await foundRenewingChapter()
    await markTask(chapter, 'plan-first-meeting', 'complete').expect(200)
    await signedInAs(chapter.president)
      .post(`/api/nths-groups/${chapter.id}/actions`, {
        action: 'ATTENDED ORIENTATION',
      })
      .expect(200)
    const before = await checklistOf(chapter)
    setToday(AUGUST)

    const { body } = await accept(chapter, chapter.president).expect(200)

    expect(body.groupActions).toMatchObject([
      { actionName: 'ATTENDED ORIENTATION' },
    ])
    expect(await checklistOf(chapter)).toEqual(before)
  })
})

describe('who cannot confirm a chapter', () => {
  const EVERYONE_REFUSED = {
    president: 422,
    admin: 422,
    member: 422,
    unclearedMember: 422,
    unclearedPresident: 422,
  }

  test.each<[string, string, Record<string, number>]>([
    ['during handoff', MAY, EVERYONE_REFUSED],
    [
      'once confirmation opens',
      AUGUST,
      {
        admin: 422,
        member: 422,
        unclearedMember: 422,
        unclearedPresident: 403,
      },
    ],
    [
      'in the member stage',
      SEPTEMBER,
      { unclearedMember: 403, unclearedPresident: 403 },
    ],
    ['after the close date', AFTER_CLOSE_DATE, EVERYONE_REFUSED],
  ])('%s', async (_stage, today, expected) => {
    const { chapter, people } = await chapterWithEveryone()
    setToday(today)
    const before = await stateOf(chapter, people)
    const callers = Object.fromEntries(
      Object.entries(people).filter(([name]) => name in expected)
    )

    const statuses = await forEachPerson(
      callers,
      async (userId) => (await accept(chapter, userId)).status
    )

    expect(statuses).toEqual(expected)
    expect(await stateOf(chapter, people)).toEqual(before)
  })

  test('anyone who is not in the chapter now', async () => {
    const { chapter, people } = await chapterWithEveryone()
    const formerMember = await addMember(chapter)
    await leaveChapter(chapter, formerMember).expect(204)
    const { president: adminElsewhere } = await foundRenewingChapter()
    const outsider = await createCoach()
    setToday(SEPTEMBER)
    const before = await stateOf(chapter, people)

    await signedOut
      .post(`/api/nths-groups/${chapter.id}/renewal/accept`, {
        commitments: EVERY_COMMITMENT,
      })
      .expect(401)
    const statuses = await forEachPerson(
      { formerMember, adminElsewhere, outsider },
      async (userId) => (await accept(chapter, userId)).status
    )

    expect(statuses).toEqual({
      formerMember: 403,
      adminElsewhere: 403,
      outsider: 403,
    })
    expect(await stateOf(chapter, people)).toEqual(before)
  })
})

// The route turns away anyone who has already left, so this calls the service to
// stand in for a member who leaves after that check.
test.each([
  ['answering renewal', 'renewal', SEPTEMBER],
  ['stepping up', 'step-up', MAY],
] as const)(
  'a member who leaves mid-request is refused: %s',
  async (_what, reason, today) => {
    const chapter = await foundRenewingChapter()
    const stays = await addMember(chapter)
    await leaveChapter(chapter, chapter.president).expect(204)
    setToday(today)
    const { prompt } = await renewalOf(stays)

    await expect(
      acceptPresidency(
        chapter.president,
        chapter.id,
        { reason, commitments: EVERY_COMMITMENT },
        new Date(today)
      )
    ).rejects.toThrow(NTHSRenewalNotEligibleError)

    expect(prompt).not.toBe('none')
    expect((await renewalOf(stays)).prompt).toBe(prompt)
  }
)

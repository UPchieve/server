import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { isNthsChapterRenewalEnabled } from '../../../services/FeatureFlagService'
import { signedOut } from '../app'
import { createCoach } from '../people'
import { addMember, leaveChapter } from './chapters'
import {
  accept,
  AFTER_CLOSE_DATE,
  AUGUST,
  chapterWithEveryone,
  EVERY_COMMITMENT,
  forEachPerson,
  foundRenewingChapter,
  MAY,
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

  test.each([
    ['nothing agreed to', undefined],
    [
      'one commitment refused',
      { ...EVERY_COMMITMENT, commitWeeklyHours: false },
    ],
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

import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import config from '../../../config'
import { USER_BAN_TYPES } from '../../../constants'
import { Ulid } from '../../../models/pgUtils'
import { isNthsChapterRenewalEnabled } from '../../../services/FeatureFlagService'
import * as MailService from '../../../services/MailService'
import QueueService from '../../../services/QueueService'
import { overrideConfig } from '../../mocks/config'
import { signedInAs, signedOut } from '../app'
import { CoachOptions, createCoach, deleteAccount } from '../people'
import {
  addAdmin,
  addMember,
  Chapter,
  leaveChapter,
  queuedFor,
} from './chapters'
import {
  accept,
  AFTER_CLOSE_DATE,
  AUGUST,
  EVERY_COMMITMENT,
  finishHighSchool,
  forEachPerson,
  foundRenewingChapter,
  MARCH,
  MAY,
  promptsOf,
  renewalOf,
  SEPTEMBER,
  setToday,
  setUpRenewal,
  stateOf,
} from './renewals'

const PRESIDENT = { role: 'admin', title: 'President', current: true }

beforeEach(setUpRenewal)

afterEach(() => {
  vi.useRealTimers()
})

async function chapterWithoutManager(foundedOn?: string) {
  const chapter = await foundRenewingChapter(foundedOn)
  const people = {
    graduatedPresident: chapter.president,
    member: await addMember(chapter),
    otherMember: await addMember(chapter),
    unclearedMember: await addMember(chapter, { approved: false }),
  }
  await finishHighSchool(chapter.president)
  return { chapter, people }
}

function stepUp(chapter: Chapter, userId: Ulid, body: object = {}) {
  return accept(chapter, userId, { reason: 'step-up', ...body })
}

const NOBODY_ASKED = {
  graduatedPresident: 'none',
  member: 'none',
  otherMember: 'none',
  unclearedMember: 'none',
}

describe('who is asked to step up', () => {
  test('cleared members, when the only admin has finished high school', async () => {
    const { people } = await chapterWithoutManager()
    setToday(MAY)

    expect(await promptsOf(people)).toEqual({
      ...NOBODY_ASKED,
      member: 'step-up',
      otherMember: 'step-up',
    })
  })

  test('cleared members, when the only admin deleted their account', async () => {
    const chapter = await foundRenewingChapter()
    const member = await addMember(chapter)
    await deleteAccount(chapter.president)
    setToday(MAY)

    expect((await renewalOf(member)).prompt).toBe('step-up')
  })

  test('a member with a ban, but not one who has finished high school', async () => {
    const { chapter } = await chapterWithoutManager()
    const banned = await addMember(chapter, {
      banType: USER_BAN_TYPES.COMPLETE,
    })
    const graduated = await addMember(chapter)
    await finishHighSchool(graduated)
    setToday(MAY)

    expect(await promptsOf({ banned, graduated })).toEqual({
      banned: 'step-up',
      graduated: 'none',
    })
  })

  test.each<[string, CoachOptions]>([
    ['is ready to coach', {}],
    ['is banned', { banType: USER_BAN_TYPES.COMPLETE }],
    ['has not finished onboarding', { onboarded: false }],
  ])(
    'nobody, while another high school admin %s',
    async (_name, adminOptions) => {
      const chapter = await foundRenewingChapter()
      const member = await addMember(chapter)
      await addAdmin(chapter, adminOptions)
      await finishHighSchool(chapter.president)
      setToday(MAY)

      expect((await renewalOf(member)).prompt).toBe('none')
    }
  )

  test('nobody, while the only admin has turned off notifications', async () => {
    const chapter = await foundRenewingChapter()
    const member = await addMember(chapter)
    await signedInAs(chapter.president)
      .put('/api/user', { isDeactivated: true })
      .expect(200)
    setToday(MAY)

    expect((await renewalOf(member)).prompt).toBe('none')
  })
})

describe('stepping up', () => {
  test('makes the member president, changes nobody else and stops the ask', async () => {
    const { chapter, people } = await chapterWithoutManager()
    const { memberships: before } = await stateOf(chapter, people)
    setToday(MARCH)
    vi.mocked(QueueService.add).mockClear()

    const { body } = await stepUp(chapter, people.member).expect(200)

    expect(body).toMatchObject({
      outcome: 'accepted',
      renewal: { prompt: 'none' },
    })
    expect(await stateOf(chapter, people)).toEqual({
      memberships: { ...before, member: PRESIDENT },
      prompts: NOBODY_ASKED,
    })
    expect(queuedFor(people.member, 'SyncSendGridContact')).toHaveLength(1)
  })

  test('asks the new president to attend orientation and keeps other chapter actions', async () => {
    const chapter = await foundRenewingChapter()
    const member = await addMember(chapter)
    for (const action of ['ATTENDED ORIENTATION', 'REVIEWED RESOURCES']) {
      await signedInAs(chapter.president)
        .post(`/api/nths-groups/${chapter.id}/actions`, { action })
        .expect(200)
    }
    await finishHighSchool(chapter.president)
    setToday(MAY)

    const { body } = await stepUp(chapter, member).expect(200)

    expect(
      body.groupActions.map(
        ({ actionName }: { actionName: string }) => actionName
      )
    ).toEqual(['REVIEWED RESOURCES'])
  })

  test('sends no email', async () => {
    const { chapter, people } = await chapterWithoutManager()
    setToday(MAY)
    vi.clearAllMocks()

    await stepUp(chapter, people.member).expect(200)

    const senders = Object.values(MailService).filter((send) =>
      vi.isMockFunction(send)
    )
    expect(senders.length).toBeGreaterThan(0)
    expect(senders.flatMap((send) => send.mock.calls)).toEqual([])
    const jobs = vi.mocked(QueueService.add).mock.calls.map(([name]) => name)
    expect(jobs.filter((name) => name !== 'SyncSendGridContact')).toEqual([])
  })

  test('changes nothing once the chapter has an admin who can manage it', async () => {
    const { chapter, people } = await chapterWithoutManager()
    setToday(MAY)
    await stepUp(chapter, people.member).expect(200)
    const before = await stateOf(chapter, people)

    const { body } = await stepUp(chapter, people.otherMember).expect(200)

    expect(body.outcome).toBe('has_president')
    expect(await stateOf(chapter, people)).toEqual(before)
  })
})

describe('stepping up around renewal', () => {
  test('before confirmation opens, still leaves the return to confirm', async () => {
    const { chapter, people } = await chapterWithoutManager()
    setToday(MAY)
    await stepUp(chapter, people.member).expect(200)

    setToday(AUGUST)

    expect(await promptsOf(people)).toEqual({
      ...NOBODY_ASKED,
      graduatedPresident: 'president-not-cleared',
      member: 'confirm-return',
    })
  })

  test('once confirmation opens, renewal asks instead', async () => {
    const { people } = await chapterWithoutManager()
    setToday(AUGUST)

    expect(await promptsOf(people)).toEqual({
      graduatedPresident: 'member-not-cleared',
      member: 'member-countdown',
      otherMember: 'member-countdown',
      unclearedMember: 'member-not-cleared',
    })
  })

  test.each(['renewal', 'step-up'])(
    'once confirmation opens, accepting for %s also confirms the return',
    async (reason) => {
      const { chapter, people } = await chapterWithoutManager()
      setToday(AUGUST)

      await accept(chapter, people.member, { reason }).expect(200)

      setToday(SEPTEMBER)
      expect(await stateOf(chapter, people)).toMatchObject({
        memberships: { member: PRESIDENT },
        prompts: NOBODY_ASKED,
      })
    }
  )

  test.each([
    ['founded this school year', '2027-07-15', true],
    ['while renewal is switched off', undefined, false],
  ])('works in a chapter %s', async (_name, foundedOn, renewalOn) => {
    const { chapter, people } = await chapterWithoutManager(foundedOn)
    vi.mocked(isNthsChapterRenewalEnabled).mockResolvedValue(renewalOn)
    setToday(AUGUST)
    expect((await renewalOf(people.member)).prompt).toBe('step-up')

    await stepUp(chapter, people.member).expect(200)

    expect(await stateOf(chapter, people)).toMatchObject({
      memberships: { member: PRESIDENT },
      prompts: NOBODY_ASKED,
    })
  })

  test('while renewal is switched off, still confirms the return', async () => {
    const { chapter, people } = await chapterWithoutManager()
    vi.mocked(isNthsChapterRenewalEnabled).mockResolvedValue(false)
    setToday(AUGUST)
    await stepUp(chapter, people.member).expect(200)

    vi.mocked(isNthsChapterRenewalEnabled).mockResolvedValue(true)

    expect(await promptsOf(people)).toEqual(NOBODY_ASKED)
  })

  test('is offered after the close date in a confirmed chapter that lost its admin', async () => {
    const chapter = await foundRenewingChapter()
    const member = await addMember(chapter)
    setToday(AUGUST)
    await accept(chapter, chapter.president).expect(200)
    await finishHighSchool(chapter.president)
    setToday(AFTER_CLOSE_DATE)
    expect((await renewalOf(member)).prompt).toBe('step-up')

    await stepUp(chapter, member).expect(200)

    expect(await stateOf(chapter, { member })).toEqual({
      memberships: { member: PRESIDENT },
      prompts: { member: 'none' },
    })
  })

  test('in an unconfirmed chapter, is not offered and changes nothing after the close date', async () => {
    const { chapter, people } = await chapterWithoutManager()
    setToday(AFTER_CLOSE_DATE)
    const before = await stateOf(chapter, people)
    expect(before.prompts).toEqual(NOBODY_ASKED)

    await stepUp(chapter, people.member).expect(200)

    expect(await stateOf(chapter, people)).toEqual(before)
  })

  test('is not offered and is refused without the renewal dates', async () => {
    const { chapter, people } = await chapterWithoutManager()
    overrideConfig(config, {
      nthsRenewal: { spreadsheetId: '' },
    } as Partial<typeof config>)
    setToday(MAY)

    expect(await promptsOf(people)).toEqual(NOBODY_ASKED)
    await stepUp(chapter, people.member).expect(422)
  })
})

describe('who cannot step up', () => {
  test('anyone who is not a cleared member of the chapter now', async () => {
    const { chapter, people } = await chapterWithoutManager()
    const formerMember = await addMember(chapter)
    await leaveChapter(chapter, formerMember).expect(204)
    const { president: adminElsewhere } = await foundRenewingChapter()
    const outsider = await createCoach()
    const { graduatedPresident, unclearedMember } = people
    setToday(MAY)
    const before = await stateOf(chapter, people)

    await signedOut
      .post(`/api/nths-groups/${chapter.id}/renewal/accept`, {
        reason: 'step-up',
        commitments: EVERY_COMMITMENT,
      })
      .expect(401)
    const statuses = await forEachPerson(
      {
        graduatedPresident,
        unclearedMember,
        formerMember,
        adminElsewhere,
        outsider,
      },
      async (userId) => (await stepUp(chapter, userId)).status
    )

    expect(statuses).toEqual({
      graduatedPresident: 403,
      unclearedMember: 403,
      formerMember: 403,
      adminElsewhere: 403,
      outsider: 403,
    })
    expect(await stateOf(chapter, people)).toEqual(before)
  })

  test.each<[string, object, number]>([
    ['with nothing agreed to', { commitments: undefined }, 400],
    [
      'with one commitment refused',
      { commitments: { ...EVERY_COMMITMENT, commitWeeklyHours: false } },
      400,
    ],
    ['for an unknown reason', { reason: 'president' }, 422],
  ])('a member %s', async (_name, body, status) => {
    const { chapter, people } = await chapterWithoutManager()
    setToday(MAY)
    const before = await stateOf(chapter, people)

    await stepUp(chapter, people.member, body).expect(status)

    expect(await stateOf(chapter, people)).toEqual(before)
  })
})

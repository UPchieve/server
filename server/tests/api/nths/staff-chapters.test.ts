import { beforeEach, describe, expect, test, vi } from 'vitest'
import { getUuid } from '../../../models/pgUtils'
import * as MailService from '../../../services/MailService'
import QueueService from '../../../services/QueueService'
import { Client, signedInAs } from '../app'
import { createSchool, deleteAccount, emailOf } from '../people'
import { ONLY_STAFF, statusForNonStaff } from '../staff-only'
import {
  addAdmin,
  addMember,
  Chapter,
  chaptersOf,
  closeChapter,
  foundChapter,
  joinByInvite,
  membershipOf,
  staff,
  submitAdvisor,
} from './chapters'
import { setUpNthsApi } from './sheets'

const REPORT_URL = '/api/admin/nths/chapters'
const CLOSE_URL = '/api/admin/nths/chapters/close'
const AFFILIATE_URL = '/api/admin/nths/school-affiliation'

const affiliationEmail = vi.mocked(
  MailService.sendNTHSChapterSchoolAffiliationApprovedNotification
)

beforeEach(() => {
  setUpNthsApi()
  vi.mocked(QueueService.add).mockClear()
  affiliationEmail.mockClear()
})

async function addAdvisor(chapter: Chapter): Promise<string> {
  const { body } = await submitAdvisor(chapter).expect(200)
  return body.NTHSAdvisor.email
}

async function schoolStatusOf(chapter: Chapter) {
  return (await chaptersOf(chapter.president))[0].schoolAffiliationStatus
}

async function reportOn(...chapterIds: string[]) {
  const { body } = await (await staff())
    .get(REPORT_URL, { ids: chapterIds.join(',') })
    .expect(200)
  return body.chapters
}

function chaptersEmailedAboutClosing() {
  return vi
    .mocked(QueueService.add)
    .mock.calls.filter(([job]) => job === 'NTHSStaffChapterClosed')
    .map(([, , data]) => (data as { nthsGroupId: string }).nthsGroupId)
}

describe('only signed-in staff past their second step can', () => {
  test.each([
    [
      'see the close report',
      (client: Client, { id }: Chapter) => client.get(REPORT_URL, { ids: id }),
    ],
    [
      'close chapters',
      (client: Client, { id }: Chapter) =>
        client.post(CLOSE_URL, { chapterIds: [id] }),
    ],
    [
      'mark chapters affiliated with their school',
      (client: Client, { id }: Chapter) =>
        client.post(AFFILIATE_URL, { chapterIds: [id] }),
    ],
  ])('%s', async (_what, send) => {
    const chapter = await foundChapter()
    await addAdvisor(chapter)

    expect(await statusForNonStaff((client) => send(client, chapter))).toEqual(
      ONLY_STAFF
    )

    expect(await schoolStatusOf(chapter)).toBe('PENDING_UPCHIEVE_VERIFICATION')
  })
})

describe('the close report', () => {
  test("shows each chapter's school, presidents and current member count", async () => {
    const schoolName = `Test School ${getUuid()}`
    const chapter = await foundChapter({
      schoolId: await createSchool(schoolName),
      unlistedSchool: undefined,
    })
    await addMember(chapter)
    const { body: president } = await (await staff())
      .get(`/api/user/${chapter.president}`)
      .expect(200)

    expect(await reportOn(getUuid(), chapter.id)).toEqual([
      {
        id: chapter.id,
        name: expect.any(String),
        createdAt: expect.any(String),
        closedAt: null,
        schoolName,
        currentMemberCount: 2,
        presidents: [
          { firstName: president.firstName, lastName: president.lastName },
        ],
      },
    ])

    await closeChapter(chapter)
    expect(await reportOn(chapter.id)).toMatchObject([
      { closedAt: expect.any(String), currentMemberCount: 0 },
    ])
  })
})

describe('closing chapters', () => {
  test('ends the membership of everyone in the chapter and nobody else', async () => {
    const chapter = await foundChapter()
    const member = await addMember(chapter)
    const deleted = await addMember(chapter)
    await deleteAccount(deleted)
    const other = await foundChapter()

    await closeChapter(chapter)

    for (const userId of [chapter.president, member, deleted]) {
      expect(await membershipOf(chapter, userId)).toMatchObject({
        current: false,
      })
    }
    expect(await chaptersOf(member)).toEqual([])
    expect(await chaptersOf(other.president)).toHaveLength(1)
  })

  test('frees the school and the members for a new chapter', async () => {
    const school = { schoolId: await createSchool(), unlistedSchool: undefined }
    const chapter = await foundChapter(school)
    const member = await addMember(chapter)
    await closeChapter(chapter)

    const next = await foundChapter(school)

    expect((await joinByInvite(member, next.inviteCode)).status).toBe(200)
  })

  test('gives each chapter its own result and emails only those it closed', async () => {
    const already = await foundChapter()
    await closeChapter(already)
    const first = await foundChapter()
    const last = await foundChapter()
    const unknownId = getUuid()
    vi.mocked(QueueService.add).mockClear()

    await (
      await staff()
    )
      .post(CLOSE_URL, {
        chapterIds: [unknownId, first.id, already.id, last.id],
      })
      .expect(200, {
        results: [
          { chapterId: unknownId, status: 'notFound' },
          { chapterId: first.id, status: 'closed' },
          { chapterId: already.id, status: 'alreadyClosed' },
          { chapterId: last.id, status: 'closed' },
        ],
      })

    expect(chaptersEmailedAboutClosing()).toEqual([first.id, last.id])
  })

  test('closes nothing when one id is malformed', async () => {
    const chapter = await foundChapter()

    await (await staff())
      .post(CLOSE_URL, { chapterIds: [chapter.id, 'not-an-id'] })
      .expect(422)

    expect(await chaptersOf(chapter.president)).toHaveLength(1)
    expect(chaptersEmailedAboutClosing()).toEqual([])
  })

  test('still closes the chapter when its email cannot be queued', async () => {
    const chapter = await foundChapter()
    vi.mocked(QueueService.add).mockRejectedValue(new Error('Queue is down'))

    await closeChapter(chapter)

    expect(await chaptersOf(chapter.president)).toEqual([])
  })
})

describe('marking chapters affiliated with their school', () => {
  async function markAffiliated(...chapters: Chapter[]) {
    return (await staff()).post(AFFILIATE_URL, {
      chapterIds: chapters.map(({ id }) => id),
    })
  }

  function recordAction(chapter: Chapter, action: string) {
    return signedInAs(chapter.president).post(
      `/api/nths-groups/${chapter.id}/actions`,
      { action }
    )
  }

  test('changes every chapter picked and no other', async () => {
    const first = await foundChapter()
    const second = await foundChapter()
    const other = await foundChapter()
    for (const chapter of [first, second, other]) await addAdvisor(chapter)

    const { status } = await markAffiliated(first, second)

    expect(status).toBe(201)
    expect(await schoolStatusOf(first)).toBe('AFFILIATED')
    expect(await schoolStatusOf(second)).toBe('AFFILIATED')
    expect(await schoolStatusOf(other)).toBe('PENDING_UPCHIEVE_VERIFICATION')
  })

  test("emails the chapter's admins and advisor, not its other members", async () => {
    const chapter = await foundChapter()
    const admin = await addAdmin(chapter)
    await addMember(chapter)
    const advisorEmail = await addAdvisor(chapter)

    await markAffiliated(chapter)

    expect(affiliationEmail).toHaveBeenCalledTimes(1)
    const [recipients] = affiliationEmail.mock.calls[0]
    expect(recipients.map(({ email }) => email).sort()).toEqual(
      [
        await emailOf(chapter.president),
        await emailOf(admin),
        advisorEmail,
      ].sort()
    )
  })

  test('skips a closed chapter, emails nobody about it and marks the rest', async () => {
    const closed = await foundChapter()
    await addAdvisor(closed)
    await closeChapter(closed)
    const open = await foundChapter()
    const advisorEmail = await addAdvisor(open)

    await markAffiliated(closed, open)

    expect(await schoolStatusOf(open)).toBe('AFFILIATED')
    expect(affiliationEmail).toHaveBeenCalledTimes(1)
    expect(
      affiliationEmail.mock.calls[0][0].map(({ email }) => email)
    ).toContain(advisorEmail)
  })

  test.fails(
    'marks the rest when one chapter has no advisor, and says which one',
    async () => {
      const before = await foundChapter()
      const noAdvisor = await foundChapter()
      const after = await foundChapter()
      for (const chapter of [before, after]) await addAdvisor(chapter)

      const { status, body } = await markAffiliated(before, noAdvisor, after)

      expect({
        before: await schoolStatusOf(before),
        noAdvisorMarked: (await schoolStatusOf(noAdvisor)) === 'AFFILIATED',
        after: await schoolStatusOf(after),
        serverError: status >= 500,
        saysWhich: JSON.stringify(body).includes(noAdvisor.id),
      }).toEqual({
        before: 'AFFILIATED',
        noAdvisorMarked: false,
        after: 'AFFILIATED',
        serverError: false,
        saysWhich: true,
      })
    }
  )

  test.fails('emails nobody when a chapter is already affiliated', async () => {
    const chapter = await foundChapter()
    await addAdvisor(chapter)
    await markAffiliated(chapter)

    await markAffiliated(chapter)

    expect(await schoolStatusOf(chapter)).toBe('AFFILIATED')
    expect(affiliationEmail).toHaveBeenCalledTimes(1)
  })

  test.fails.each([
    ['opting out', (chapter: Chapter) => recordAction(chapter, 'OPTED OUT')],
    [
      'saying affiliation is in progress',
      (chapter: Chapter) =>
        recordAction(chapter, 'MARKED SCHOOL AFFILIATION IN PROGRESS'),
    ],
    ['sending another advisor', (chapter: Chapter) => submitAdvisor(chapter)],
  ])('cannot be undone by its president %s', async (_how, attempt) => {
    const chapter = await foundChapter()
    await addAdvisor(chapter)
    await markAffiliated(chapter)

    const { status } = await attempt(chapter)

    expect({
      refused: status >= 400 && status < 500,
      school: await schoolStatusOf(chapter),
    }).toEqual({ refused: true, school: 'AFFILIATED' })
  })
})

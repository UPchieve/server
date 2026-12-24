import { randomUUID } from 'node:crypto'
import { beforeEach, describe, expect, test } from 'vitest'
import { signedInAs, signedOut } from '../app'
import { createCoach, createSchool } from '../people'
import {
  addAdmin,
  addMember,
  applyAs,
  approvedHoursAgo,
  chaptersOf,
  createApprovedApplicant,
  decideApplication,
  foundChapter,
  leaveChapter,
  newAdvisor,
  membershipOf,
  queuedFor,
  submitAdvisor,
} from './chapters'
import { setUpNthsApi } from './sheets'

beforeEach(setUpNthsApi)

describe('starting a chapter', () => {
  test('makes the approved applicant its president and admin', async () => {
    const applicant = await createApprovedApplicant()

    const { body } = await signedInAs(applicant)
      .post('/api/nths-groups/new')
      .expect(200)

    const { id, name } = body.group.groupInfo
    expect(name).toMatch(/^NTHS Chapter \d+$/)
    expect(body.group).toMatchObject({
      hasSchoolOnRecord: false,
      schoolAffiliationStatus: null,
    })
    expect(await membershipOf(body.group.groupInfo, applicant)).toEqual({
      role: 'admin',
      title: 'President',
      current: true,
    })
    expect((await chaptersOf(applicant))[0].groupInfo).toMatchObject({
      id,
      createdAt: expect.any(String),
    })
    expect(queuedFor(applicant, 'SyncSendGridContact')).toHaveLength(1)
  })

  test('tells the web app who is an admin and who is a member', async () => {
    const chapter = await foundChapter()
    const member = await addMember(chapter)
    const roleSeenBy = async (userId: string) =>
      (await chaptersOf(userId))[0].memberInfo.roleName

    expect(await roleSeenBy(chapter.president)).toBe('admin')
    expect(await roleSeenBy(member)).toBe('member')
  })

  test('holds the applied-for school for that chapter alone', async () => {
    const schoolId = await createSchool()
    const first = await createApprovedApplicant({
      schoolId,
      unlistedSchool: undefined,
    })
    const second = await createApprovedApplicant({
      schoolId,
      unlistedSchool: undefined,
    })

    const founded = await signedInAs(first).post('/api/nths-groups/new')
    expect(founded.body.group).toMatchObject({
      hasSchoolOnRecord: true,
      schoolAffiliationStatus: 'UNAFFILIATED',
    })
    await signedInAs(second).post('/api/nths-groups/new').expect(422)
    expect(await chaptersOf(second)).toEqual([])
  })

  test.each(['no application', 'applied', 'denied'] as const)(
    'is refused with %s',
    async (state) => {
      const coach = await createCoach()
      if (state !== 'no application') {
        await applyAs(coach).expect(200)
      }
      if (state === 'denied') await decideApplication(coach, 'denied')

      await signedInAs(coach).post('/api/nths-groups/new').expect(403)

      expect(await chaptersOf(coach)).toEqual([])
    }
  )

  test.each([
    [719, 200],
    [721, 422],
  ])('%i hours after approval gets a %i', async (hours, expected) => {
    const applicant = await createApprovedApplicant()
    await approvedHoursAgo(applicant, hours)
    await signedInAs(applicant).post('/api/nths-groups/new').expect(expected)
  })

  test('is refused for someone who already has a chapter', async () => {
    const { id, president } = await foundChapter()

    await signedInAs(president).post('/api/nths-groups/new').expect(422)

    expect(await chaptersOf(president)).toMatchObject([{ groupInfo: { id } }])
  })

  test('takes a signed-in user', async () => {
    await signedOut.post('/api/nths-groups/new').expect(401)
    await signedOut.get('/api/nths-groups').expect(401)
  })
})

describe('someone with no chapter', () => {
  test('sees where their application stands and when an approval runs out', async () => {
    const coach = await createCoach()
    const status = async () =>
      (await signedInAs(coach).get('/api/nths-groups').expect(200)).body

    expect(await status()).toEqual({ groups: [], approvalExpiresAt: null })

    await applyAs(coach).expect(200)
    expect(await status()).toEqual({
      groups: [],
      candidateApplicationStatus: 'applied',
      approvalExpiresAt: null,
    })

    await decideApplication(coach, 'approved')
    const approved = await status()
    expect(approved.candidateApplicationStatus).toBe('approved')
    const daysLeft =
      (Date.parse(approved.approvalExpiresAt) - Date.now()) / 86_400_000
    expect(daysLeft).toBeCloseTo(30, 1)
  })
})

describe('only a current admin of the chapter can', () => {
  const ADMIN_REQUESTS = [
    ['rename it', 'put', '', { name: `A new name ${randomUUID()}` }],
    ['read the checklist', 'get', '/checklist', undefined],
    [
      'update the checklist',
      'put',
      '/checklist/name-your-chapter',
      { status: 'incomplete' },
    ],
    ['record an action', 'post', '/actions', { action: 'REVIEWED RESOURCES' }],
    ['undo an action', 'delete', '/actions/REVIEWED RESOURCES', undefined],
    [
      'send the school advisor',
      'post',
      '/submit-school-affiliation',
      newAdvisor(),
    ],
  ] as const

  test.each(ADMIN_REQUESTS)('%s', async (_what, method, path, payload) => {
    const chapter = await foundChapter()
    const member = await addMember(chapter)
    const formerAdmin = await addAdmin(chapter)
    await leaveChapter(chapter, formerAdmin).expect(204)
    const elsewhere = await foundChapter()
    const url = encodeURI(`/api/nths-groups/${chapter.id}${path}`)
    const statusFor = async (client: typeof signedOut) =>
      (await client[method](url, payload as never)).status

    expect({
      signedOut: await statusFor(signedOut),
      member: await statusFor(signedInAs(member)),
      formerAdmin: await statusFor(signedInAs(formerAdmin)),
      adminElsewhere: await statusFor(signedInAs(elsewhere.president)),
    }).toEqual({
      signedOut: 401,
      member: 403,
      formerAdmin: 403,
      adminElsewhere: 403,
    })
    expect(await statusFor(signedInAs(chapter.president))).toBeLessThan(300)
  })
})

describe('naming a chapter', () => {
  function rename(chapter: { id: string; president: string }, name: unknown) {
    return signedInAs(chapter.president).put(`/api/nths-groups/${chapter.id}`, {
      name,
    })
  }

  test('saves the name without the spaces around it', async () => {
    const chapter = await foundChapter()
    const name = `Chapter ${chapter.inviteCode}`

    const { body } = await rename(chapter, `  ${name} `).expect(200)

    expect(body.group.name).toBe(name)
    const [group] = await chaptersOf(chapter.president)
    expect(group.groupInfo.name).toBe(name)
  })

  test.each([
    [64, 200],
    [65, 422],
  ])('a name of %i characters gets a %i', async (length, expected) => {
    const chapter = await foundChapter()
    await rename(chapter, chapter.inviteCode.padEnd(length, 'x')).expect(
      expected
    )
  })

  test.each(['   ', undefined, 42])('refuses the name %j', async (name) => {
    await rename(await foundChapter(), name).expect(422)
  })

  test('refuses a name another chapter has', async () => {
    const [first, second] = [await foundChapter(), await foundChapter()]
    await rename(first, `Shared ${first.inviteCode}`).expect(200)

    const { body } = await rename(second, `Shared ${first.inviteCode}`).expect(
      422
    )

    expect(body.err).toContain('already taken')
  })

  // A number no other test's chapter reaches, so only the reserved rule can refuse it.
  test('refuses a numbered name like the ones new chapters are given', async () => {
    const chapter = await foundChapter()
    const nameNow = async () =>
      (await chaptersOf(chapter.president))[0].groupInfo.name
    const before = await nameNow()

    await rename(chapter, 'NTHS Chapter 900012').expect(422)

    expect(await nameNow()).toBe(before)
  })
})

describe('chapter actions', () => {
  test('are shown to current members only', async () => {
    const chapter = await foundChapter()
    const member = await addMember(chapter)
    const formerMember = await addMember(chapter)
    await leaveChapter(chapter, formerMember).expect(204)
    const actions = `/api/nths-groups/${chapter.id}/actions`

    await signedOut.get(actions).expect(401)
    for (const userId of [formerMember, await createCoach()]) {
      await signedInAs(userId).get(actions).expect(403)
    }
    const { body } = await signedInAs(member).get(actions).expect(200)
    expect(body.actions).toContainEqual(
      expect.objectContaining({ name: 'REVIEWED RESOURCES' })
    )
    await signedInAs(member)
      .get('/api/nths-groups/not-a-chapter/actions')
      .expect(403)
  })

  const actionNames = async (chapterId: string, userId: string) => {
    const { body } = await signedInAs(userId)
      .get(`/api/nths-groups/${chapterId}/actions`)
      .expect(200)
    return body.groupActions.map(
      ({ actionName }: { actionName: string }) => actionName
    )
  }

  test.each([
    'REVIEWED RESOURCES',
    'ATTENDED ORIENTATION',
    'RECRUITMENT SPRINT',
  ])('an admin can record and undo %s, and members see it', async (action) => {
    const chapter = await foundChapter()
    const member = await addMember(chapter)
    const actions = `/api/nths-groups/${chapter.id}/actions`

    await signedInAs(chapter.president).post(actions, { action }).expect(200)
    expect(await actionNames(chapter.id, member)).toContain(action)

    await signedInAs(chapter.president)
      .delete(`${actions}/${encodeURI(action)}`)
      .expect(204)
    expect(await actionNames(chapter.id, member)).not.toContain(action)
  })

  test.each([
    ['MARKED SCHOOL AFFILIATION IN PROGRESS', 'PENDING_SCHOOL_AFFILIATION'],
    ['OPTED OUT', 'OPTED_OUT'],
  ])(
    '%s sets the school status to %s and cannot be undone',
    async (action, status) => {
      const chapter = await foundChapter()
      const president = signedInAs(chapter.president)
      const actions = `/api/nths-groups/${chapter.id}/actions`

      const { body } = await president.post(actions, { action }).expect(200)

      expect(body.schoolAffiliationStatus).toBe(status)
      expect((await chaptersOf(chapter.president))[0]).toMatchObject({
        schoolAffiliationStatus: status,
      })
      await president.delete(`${actions}/${encodeURI(action)}`).expect(422)
    }
  )

  test.each([
    'ADVISOR VERIFIED',
    'SCHOOL AFFILIATION DENIED',
    'SUBMITTED ADVISOR CONTACT INFO',
    'NAMED YOUR TEAM',
    'NOT AN ACTION',
  ])('an admin cannot record or undo %s', async (action) => {
    const chapter = await foundChapter()
    const president = signedInAs(chapter.president)
    const actions = `/api/nths-groups/${chapter.id}/actions`

    await president.post(actions, { action }).expect(422)
    await president.delete(`${actions}/${encodeURI(action)}`).expect(422)

    expect(await actionNames(chapter.id, chapter.president)).not.toContain(
      action
    )
  })

  test('undoing an action recorded twice clears it, in that chapter only', async () => {
    const [chapter, other] = [await foundChapter(), await foundChapter()]
    const action = 'REVIEWED RESOURCES'
    for (const { id, president } of [chapter, chapter, other]) {
      await signedInAs(president)
        .post(`/api/nths-groups/${id}/actions`, { action })
        .expect(200)
    }

    await signedInAs(chapter.president)
      .delete(`/api/nths-groups/${chapter.id}/actions/${encodeURI(action)}`)
      .expect(204)

    expect(await actionNames(chapter.id, chapter.president)).toEqual([])
    expect(await actionNames(other.id, other.president)).toEqual([action])
  })

  test('naming the chapter is recorded the first time the name changes', async () => {
    const chapter = await foundChapter()
    const rename = async (name: string) => {
      await signedInAs(chapter.president)
        .put(`/api/nths-groups/${chapter.id}`, { name })
        .expect(200)
      return actionNames(chapter.id, chapter.president)
    }
    const [{ groupInfo }] = await chaptersOf(chapter.president)

    expect(await rename(groupInfo.name)).toEqual([])
    expect(await rename(`First ${chapter.inviteCode}`)).toEqual([
      'NAMED YOUR TEAM',
    ])
    expect(await rename(`Second ${chapter.inviteCode}`)).toEqual([
      'NAMED YOUR TEAM',
    ])
  })
})

describe('sending the school advisor', () => {
  test('saves the advisor and waits for UPchieve to verify', async () => {
    const chapter = await foundChapter()
    const schoolId = await createSchool()
    const advisor = newAdvisor()

    const { body } = await submitAdvisor(chapter, {
      ...advisor,
      schoolId,
    }).expect(200)

    expect(body.NTHSAdvisor).toMatchObject({ ...advisor, schoolId })
    expect((await chaptersOf(chapter.president))[0]).toMatchObject({
      schoolAffiliationStatus: 'PENDING_UPCHIEVE_VERIFICATION',
      hasSchoolOnRecord: true,
    })
  })

  test('again corrects the details already saved', async () => {
    const chapter = await foundChapter()
    const advisor = newAdvisor()
    await submitAdvisor(chapter, advisor).expect(200)

    const corrected = {
      email: advisor.email,
      firstName: 'Corrected',
      lastName: 'Name',
      title: 'Principal',
      phone: '+12125550187',
      phoneExtension: '12',
    }

    const { body } = await submitAdvisor(chapter, corrected).expect(200)

    expect(body.NTHSAdvisor).toMatchObject(corrected)
  })

  test('cannot move the chapter to another school', async () => {
    const chapter = await foundChapter({
      schoolId: await createSchool(),
      unlistedSchool: undefined,
    })

    await submitAdvisor(chapter, {
      schoolId: await createSchool(),
    }).expect(422)

    expect((await chaptersOf(chapter.president))[0]).toMatchObject({
      schoolAffiliationStatus: 'UNAFFILIATED',
    })
  })

  test('without naming a school keeps the one the chapter started with', async () => {
    const schoolId = await createSchool()
    const chapter = await foundChapter({ schoolId, unlistedSchool: undefined })

    const { body } = await submitAdvisor(chapter).expect(200)

    expect(body.NTHSAdvisor.schoolId).toBe(schoolId)
    expect((await chaptersOf(chapter.president))[0]).toMatchObject({
      hasSchoolOnRecord: true,
    })
    await applyAs(await createCoach(), { schoolId }).expect(409)
  })

  test("cannot take another chapter's school", async () => {
    const schoolId = await createSchool()
    await foundChapter({ schoolId, unlistedSchool: undefined })
    const chapter = await foundChapter()

    await submitAdvisor(chapter, { schoolId }).expect(422)

    expect((await chaptersOf(chapter.president))[0]).toMatchObject({
      hasSchoolOnRecord: false,
    })
  })
})

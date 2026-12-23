import { beforeEach, describe, expect, test } from 'vitest'
import { GRADES, USER_BAN_TYPES } from '../../../constants/user'
import { getUuid, Ulid } from '../../../models/pgUtils'
import { setUpApi, signedInAs, signedOut } from '../app'
import { createCoach, createSchool, createStudent } from '../people'
import {
  addMember,
  ANSWERS,
  applyAs,
  decideApplication,
  foundChapter,
  HAND_ENTERED_SCHOOL,
  leaveChapter,
} from './chapters'

beforeEach(setUpApi)

async function eligibilityOf(userId: Ulid, query: { schoolId?: string } = {}) {
  const { body } = await signedInAs(userId)
    .get('/api/nths-application/eligibility', query)
    .expect(200)
  return body
}

/** Only answers for someone with no chapter. */
async function applicationStatusOf(userId: Ulid) {
  const { body } = await signedInAs(userId).get('/api/nths-groups').expect(200)
  return body.candidateApplicationStatus
}

describe('who can apply', () => {
  test('signed-out visitors get a 401 from both endpoints', async () => {
    await signedOut.get('/api/nths-application/eligibility').expect(401)
    await signedOut.post('/api/nths-application').expect(401)
  })

  test('a coach with no training, safety review or session can', async () => {
    const coach = await createCoach({ onboarded: false, approved: false })

    expect(await eligibilityOf(coach)).toEqual({ eligible: true, reasons: [] })
    await applyAs(coach).expect(200)

    expect(await applicationStatusOf(coach)).toBe('applied')
  })

  test('a student without a coach profile cannot', async () => {
    const student = await createStudent()

    expect(await eligibilityOf(student)).toEqual({
      eligible: false,
      reasons: ['notAVolunteer'],
    })
    await applyAs(student).expect(403)

    expect(await applicationStatusOf(student)).toBeUndefined()
  })

  test('a banned coach is refused without being told why', async () => {
    const coach = await createCoach({ banType: USER_BAN_TYPES.SHADOW })

    expect(await eligibilityOf(coach)).toEqual({ eligible: false, reasons: [] })
    const { body } = await applyAs(coach).expect(403)

    expect(JSON.stringify(body)).not.toMatch(/ban/i)
    expect(await applicationStatusOf(coach)).toBeUndefined()
  })

  test('a chapter member cannot until they leave', async () => {
    const chapter = await foundChapter()
    const member = await addMember(chapter)

    expect(await eligibilityOf(member)).toMatchObject({
      eligible: false,
      reasons: ['alreadyInChapter'],
    })
    await applyAs(member).expect(409)

    await leaveChapter(chapter, member).expect(204)
    await applyAs(member).expect(200)
  })

  test.each(['applied', 'denied', 'approved'] as const)(
    'a coach whose application is %s cannot apply again',
    async (state) => {
      const coach = await createCoach()
      await applyAs(coach).expect(200)
      if (state !== 'applied') await decideApplication(coach, state)

      expect(await eligibilityOf(coach)).toMatchObject({
        eligible: false,
        reasons: ['alreadyApplied'],
      })
      await applyAs(coach).expect(409)
    }
  )

  test('nobody can apply for a school that already has a chapter', async () => {
    const schoolId = await createSchool()
    await foundChapter({ schoolId })
    const coach = await createCoach()

    expect(await eligibilityOf(coach, { schoolId })).toEqual({
      eligible: false,
      reasons: ['schoolHasChapter'],
    })
    expect(
      await eligibilityOf(coach, { schoolId: await createSchool() })
    ).toEqual({ eligible: true, reasons: [] })

    const { body } = await applyAs(coach, { schoolId }).expect(409)
    expect(body.err).toContain('support@upchieve.org')
    expect(await applicationStatusOf(coach)).toBeUndefined()
  })
})

describe('what an application needs', () => {
  test('returns what was saved', async () => {
    const coach = await createCoach()
    const schoolId = await createSchool()

    const { body } = await applyAs(coach, {
      schoolId,
      unlistedSchool: undefined,
    }).expect(200)

    expect(body).toEqual({
      application: {
        id: expect.any(Number),
        status: 'applied',
        schoolId,
        formVersion: 2,
        responses: ANSWERS,
        createdAt: expect.any(String),
      },
    })
  })

  test('is saved for the signed-in coach, whoever the request names', async () => {
    const coach = await createCoach()
    const other = await createCoach()

    await applyAs(coach, { userId: other }).expect(200)

    expect(await applicationStatusOf(coach)).toBe('applied')
    expect(await applicationStatusOf(other)).toBeUndefined()
  })

  test.each([
    [GRADES.EIGHTH, 422],
    [GRADES.NINTH, 200],
    [GRADES.TWELVETH, 200],
    [GRADES.COLLEGE, 422],
  ])('grade %s gets a %i', async (gradeLevel, expected) => {
    await applyAs(await createCoach(), { gradeLevel }).expect(expected)
  })

  test('the grade given is the one on file afterward', async () => {
    const coach = await createCoach()

    await applyAs(coach, { gradeLevel: GRADES.ELEVENTH }).expect(200)

    expect((await eligibilityOf(coach)).currentGradeName).toBe(GRADES.ELEVENTH)
  })

  test('takes a school outside the US with no state', async () => {
    const unlistedSchool = {
      name: 'Lakeside Secondary',
      city: 'Nakuru',
      country: 'Kenya',
    }

    const { body } = await applyAs(await createCoach(), {
      unlistedSchool,
    }).expect(200)

    expect(body.application.unlistedSchool).toEqual(unlistedSchool)
  })

  test.each<[string, Record<string, unknown>]>([
    ['no answers', { responses: undefined }],
    [
      'a question left unanswered',
      { responses: { ...ANSWERS, whyStartChapter: '' } },
    ],
    [
      'a commitment not agreed to',
      { responses: { ...ANSWERS, commitWeeklyHours: false } },
    ],
    ['no school', { unlistedSchool: undefined }],
    [
      'a US school with no state',
      { unlistedSchool: { ...HAND_ENTERED_SCHOOL, state: undefined } },
    ],
    ['a malformed school id', { schoolId: 'lakeside' }],
    ['a school id we do not have', { schoolId: getUuid() }],
  ])('is refused with %s', async (_name, overrides) => {
    const coach = await createCoach()

    await applyAs(coach, overrides).expect(422)

    expect(await applicationStatusOf(coach)).toBeUndefined()
  })

  test('eligibility refuses a malformed school id', async () => {
    await signedInAs(await createCoach())
      .get('/api/nths-application/eligibility', { schoolId: 'lakeside' })
      .expect(422)
  })
})

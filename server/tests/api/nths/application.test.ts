import { beforeEach, describe, expect, test } from 'vitest'
import { GRADES, USER_BAN_TYPES } from '../../../constants/user'
import { getClient } from '../../../db'
import { getUuid, Ulid } from '../../../models/pgUtils'
import { VolunteerOccupations } from '../../../models/Volunteer'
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

  test('a coach of any occupation can, and is a high school student from then on', async () => {
    const coach = await createCoach({
      occupation: VolunteerOccupations.UNDERGRAD_STUDENT,
    })

    await applyAs(coach).expect(200)

    const { body } = await signedInAs(coach).get('/api/user').expect(200)
    expect(body.user.occupation.sort()).toEqual([
      VolunteerOccupations.HIGH_SCHOOL_STUDENT,
      VolunteerOccupations.UNDERGRAD_STUDENT,
    ])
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

  test.each(Object.values(USER_BAN_TYPES))(
    'a coach with a %s ban is refused without being told why',
    async (banType) => {
      const coach = await createCoach({ banType })

      expect(await eligibilityOf(coach)).toEqual({
        eligible: false,
        reasons: [],
      })
      const { body } = await applyAs(coach).expect(403)

      expect(JSON.stringify(body)).not.toMatch(/ban/i)
      expect(await applicationStatusOf(coach)).toBeUndefined()
    }
  )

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

  test.each([
    ['applied', 'You already have an application being reviewed'],
    ['denied', 'You have already applied to start an NTHS chapter'],
    ['approved', 'You have already been approved to start an NTHS chapter'],
  ] as const)(
    'a coach whose application is %s cannot apply again',
    async (state, message) => {
      const coach = await createCoach()
      await applyAs(coach).expect(200)
      if (state !== 'applied') await decideApplication(coach, state)

      expect(await eligibilityOf(coach)).toMatchObject({
        eligible: false,
        reasons: ['alreadyApplied'],
      })
      const { body } = await applyAs(coach).expect(409)
      expect(body.err).toBe(message)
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
  const SCHOOL_ABROAD = {
    name: 'Lakeside Secondary',
    city: 'Nakuru',
    country: 'Kenya',
  }

  async function expectRefused(overrides: Record<string, unknown>) {
    const coach = await createCoach()
    const { body } = await applyAs(coach, overrides).expect(422)
    expect(await applicationStatusOf(coach)).toBeUndefined()
    return body
  }

  test('returns what was saved', async () => {
    const coach = await createCoach()
    const schoolId = await createSchool()
    const responses = {
      ...ANSWERS,
      coPresidentEmail: 'co-president@example.org',
      howDidYouHear: 'A friend',
    }

    const { body } = await applyAs(coach, {
      schoolId,
      unlistedSchool: undefined,
      responses,
    }).expect(200)

    expect(body).toEqual({
      application: {
        id: expect.any(Number),
        status: 'applied',
        schoolId,
        formVersion: 2,
        responses,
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

  test('the grade on file moves up with the school year', async () => {
    const coach = await createCoach()
    await signedInAs(coach)
      .put('/api/user', { gradeLevel: GRADES.NINTH })
      .expect(200)
    await getClient().query(
      `UPDATE users_grade_levels SET updated_at = NOW() - INTERVAL '1 year' WHERE user_id = $1`,
      [coach]
    )

    expect((await eligibilityOf(coach)).currentGradeName).toBe(GRADES.TENTH)
  })

  test('a listed school wins over one typed by hand', async () => {
    const schoolId = await createSchool()

    const { body } = await applyAs(await createCoach(), {
      schoolId,
      unlistedSchool: HAND_ENTERED_SCHOOL,
    }).expect(200)

    expect(body.application.schoolId).toBe(schoolId)
    expect(body.application).not.toHaveProperty('unlistedSchool')
  })

  test.each([
    [
      'a US school, tidied up',
      {
        name: '  Somewhere High  ',
        city: ' Boulder ',
        state: 'co',
        website: 'somewherehigh.org',
      },
      {
        name: 'Somewhere High',
        city: 'Boulder',
        state: 'CO',
        website: 'https://somewherehigh.org/',
      },
    ],
    [
      'a US school that names its country',
      { ...HAND_ENTERED_SCHOOL, country: ' United States of America ' },
      { ...HAND_ENTERED_SCHOOL, country: 'United States of America' },
    ],
    ['a school outside the US', SCHOOL_ABROAD, SCHOOL_ABROAD],
    [
      'a school outside the US with a region and a blank state',
      { ...SCHOOL_ABROAD, region: ' Rift Valley ', state: '' },
      { ...SCHOOL_ABROAD, region: 'Rift Valley' },
    ],
  ])('takes %s', async (_name, unlistedSchool, saved) => {
    const { body } = await applyAs(await createCoach(), {
      unlistedSchool,
    }).expect(200)

    expect(body.application.unlistedSchool).toEqual(saved)
  })

  test.each<[string, Record<string, unknown>]>([
    ['no answers', { responses: undefined }],
    ['answers in one piece of text', { responses: 'nope' }],
    ['no grade', { gradeLevel: undefined }],
    ['a grade we do not have', { gradeLevel: 'tenth' }],
    ['no school', { unlistedSchool: undefined }],
    ['a malformed school id', { schoolId: 'lakeside' }],
  ])('is refused with %s', async (_name, overrides) => {
    await expectRefused(overrides)
  })

  test('is refused with a school id we do not have, without database details', async () => {
    const { err } = await expectRefused({ schoolId: getUuid() })
    expect(err).toBe('That school could not be found')
  })

  test.each(Object.keys(ANSWERS))('needs %s', async (question) => {
    await expectRefused({ responses: { ...ANSWERS, [question]: undefined } })
    await expectRefused({ responses: { ...ANSWERS, [question]: null } })
    await expectRefused({ responses: { ...ANSWERS, [question]: '' } })
    await expectRefused({ responses: { ...ANSWERS, [question]: false } })
  })

  test.each([
    ['an answer over 2,000 characters', { recruitmentIdea: 'x'.repeat(2001) }],
    ['an answer that is not text', { recruitmentIdea: 42 }],
    ['a question the form never asked', { favoriteColor: 'Teal' }],
  ])('is refused with %s', async (_name, answers) => {
    await expectRefused({ responses: { ...ANSWERS, ...answers } })
  })

  test('takes an answer of 2,000 characters', async () => {
    const responses = { ...ANSWERS, recruitmentIdea: 'x'.repeat(2000) }
    await applyAs(await createCoach(), { responses }).expect(200)
  })

  test.each<[string, unknown]>([
    ['not given as separate details', 'Lakeside'],
    ['with no name', { ...HAND_ENTERED_SCHOOL, name: undefined }],
    ['with a blank name', { ...HAND_ENTERED_SCHOOL, name: '  ' }],
    ['with no city', { ...HAND_ENTERED_SCHOOL, city: undefined }],
    ['with no state', { ...HAND_ENTERED_SCHOOL, state: undefined }],
    [
      'in the US by name, with no state',
      {
        ...HAND_ENTERED_SCHOOL,
        state: undefined,
        country: 'United States of America',
      },
    ],
    ['with an unknown state', { ...HAND_ENTERED_SCHOOL, state: 'ZZ' }],
    [
      'in the US with a region',
      { ...HAND_ENTERED_SCHOOL, region: 'Front Range' },
    ],
    ['outside the US with a state', { ...SCHOOL_ABROAD, state: 'ON' }],
    [
      'with a link that is not a web address',
      { ...HAND_ENTERED_SCHOOL, website: 'ftp://somewherehigh.org' },
    ],
    [
      'with a website that cannot be a link',
      { ...HAND_ENTERED_SCHOOL, website: 'we have no website' },
    ],
    ['with a detail we never asked for', { ...HAND_ENTERED_SCHOOL, zip: '1' }],
  ])('is refused for a school %s', async (_name, unlistedSchool) => {
    await expectRefused({ unlistedSchool })
  })

  test('eligibility refuses a malformed school id', async () => {
    await signedInAs(await createCoach())
      .get('/api/nths-application/eligibility', { schoolId: 'lakeside' })
      .expect(422)
  })
})

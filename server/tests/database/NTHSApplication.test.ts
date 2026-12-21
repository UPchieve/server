import { describe, test, expect, vi } from 'vitest'
import { getClient } from '../../db'
import { getUuid, Ulid } from '../../models/pgUtils'
import { getName } from '../mocks/generate'
import {
  createChapter,
  createTestUser,
  createTestVolunteer,
  sqlText,
  withRealTransaction,
} from './seed-utils'
import * as NTHSApplicationService from '../../services/NTHSApplicationService'
import * as NTHSApplicationRepo from '../../models/NTHSApplication'
import * as VolunteerRepo from '../../models/Volunteer'
import { VolunteerOccupations } from '../../models/Volunteer'
import * as NTHSGroupsService from '../../services/NTHSGroupsService'
import { hoursInMs, minutesInMs } from '../../utils/time-utils'
import {
  CURRENT_FORM_VERSION,
  NTHS_APPLICATION_FIELDS,
  NTHSApplicationIneligibilityReason,
  NTHSApplicationNotEligibleError,
} from '../../services/NTHSApplicationService'
import { NTHSCandidateApplicationStatus } from '../../models/NTHSGroups'
import { GRADES, USER_BAN_TYPES } from '../../constants/user'
import {
  InputError,
  NotAllowedError,
  NTHSApplicationExistsError,
  NTHSApprovalExpiredError,
  NTHSSchoolAlreadyClaimedError,
  NTHSChapterSchoolFixedError,
} from '../../models/Errors'

vi.mock(import('../../services/MailService'))

const client = getClient()

const RESPONSES = Object.fromEntries(
  NTHS_APPLICATION_FIELDS.map((field) => [
    field.key,
    field.type === 'attestation' ? true : `An answer to ${field.key}`,
  ])
)

const UNLISTED_SCHOOL = {
  name: 'A School Not In Our Data',
  city: 'Denver',
  state: 'CO',
}

type CoachOverrides = {
  banType?: USER_BAN_TYPES
  // null leaves the coach with no occupation.
  occupation?: string | null
  approved?: boolean
  onboarded?: boolean
  withSession?: boolean
  timeTutored?: number
}

async function createSchool(): Promise<Ulid> {
  const result = await client.query(
    `INSERT INTO schools (id, name, city_id) VALUES (gen_random_uuid(), $1, 1) RETURNING id`,
    [getName()]
  )
  return result.rows[0].id
}

async function createEligibleCoach(
  overrides: CoachOverrides = {}
): Promise<Ulid> {
  const user = await createTestUser(client, { banType: overrides.banType })
  await createTestVolunteer(client, user.id)
  // getUserContactInfo, which the approve/deny emails go through, refuses a
  // user with no role.
  await client.query(
    `INSERT INTO users_roles (user_id, role_id) SELECT $1, id FROM user_roles WHERE name = 'volunteer'`,
    [user.id]
  )
  await client.query(
    `UPDATE volunteer_profiles SET approved = $2, onboarded = $3 WHERE user_id = $1`,
    [user.id, overrides.approved ?? true, overrides.onboarded ?? true]
  )
  if (overrides.occupation !== null) {
    await client.query(
      `INSERT INTO volunteer_occupations (user_id, occupation) VALUES ($1, $2)`,
      [
        user.id,
        overrides.occupation ?? VolunteerOccupations.HIGH_SCHOOL_STUDENT,
      ]
    )
  }

  if (overrides.withSession ?? true) {
    const student = await createTestUser(client)
    const subject = await client.query(`SELECT id FROM subjects LIMIT 1`)
    await client.query(
      `INSERT INTO sessions (id, student_id, volunteer_id, subject_id, time_tutored)
       VALUES (gen_random_uuid(), $1, $2, $3, $4)`,
      [
        student.id,
        user.id,
        subject.rows[0].id,
        overrides.timeTutored ?? 1200000,
      ]
    )
  }

  return user.id
}

async function setGradeLevel(userId: Ulid, grade: GRADES, updatedAt: string) {
  await client.query(
    `INSERT INTO users_grade_levels (user_id, signup_grade_level_id, grade_level_id, updated_at)
     SELECT $1, id, id, $3 FROM grade_levels WHERE name = $2`,
    [userId, grade, updatedAt]
  )
}

async function gradeLevelOf(userId: Ulid): Promise<string | undefined> {
  const result = await client.query(
    `SELECT gl.name FROM users_grade_levels ugl
     JOIN grade_levels gl ON gl.id = ugl.grade_level_id
     WHERE ugl.user_id = $1`,
    [userId]
  )
  return result.rows[0]?.name
}

async function deactivateMembership(userId: Ulid) {
  await client.query(
    `UPDATE nths_group_members SET deactivated_at = NOW() WHERE user_id = $1`,
    [userId]
  )
}

async function insertApplicationRow(
  userId: Ulid,
  status: NTHSCandidateApplicationStatus
) {
  await client.query(
    `INSERT INTO nths_candidate_applications (user_id, status, form_version, responses, denied_notes)
     VALUES ($1, $2, 1, '{}', $3)`,
    [userId, status, status === 'denied' ? 'Not enough sessions yet' : null]
  )
}

async function applicationRows(userId: Ulid) {
  return (
    await client.query(
      `SELECT * FROM nths_candidate_applications WHERE user_id = $1 ORDER BY id`,
      [userId]
    )
  ).rows
}

async function submit(userId: Ulid, overrides: Record<string, unknown> = {}) {
  return NTHSApplicationService.submitCandidateApplication({
    userId,
    unlistedSchool: UNLISTED_SCHOOL,
    gradeLevel: GRADES.TENTH,
    responses: RESPONSES,
    ...overrides,
  } as any)
}

// Deciding is no longer a service call: Retool updates the row directly for now,
// so setup goes through the repo statement it mirrors.
async function decide(
  userId: Ulid,
  status: NTHSCandidateApplicationStatus,
  deniedNotes?: string
) {
  return NTHSApplicationRepo.decideCandidateApplication({
    userId,
    status,
    deniedNotes,
  })
}

// What a close leaves behind: the chapter ended, every member out and the
// school released.
async function closeChapter(groupId: Ulid) {
  await client.query(`UPDATE nths_groups SET closed_at = NOW() WHERE id = $1`, [
    groupId,
  ])
  await client.query(
    `UPDATE nths_group_members SET deactivated_at = NOW() WHERE nths_group_id = $1 AND deactivated_at IS NULL`,
    [groupId]
  )
  await client.query(
    `UPDATE nths_group_school_affiliation SET released_at = NOW() WHERE nths_group_id = $1`,
    [groupId]
  )
}

async function affiliationOf(groupId: Ulid) {
  const result = await client.query(
    `SELECT statuses.name AS status, aff.school_id
       FROM nths_group_school_affiliation aff
       JOIN nths_school_affiliation_statuses statuses
         ON statuses.id = aff.nths_school_affiliation_status_id
      WHERE aff.nths_group_id = $1`,
    [groupId]
  )
  return result.rows[0]
}

// Mirrors the rows approved in March 2026, before any of this existed: an
// activated application the collision check never got to see.
async function activateOutsideTheService(userId: Ulid) {
  await client.query(
    `UPDATE nths_candidate_applications
        SET status = 'approved', decided_at = NOW(), activated_at = NOW()
      WHERE user_id = $1`,
    [userId]
  )
}

// nths_advisors.email is UNIQUE, so a fixed address fails on any re-run against
// a database that already holds one.
function advisorDetails() {
  return {
    firstName: 'Dana',
    lastName: 'Reyes',
    email: `advisor.${getUuid()}@example.edu`,
    title: 'Advisor',
  }
}

describe('submitCandidateApplication', () => {
  test('stores the application and records the grade level', async () => {
    const userId = await createEligibleCoach()
    const schoolId = await createSchool()

    const application = await submit(userId, {
      schoolId,
      unlistedSchool: undefined,
      gradeLevel: GRADES.ELEVENTH,
    })

    expect(application.status).toBe(NTHSCandidateApplicationStatus.applied)
    expect(application.schoolId).toBe(schoolId)
    expect(application.formVersion).toBe(CURRENT_FORM_VERSION)
    expect(application.responses).toEqual(RESPONSES)
    expect(application.decidedAt).toBeUndefined()
    expect(await gradeLevelOf(userId)).toBe(GRADES.ELEVENTH)
  })

  test('keeps the described school when none was matched', async () => {
    const userId = await createEligibleCoach()

    const application = await submit(userId, {
      unlistedSchool: {
        name: '  Somewhere High  ',
        city: '  Boulder ',
        state: 'co',
        website: 'somewherehigh.org',
      },
    })

    expect(application.schoolId).toBeUndefined()
    expect(application.unlistedSchool).toEqual({
      name: 'Somewhere High',
      city: 'Boulder',
      state: 'CO',
      website: 'https://somewherehigh.org/',
    })
  })

  test.each([
    [
      'a US school named by country',
      { ...UNLISTED_SCHOOL, country: ' United States of America ' },
      { ...UNLISTED_SCHOOL, country: 'United States of America' },
    ],
    [
      'a school outside the US without a region',
      { name: 'Lakeside Secondary', city: 'Toronto', country: 'Canada' },
      { name: 'Lakeside Secondary', city: 'Toronto', country: 'Canada' },
    ],
    [
      'a school outside the US with a region',
      {
        name: 'Lakeside Secondary',
        city: 'Toronto',
        country: 'Canada',
        region: '  Ontario ',
      },
      {
        name: 'Lakeside Secondary',
        city: 'Toronto',
        country: 'Canada',
        region: 'Ontario',
      },
    ],
    [
      'a school outside the US sent with a blank state',
      {
        name: 'Lakeside Secondary',
        city: 'Toronto',
        country: 'Canada',
        state: '',
      },
      { name: 'Lakeside Secondary', city: 'Toronto', country: 'Canada' },
    ],
  ])('keeps %s', async (_label, unlistedSchool, stored) => {
    const userId = await createEligibleCoach()

    const application = await submit(userId, { unlistedSchool })

    expect(application.unlistedSchool).toEqual(stored)
  })

  test('drops the described school when a real one was matched', async () => {
    const userId = await createEligibleCoach()
    const schoolId = await createSchool()

    const application = await submit(userId, {
      schoolId,
      unlistedSchool: UNLISTED_SCHOOL,
    })

    expect(application.schoolId).toBe(schoolId)
    expect(application.unlistedSchool).toBeUndefined()
  })

  test.each([
    ['a missing name', { city: 'Denver', state: 'CO' }],
    ['a blank name', { name: '  ', city: 'Denver', state: 'CO' }],
    ['a missing city', { name: 'Somewhere High', state: 'CO' }],
    [
      'an unknown state',
      { name: 'Somewhere High', city: 'Denver', state: 'ZZ' },
    ],
    [
      'a non-http website',
      {
        name: 'Somewhere High',
        city: 'Denver',
        state: 'CO',
        website: 'javascript:alert(1)',
      },
    ],
    [
      'an unexpected field',
      { name: 'Somewhere High', city: 'Denver', state: 'CO', zip: '80202' },
    ],
    [
      'a US country and no state',
      {
        name: 'Somewhere High',
        city: 'Denver',
        country: 'United States of America',
      },
    ],
    [
      'a US school with a region',
      {
        name: 'Somewhere High',
        city: 'Denver',
        state: 'CO',
        region: 'Front Range',
      },
    ],
    [
      'a state for a school outside the US',
      {
        name: 'Lakeside Secondary',
        city: 'Toronto',
        country: 'Canada',
        state: 'ON',
      },
    ],
    ['a non-object', ['Somewhere High']],
  ])('rejects school details with %s', async (_label, unlistedSchool) => {
    const userId = await createEligibleCoach()

    await expect(submit(userId, { unlistedSchool })).rejects.toThrow(InputError)
    expect(await applicationRows(userId)).toHaveLength(0)
  })

  test.each<[string, CoachOverrides | 'notAVolunteer']>([
    ['not a volunteer', 'notAVolunteer'],
    ['banned from live media', { banType: USER_BAN_TYPES.LIVE_MEDIA }],
  ])('rejects an applicant %s', async (_label, overrides) => {
    const userId =
      overrides === 'notAVolunteer'
        ? (await createTestUser(client)).id
        : await createEligibleCoach(overrides)
    const occupationsBefore = await VolunteerRepo.getVolunteerOccupations(
      userId,
      client
    )

    await expect(submit(userId)).rejects.toThrow(
      NTHSApplicationNotEligibleError
    )
    expect(await applicationRows(userId)).toHaveLength(0)
    expect(await VolunteerRepo.getVolunteerOccupations(userId, client)).toEqual(
      occupationsBefore
    )
  })

  test('does not disclose why an applicant is ineligible', async () => {
    const userId = await createEligibleCoach({
      banType: USER_BAN_TYPES.SHADOW,
    })

    // A shadow-banned user learning they are shadow banned defeats the ban.
    await expect(submit(userId)).rejects.toMatchObject({
      httpStatus: 403,
      clientMessage: expect.not.stringContaining('ban'),
    })
  })

  test.each<[string, string | null, VolunteerOccupations[]]>([
    ['no occupation', null, [VolunteerOccupations.HIGH_SCHOOL_STUDENT]],
    [
      'another occupation',
      VolunteerOccupations.UNDERGRAD_STUDENT,
      [
        VolunteerOccupations.HIGH_SCHOOL_STUDENT,
        VolunteerOccupations.UNDERGRAD_STUDENT,
      ],
    ],
    [
      'the high school occupation already',
      VolunteerOccupations.HIGH_SCHOOL_STUDENT,
      [VolunteerOccupations.HIGH_SCHOOL_STUDENT],
    ],
  ])(
    'records an applicant with %s as a high school student',
    async (_label, occupation, expected) => {
      const userId = await createEligibleCoach({ occupation })

      await submit(userId)

      expect(
        (await VolunteerRepo.getVolunteerOccupations(userId, client)).sort()
      ).toEqual(expected.sort())
    }
  )

  test('rejects a grade level outside high school', async () => {
    const userId = await createEligibleCoach()

    await expect(
      submit(userId, { gradeLevel: GRADES.COLLEGE })
    ).rejects.toThrow(InputError)
    expect(await applicationRows(userId)).toHaveLength(0)
  })

  test.each([
    ['an answer that is not text', { ...RESPONSES, recruitmentIdea: 42 }],
    [
      'an answer past the length cap',
      {
        ...RESPONSES,
        whyStartChapter: 'x'.repeat(2001),
      },
    ],
    ['a key the form never asked for', { ...RESPONSES, sneaky: 'payload' }],
    ['a blank required answer', { ...RESPONSES, whyStartChapter: '' }],
    ['a null required answer', { ...RESPONSES, whyStartChapter: null }],
  ])('rejects %s', async (_label, responses) => {
    const userId = await createEligibleCoach()

    await expect(submit(userId, { responses })).rejects.toThrow(InputError)
    expect(await applicationRows(userId)).toHaveLength(0)
  })

  // An attestation is checked whatever its required flag says, since every
  // commitment has to be agreed to.
  test.each(
    NTHS_APPLICATION_FIELDS.filter(
      (field) => field.required || field.type === 'attestation'
    ).map((field) => field.key)
  )('rejects an application missing %s', async (key) => {
    const userId = await createEligibleCoach()
    const { [key]: _omitted, ...incomplete } = RESPONSES

    await expect(submit(userId, { responses: incomplete })).rejects.toThrow(
      InputError
    )
    expect(await applicationRows(userId)).toHaveLength(0)
  })

  test.each(
    NTHS_APPLICATION_FIELDS.filter((field) => field.type === 'attestation').map(
      (field) => field.key
    )
  )('rejects an application that refuses %s', async (key) => {
    const userId = await createEligibleCoach()
    const refused = { ...RESPONSES, [key]: false }

    await expect(submit(userId, { responses: refused })).rejects.toThrow(
      InputError
    )
    expect(await applicationRows(userId)).toHaveLength(0)
  })

  test('rejects an application with no school at all', async () => {
    const userId = await createEligibleCoach()

    await expect(submit(userId, { unlistedSchool: undefined })).rejects.toThrow(
      InputError
    )
    expect(await applicationRows(userId)).toHaveLength(0)
  })

  test('rejects a well-formed school id that is not a real school', async () => {
    const userId = await createEligibleCoach()

    // The id reaches two foreign keys if nothing checks it first, and the
    // resulting Repo error is unmapped, so the client gets a 500 naming the
    // table and constraint.
    const submission = submit(userId, {
      schoolId: getUuid(),
      unlistedSchool: undefined,
    })

    await expect(submission).rejects.toThrow(InputError)
    await expect(submission).rejects.not.toThrow(
      /users_schools|foreign key|constraint/
    )
    expect(await applicationRows(userId)).toHaveLength(0)
  })

  test('accepts a second pending application for the same school', async () => {
    const schoolId = await createSchool()
    const first = await createEligibleCoach()
    const second = await createEligibleCoach()

    await submit(first, { schoolId, unlistedSchool: undefined })
    await submit(second, { schoolId, unlistedSchool: undefined })

    expect(await applicationRows(first)).toHaveLength(1)
    expect(await applicationRows(second)).toHaveLength(1)
  })

  test('rejects a second pending application from the same user', async () => {
    const userId = await createEligibleCoach()
    await submit(userId, {
      schoolId: await createSchool(),
      unlistedSchool: undefined,
    })

    await expect(
      submit(userId, {
        schoolId: await createSchool(),
        unlistedSchool: undefined,
      })
    ).rejects.toThrow('You already have an application being reviewed')
    expect(await applicationRows(userId)).toHaveLength(1)
  })

  test('rejects a resubmission from an applicant holding an unused approval', async () => {
    const userId = await createEligibleCoach()
    await submit(userId)
    await decide(userId, NTHSCandidateApplicationStatus.approved)

    // The window before they found the chapter, when no group membership exists
    // to catch them. Unblocked, the new 'applied' row outranks the approval by
    // created_at and takes away the chapter they had just earned.
    await expect(submit(userId)).rejects.toThrow(
      'You have already been approved to start an NTHS chapter'
    )
    expect(await applicationRows(userId)).toHaveLength(1)
  })

  test('rejects a resubmission from someone already running a chapter', async () => {
    const userId = await createEligibleCoach()
    await submit(userId)
    await decide(userId, NTHSCandidateApplicationStatus.approved)
    await NTHSGroupsService.foundGroup(userId)

    await expect(submit(userId)).rejects.toThrow(
      'You have already been approved to start an NTHS chapter'
    )
  })

  test('rejects an application from a member who joined someone else s chapter', async () => {
    const president = await createEligibleCoach()
    await submit(president)
    await decide(president, NTHSCandidateApplicationStatus.approved)
    const group = await NTHSGroupsService.foundGroup(president)

    // A member who joined by invite code never applied, so membership is the
    // only thing that catches them.
    const member = await createEligibleCoach()
    await NTHSGroupsService.joinGroupAsMemberByGroupId(
      member,
      group.groupInfo.id
    )

    await expect(submit(member)).rejects.toThrow(NTHSApplicationExistsError)
  })

  // Staff reopen the door by hand rather than the applicant reapplying, so a
  // denial has to be as final as an approval.
  test('refuses a second application after a denial', async () => {
    const userId = await createEligibleCoach()
    await submit(userId)
    await decide(
      userId,
      NTHSCandidateApplicationStatus.denied,
      'Not enough sessions yet'
    )

    await expect(submit(userId)).rejects.toThrow(
      'You have already applied to start an NTHS chapter'
    )
    expect(await applicationRows(userId)).toHaveLength(1)
  })

  test('lets a former chapter member apply again', async () => {
    const president = await createEligibleCoach()
    await submit(president)
    await decide(president, NTHSCandidateApplicationStatus.approved)
    const group = await NTHSGroupsService.foundGroup(president)

    const member = await createEligibleCoach()
    await NTHSGroupsService.joinGroupAsMemberByGroupId(
      member,
      group.groupInfo.id
    )
    await deactivateMembership(member)

    await expect(submit(member)).resolves.toBeDefined()
  })

  test('lets two unmatched-school applicants through', async () => {
    const first = await createEligibleCoach()
    const second = await createEligibleCoach()

    await submit(first)
    await submit(second)

    expect(await applicationRows(first)).toHaveLength(1)
    expect(await applicationRows(second)).toHaveLength(1)
  })

  test('rolls the grade level back when the insert is rejected', async () => {
    const userId = await createEligibleCoach()
    await setGradeLevel(userId, GRADES.NINTH, new Date().toISOString())
    expect(await gradeLevelOf(userId)).toBe(GRADES.NINTH)

    // The competing row has to land after every read the submit does and
    // before its own insert, which is the only window the unique index
    // closes. Triggering off the insert statement itself rather than a
    // statement count keeps that true if the reads are reordered.
    let raced = false
    withRealTransaction((tc) => ({
      query: async (...args: unknown[]) => {
        const sql = sqlText(args)
        if (!raced && sql.includes('INSERT INTO nths_candidate_applications')) {
          raced = true
          await insertApplicationRow(
            userId,
            NTHSCandidateApplicationStatus.applied
          )
        }
        return await tc.query(...args)
      },
    }))

    await expect(
      submit(userId, { gradeLevel: GRADES.TWELVETH })
    ).rejects.toThrow(NTHSApplicationExistsError)
    expect(await gradeLevelOf(userId)).toBe(GRADES.NINTH)
  })

  test('reports the grade advanced by academic year, not the stored one', async () => {
    const userId = await createEligibleCoach()
    await setGradeLevel(userId, GRADES.NINTH, '2023-09-15')

    const { currentGradeName } =
      await NTHSApplicationService.getApplicationEligibility(userId)

    expect(currentGradeName).toBe(GRADES.TWELVETH)
  })

  test('reports no grade for an applicant who has never given one', async () => {
    const userId = await createEligibleCoach()

    const { eligible, currentGradeName } =
      await NTHSApplicationService.getApplicationEligibility(userId)

    expect(eligible).toBe(true)
    expect(currentGradeName).toBeUndefined()
  })
})

describe('getApplicationEligibility', () => {
  test.each([
    NTHSCandidateApplicationStatus.applied,
    NTHSCandidateApplicationStatus.approved,
    NTHSCandidateApplicationStatus.denied,
  ])('reports a coach with a %s application as ineligible', async (status) => {
    const userId = await createEligibleCoach()
    await insertApplicationRow(userId, status)

    const { eligible, reasons } =
      await NTHSApplicationService.getApplicationEligibility(userId)

    expect(eligible).toBe(false)
    expect(reasons).toEqual([NTHSApplicationIneligibilityReason.alreadyApplied])
  })

  // Reading only the latest row would hand a candidate whose history ends in a
  // denial a second application.
  test('keeps blocking a coach with several decided applications', async () => {
    const userId = await createEligibleCoach()
    await insertApplicationRow(userId, NTHSCandidateApplicationStatus.approved)
    await insertApplicationRow(userId, NTHSCandidateApplicationStatus.denied)

    const { eligible, reasons } =
      await NTHSApplicationService.getApplicationEligibility(userId)

    expect(eligible).toBe(false)
    expect(reasons).toEqual([NTHSApplicationIneligibilityReason.alreadyApplied])
  })

  test('reports an active chapter member as ineligible', async () => {
    const president = await createEligibleCoach()
    await submit(president)
    await decide(president, NTHSCandidateApplicationStatus.approved)
    const group = await NTHSGroupsService.foundGroup(president)

    const member = await createEligibleCoach()
    await NTHSGroupsService.joinGroupAsMemberByGroupId(
      member,
      group.groupInfo.id
    )

    const { eligible, reasons } =
      await NTHSApplicationService.getApplicationEligibility(member)

    expect(eligible).toBe(false)
    expect(reasons).toEqual([
      NTHSApplicationIneligibilityReason.alreadyInChapter,
    ])
  })

  test('reports a deactivated chapter member as eligible again', async () => {
    const president = await createEligibleCoach()
    await submit(president)
    await decide(president, NTHSCandidateApplicationStatus.approved)
    const group = await NTHSGroupsService.foundGroup(president)

    const member = await createEligibleCoach()
    await NTHSGroupsService.joinGroupAsMemberByGroupId(
      member,
      group.groupInfo.id
    )
    await deactivateMembership(member)

    const { eligible, reasons } =
      await NTHSApplicationService.getApplicationEligibility(member)

    expect(eligible).toBe(true)
    expect(reasons).toEqual([])
  })

  describe('for a listed school', () => {
    async function foundAt(schoolId: Ulid) {
      const president = await createEligibleCoach()
      await submit(president, { schoolId, unlistedSchool: undefined })
      await decide(president, NTHSCandidateApplicationStatus.approved)
      return NTHSGroupsService.foundGroup(president)
    }

    // Raw SQL because closing a chapter through the app sets closed_at and
    // released_at together, and each row here tests one column alone.
    async function closeChapterOnly(groupId: Ulid) {
      await client.query(
        `UPDATE nths_groups SET closed_at = NOW() WHERE id = $1`,
        [groupId]
      )
    }

    async function releaseAffiliationOnly(groupId: Ulid) {
      await client.query(
        `UPDATE nths_group_school_affiliation SET released_at = NOW() WHERE nths_group_id = $1`,
        [groupId]
      )
    }

    test.each<[string, boolean, (groupId: Ulid) => Promise<void>]>([
      ['an open chapter', true, async () => {}],
      ['a closed chapter', false, closeChapterOnly],
      ['a released affiliation', false, releaseAffiliationOnly],
    ])(
      'with %s reports schoolHasChapter: %s',
      async (_label, blocked, setUp) => {
        const schoolId = await createSchool()
        const group = await foundAt(schoolId)
        await setUp(group.groupInfo.id)
        const applicant = await createEligibleCoach()

        const { eligible, reasons } =
          await NTHSApplicationService.getApplicationEligibility(
            applicant,
            schoolId
          )

        expect(eligible).toBe(!blocked)
        expect(
          reasons.includes(NTHSApplicationIneligibilityReason.schoolHasChapter)
        ).toBe(blocked)
      }
    )

    test('refuses a submission for a school with an open chapter', async () => {
      const schoolId = await createSchool()
      await foundAt(schoolId)
      const applicant = await createEligibleCoach()

      const submitted = submit(applicant, {
        schoolId,
        unlistedSchool: undefined,
      })
      await expect(submitted).rejects.toThrow(NTHSApplicationExistsError)
      await expect(submitted).rejects.toThrow(/support@upchieve\.org/)
      expect(await applicationRows(applicant)).toHaveLength(0)
    })
  })

  test.each<[string, CoachOverrides]>([
    ['who has not finished training', { onboarded: false }],
    ['whose safety review is not approved', { approved: false }],
    ['without any sessions', { withSession: false }],
    ['whose only session never ran', { timeTutored: 0 }],
    ['with no occupation', { occupation: null }],
    ['with another occupation', { occupation: VolunteerOccupations.RETIRED }],
    [
      'missing every one of those',
      {
        onboarded: false,
        approved: false,
        withSession: false,
        occupation: null,
      },
    ],
  ])('reports a coach %s as eligible', async (_label, overrides) => {
    const userId = await createEligibleCoach(overrides)

    const { eligible, reasons } =
      await NTHSApplicationService.getApplicationEligibility(userId)

    expect(eligible).toBe(true)
    expect(reasons).toEqual([])
  })

  test.each(Object.values(USER_BAN_TYPES))(
    'reports a coach with a %s ban as ineligible',
    async (banType) => {
      const userId = await createEligibleCoach({ banType })

      const { eligible, reasons } =
        await NTHSApplicationService.getApplicationEligibility(userId)

      expect(eligible).toBe(false)
      expect(reasons).toEqual([NTHSApplicationIneligibilityReason.banned])
    }
  )
})

describe('getLatestCandidateApplication', () => {
  test('returns nothing when the user has never applied', async () => {
    const userId = await createEligibleCoach()
    await expect(
      NTHSApplicationService.getLatestCandidateApplication(userId)
    ).resolves.toBeUndefined()
  })

  test('returns the most recent application', async () => {
    const userId = await createEligibleCoach()
    await submit(userId)

    const application =
      await NTHSApplicationService.getLatestCandidateApplication(userId)

    expect(application?.status).toBe(NTHSCandidateApplicationStatus.applied)
    expect(application?.responses).toEqual(RESPONSES)
  })
})

describe('getApprovalExpiresAt', () => {
  test('is the approval lifetime after the activation', async () => {
    const userId = await createEligibleCoach()
    await submit(userId)
    await decide(userId, NTHSCandidateApplicationStatus.approved)
    const activatedAt = new Date('2026-10-21T15:00:00.000Z')
    await client.query(
      `UPDATE nths_candidate_applications SET activated_at = $2 WHERE user_id = $1`,
      [userId, activatedAt]
    )

    expect(await NTHSGroupsService.getApprovalExpiresAt(userId)).toEqual(
      new Date(
        activatedAt.getTime() +
          hoursInMs(NTHSGroupsService.APPROVAL_LIFETIME_HOURS)
      )
    )
  })

  test('is undefined while the application is still pending', async () => {
    const userId = await createEligibleCoach()
    await submit(userId)

    expect(await NTHSGroupsService.getApprovalExpiresAt(userId)).toBeUndefined()
  })
})

describe('foundGroup', () => {
  test('refuses to create a chapter without an activated application', async () => {
    const userId = await createEligibleCoach()

    // The route only identifies the caller, so this is the only thing standing
    // between any authenticated user and their own chapter.
    await expect(NTHSGroupsService.foundGroup(userId)).rejects.toThrow(
      NotAllowedError
    )
  })

  test('refuses while the application is still pending', async () => {
    const userId = await createEligibleCoach()
    await submit(userId)

    await expect(NTHSGroupsService.foundGroup(userId)).rejects.toThrow(
      NotAllowedError
    )
  })

  test('allows a chapter once the application is approved', async () => {
    const userId = await createEligibleCoach()
    await submit(userId)
    await decide(userId, NTHSCandidateApplicationStatus.approved)

    const group = await NTHSGroupsService.foundGroup(userId)

    expect(group.groupInfo.id).toBeDefined()
  })

  test('saves the default name without recording naming', async () => {
    const userId = await createEligibleCoach()
    await submit(userId)
    await decide(userId, NTHSCandidateApplicationStatus.approved)
    const group = await NTHSGroupsService.foundGroup(userId)
    const actions = await client.query(
      `SELECT 1 FROM nths_group_actions ga
       JOIN nths_actions a ON a.id = ga.nths_action_id
       WHERE ga.nths_group_id = $1 AND a.name = 'NAMED YOUR TEAM'`,
      [group.groupInfo.id]
    )
    expect(group.groupInfo.name).toMatch(/^NTHS Chapter \d+$/)
    expect(actions.rowCount).toBe(0)
  })

  test.each([
    ['just before the approval runs out', -minutesInMs(1), true],
    ['just after the approval runs out', minutesInMs(1), false],
  ])('founding %s after approval', async (_label, msPastExpiry, allowed) => {
    const userId = await createEligibleCoach()
    await submit(userId)
    await decide(userId, NTHSCandidateApplicationStatus.approved)
    await client.query(
      `UPDATE nths_candidate_applications
          SET activated_at = $2
        WHERE user_id = $1`,
      [
        userId,
        new Date(
          Date.now() -
            hoursInMs(NTHSGroupsService.APPROVAL_LIFETIME_HOURS) -
            msPastExpiry
        ),
      ]
    )

    const founding = NTHSGroupsService.foundGroup(userId)
    if (allowed) {
      expect((await founding).groupInfo.id).toBeDefined()
    } else {
      await expect(founding).rejects.toThrow(NTHSApprovalExpiredError)
    }
  })

  test('refuses after a denial', async () => {
    const userId = await createEligibleCoach()
    await submit(userId)
    await decide(
      userId,
      NTHSCandidateApplicationStatus.denied,
      'Not enough sessions yet'
    )

    await expect(NTHSGroupsService.foundGroup(userId)).rejects.toThrow(
      NotAllowedError
    )
  })

  test('puts the school on record as UNAFFILIATED', async () => {
    const userId = await createEligibleCoach()
    const schoolId = await createSchool()
    await submit(userId, { schoolId })
    await decide(userId, NTHSCandidateApplicationStatus.approved)

    const group = await NTHSGroupsService.foundGroup(userId)

    expect(group.schoolAffiliationStatus).toBe('UNAFFILIATED')
    expect(await affiliationOf(group.groupInfo.id)).toEqual({
      status: 'UNAFFILIATED',
      school_id: schoolId,
    })
  })

  test('leaves a manual-entry chapter with no affiliation row', async () => {
    const userId = await createEligibleCoach()
    await submit(userId)
    await decide(userId, NTHSCandidateApplicationStatus.approved)

    const group = await NTHSGroupsService.foundGroup(userId)

    expect(group.schoolAffiliationStatus).toBeNull()
    expect(await affiliationOf(group.groupInfo.id)).toBeUndefined()
  })

  test('refuses a second chapter for a school another chapter holds', async () => {
    const schoolId = await createSchool()
    const first = await createEligibleCoach()
    const second = await createEligibleCoach()
    await submit(first, { schoolId })
    await submit(second, { schoolId })
    await decide(first, NTHSCandidateApplicationStatus.approved)
    await NTHSGroupsService.foundGroup(first)
    await activateOutsideTheService(second)

    await expect(NTHSGroupsService.foundGroup(second)).rejects.toThrow(
      NTHSSchoolAlreadyClaimedError
    )
  })

  test('allows two manual-entry chapters, since neither names a school', async () => {
    const first = await createEligibleCoach()
    await submit(first)
    await decide(first, NTHSCandidateApplicationStatus.approved)
    await NTHSGroupsService.foundGroup(first)

    const second = await createEligibleCoach()
    await submit(second)
    await decide(second, NTHSCandidateApplicationStatus.approved)

    await expect(NTHSGroupsService.foundGroup(second)).resolves.toBeDefined()
  })

  test('refuses to move a chapter off the school founding claimed', async () => {
    const userId = await createEligibleCoach()
    const schoolId = await createSchool()
    const otherSchoolId = await createSchool()
    await submit(userId, { schoolId })
    await decide(userId, NTHSCandidateApplicationStatus.approved)
    const group = await NTHSGroupsService.foundGroup(userId)

    await expect(
      NTHSGroupsService.submitSchoolAffiliation({
        nthsGroupId: group.groupInfo.id,
        schoolId: otherSchoolId,
        ...advisorDetails(),
      })
    ).rejects.toThrow(NTHSChapterSchoolFixedError)

    // Moving the school would release the old one for another chapter to take.
    expect((await affiliationOf(group.groupInfo.id)).school_id).toBe(schoolId)
  })

  test('lets a school-less chapter name its school on the advisor form', async () => {
    const userId = await createEligibleCoach()
    const schoolId = await createSchool()
    await submit(userId)
    await decide(userId, NTHSCandidateApplicationStatus.approved)
    const group = await NTHSGroupsService.foundGroup(userId)

    await NTHSGroupsService.submitSchoolAffiliation({
      nthsGroupId: group.groupInfo.id,
      schoolId,
      ...advisorDetails(),
    })

    expect((await affiliationOf(group.groupInfo.id)).school_id).toBe(schoolId)
  })

  test('keeps the school when the advisor form is submitted without one', async () => {
    const userId = await createEligibleCoach()
    const schoolId = await createSchool()
    await submit(userId, { schoolId })
    await decide(userId, NTHSCandidateApplicationStatus.approved)
    const group = await NTHSGroupsService.foundGroup(userId)

    // What the form's "(Skip) My school isn't listed" button posts.
    await NTHSGroupsService.submitSchoolAffiliation({
      nthsGroupId: group.groupInfo.id,
      ...advisorDetails(),
    })

    expect((await affiliationOf(group.groupInfo.id)).school_id).toBe(schoolId)
  })

  describe('after a chapter closes', () => {
    test('lets a newly approved coach found the released school again', async () => {
      const schoolId = await createSchool()
      const first = await createEligibleCoach()
      await submit(first, { schoolId })
      await decide(first, NTHSCandidateApplicationStatus.approved)
      const closed = await NTHSGroupsService.foundGroup(first)
      await closeChapter(closed.groupInfo.id)

      const second = await createEligibleCoach()
      await submit(second, { schoolId })
      await decide(second, NTHSCandidateApplicationStatus.approved)
      const reopened = await NTHSGroupsService.foundGroup(second)

      expect(reopened.groupInfo.id).not.toBe(closed.groupInfo.id)
      expect((await affiliationOf(reopened.groupInfo.id)).school_id).toBe(
        schoolId
      )
    })
  })
})

describe('getActiveCampaignPresidents', () => {
  const cohortStart = new Date('2026-09-01T04:00:00.000Z')

  async function createApprovedApplication(activatedAt: string) {
    const user = await createTestUser(client)
    const application = await client.query(
      `INSERT INTO nths_candidate_applications
         (user_id, status, form_version, responses, decided_at, activated_at)
       VALUES ($1, 'approved', 1, '{}', $2, $2)
       RETURNING id`,
      [user.id, activatedAt]
    )
    return { applicationId: application.rows[0].id, userId: user.id }
  }

  async function createApplicantChapter(userId: Ulid, title = 'President') {
    const chapterId = await createChapter(client, null, getUuid())
    await client.query(
      `INSERT INTO nths_group_members (nths_group_id, user_id, title)
       VALUES ($1, $2, $3)`,
      [chapterId, userId, title]
    )
    return chapterId
  }

  test('reports checklist and legacy orientation completion', async () => {
    const president = await createApprovedApplication(
      '2026-10-16T14:00:00.000Z'
    )
    const chapterId = await createApplicantChapter(president.userId)
    await NTHSGroupsService.insertNthsChapterStatus(chapterId, 'PENDING')
    const completed = async () =>
      (
        await NTHSApplicationRepo.getActiveCampaignPresidents(
          cohortStart,
          client
        )
      ).find((entry) => entry.applicationId === president.applicationId)
        ?.orientationComplete
    expect(await completed()).toBe(false)
    await client.query(
      `INSERT INTO nths_group_checklist_item_progress (nths_group_id, item_key, status, updated_by_user_id) VALUES ($1, 'complete-president-orientation', 'complete', $2)`,
      [chapterId, president.userId]
    )
    expect(await completed()).toBe(true)
    await client.query(
      'DELETE FROM nths_group_checklist_item_progress WHERE nths_group_id = $1',
      [chapterId]
    )
    await client.query(
      `INSERT INTO nths_group_actions (nths_group_id, nths_action_id) SELECT $1, id FROM nths_actions WHERE name = 'ATTENDED ORIENTATION'`,
      [chapterId]
    )
    expect(await completed()).toBe(true)
  })

  test('returns approved presidents in the cohort who have no chapter', async () => {
    const president = await createApprovedApplication(
      '2026-10-15T14:00:00.000Z'
    )

    const results = await NTHSApplicationRepo.getActiveCampaignPresidents(
      cohortStart,
      client
    )

    expect(results).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          applicationId: president.applicationId,
          userId: president.userId,
          approvedAt: new Date('2026-10-15T14:00:00.000Z'),
          chapterId: undefined,
          chapterStatus: undefined,
        }),
      ])
    )
  })

  test('uses the approved applicant when they are the current president', async () => {
    const president = await createApprovedApplication(
      '2026-10-16T14:00:00.000Z'
    )
    const chapterId = await createApplicantChapter(president.userId)
    await NTHSGroupsService.insertNthsChapterStatus(chapterId, 'PENDING')

    const results = await NTHSApplicationRepo.getActiveCampaignPresidents(
      cohortStart,
      client
    )

    expect(results).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          userId: president.userId,
          chapterId,
          chapterStatus: 'PENDING',
        }),
      ])
    )
  })

  test('selects the latest active president even after the applicant leaves', async () => {
    const applicant = await createApprovedApplication(
      '2026-10-16T14:00:00.000Z'
    )
    const chapterId = await createApplicantChapter(applicant.userId)
    await NTHSGroupsService.insertNthsChapterStatus(chapterId, 'PENDING')
    const successor = await createTestUser(client)
    const newest = await createTestUser(client)
    const departed = await createTestUser(client)
    for (const user of [successor, newest, departed]) {
      await client.query(
        `INSERT INTO nths_group_members (nths_group_id, user_id, title) VALUES ($1, $2, 'President')`,
        [chapterId, user.id]
      )
    }
    await client.query(
      `UPDATE nths_group_member_title_histories SET recorded_at = CASE user_id WHEN $1 THEN '2026-01-01'::timestamptz WHEN $2 THEN '2026-02-01'::timestamptz WHEN $3 THEN '2026-03-01'::timestamptz ELSE '2026-04-01'::timestamptz END WHERE nths_group_id = $4`,
      [applicant.userId, successor.id, newest.id, chapterId]
    )
    await client.query(
      `UPDATE nths_group_members SET deactivated_at = NOW() WHERE nths_group_id = $1 AND user_id = ANY($2::uuid[])`,
      [chapterId, [applicant.userId, departed.id]]
    )

    const results = await NTHSApplicationRepo.getActiveCampaignPresidents(
      cohortStart,
      client
    )
    const result = results.find(
      (entry) => entry.applicationId === applicant.applicationId
    )
    expect(result).toEqual(
      expect.objectContaining({
        userId: newest.id,
        chapterId,
        campaignUserIds: expect.arrayContaining([
          applicant.userId,
          successor.id,
          newest.id,
        ]),
      })
    )
  })

  test('does not send a pending chapter campaign when there is no active president', async () => {
    const applicant = await createApprovedApplication(
      '2026-10-16T14:00:00.000Z'
    )
    const chapterId = await createApplicantChapter(applicant.userId)
    await NTHSGroupsService.insertNthsChapterStatus(chapterId, 'PENDING')
    await client.query(
      `UPDATE nths_group_members SET deactivated_at = NOW() WHERE nths_group_id = $1`,
      [chapterId]
    )
    const results = await NTHSApplicationRepo.getActiveCampaignPresidents(
      cohortStart,
      client
    )
    expect(
      results.some((entry) => entry.applicationId === applicant.applicationId)
    ).toBe(false)
  })

  test('excludes presidents whose latest chapter status is official', async () => {
    const president = await createApprovedApplication(
      '2026-10-17T14:00:00.000Z'
    )
    const chapterId = await createApplicantChapter(president.userId)
    await NTHSGroupsService.insertNthsChapterStatus(chapterId, 'PENDING')
    await NTHSGroupsService.insertNthsChapterStatus(chapterId, 'OFFICIAL')

    const results = await NTHSApplicationRepo.getActiveCampaignPresidents(
      cohortStart,
      client
    )

    expect(results).not.toEqual(
      expect.arrayContaining([
        expect.objectContaining({ userId: president.userId }),
      ])
    )
  })

  test('excludes chapters that do not have a pending status', async () => {
    const withoutStatus = await createApprovedApplication(
      '2026-10-18T14:00:00.000Z'
    )
    await createApplicantChapter(withoutStatus.userId)

    const failed = await createApprovedApplication('2026-10-19T14:00:00.000Z')
    const failedChapterId = await createApplicantChapter(failed.userId)
    await NTHSGroupsService.insertNthsChapterStatus(failedChapterId, 'FAILED')

    const results = await NTHSApplicationRepo.getActiveCampaignPresidents(
      cohortStart,
      client
    )
    const ids = new Set(results.map((president) => president.userId))

    expect(ids.has(withoutStatus.userId)).toBe(false)
    expect(ids.has(failed.userId)).toBe(false)
  })

  test('includes every president approved from the cohort start on', async () => {
    const before = await createApprovedApplication('2026-09-01T03:59:59.999Z')
    const atStart = await createApprovedApplication('2026-09-01T04:00:00.000Z')
    const nextYear = await createApprovedApplication('2027-01-15T15:00:00.000Z')

    const results = await NTHSApplicationRepo.getActiveCampaignPresidents(
      cohortStart,
      client
    )
    const ids = new Set(results.map((president) => president.userId))

    expect(ids.has(before.userId)).toBe(false)
    expect(ids.has(atStart.userId)).toBe(true)
    expect(ids.has(nextYear.userId)).toBe(true)
  })
})

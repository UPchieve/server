import { describe, test, expect, vi } from 'vitest'
import { getClient } from '../../db'
import { getUuid, Ulid } from '../../models/pgUtils'
import {
  createChapter,
  createTestUser,
  createTestVolunteer,
  sqlText,
  withRealTransaction,
} from './seed-utils'
import { createSchool } from '../api/people'
import { ANSWERS, HAND_ENTERED_SCHOOL } from '../api/nths/chapters'
import * as NTHSApplicationService from '../../services/NTHSApplicationService'
import * as NTHSApplicationRepo from '../../models/NTHSApplication'
import * as NTHSGroupsService from '../../services/NTHSGroupsService'
import { NTHSApplicationIneligibilityReason } from '../../services/NTHSApplicationService'
import {
  insertSchoolAffiliation,
  NTHSCandidateApplicationStatus,
} from '../../models/NTHSGroups'
import { GRADES } from '../../constants/user'
import { NTHSApplicationExistsError } from '../../models/Errors'

vi.mock(import('../../services/MailService'))

const client = getClient()

async function createCoach(): Promise<Ulid> {
  const { id } = await createTestUser(client)
  await createTestVolunteer(client, id)
  return id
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

describe('submitCandidateApplication', () => {
  test('rolls the grade level back when the insert is rejected', async () => {
    const userId = await createCoach()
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
      NTHSApplicationService.submitCandidateApplication({
        userId,
        unlistedSchool: HAND_ENTERED_SCHOOL,
        gradeLevel: GRADES.TWELVETH,
        responses: ANSWERS,
      })
    ).rejects.toThrow(NTHSApplicationExistsError)
    expect(await gradeLevelOf(userId)).toBe(GRADES.NINTH)
  })
})

describe('getApplicationEligibility', () => {
  // Reading only the latest row would hand a candidate whose history ends in a
  // denial a second application.
  test('keeps blocking a coach with several decided applications', async () => {
    const userId = await createCoach()
    await insertApplicationRow(userId, NTHSCandidateApplicationStatus.approved)
    await insertApplicationRow(userId, NTHSCandidateApplicationStatus.denied)

    const { eligible, reasons } =
      await NTHSApplicationService.getApplicationEligibility(userId)

    expect(eligible).toBe(false)
    expect(reasons).toEqual([NTHSApplicationIneligibilityReason.alreadyApplied])
  })

  // Closing a chapter through the app sets closed_at and released_at together,
  // and each row here tests one column alone.
  test.each([
    [
      'the chapter closed',
      `UPDATE nths_groups SET closed_at = NOW() WHERE id = $1`,
    ],
    [
      'the school released',
      `UPDATE nths_group_school_affiliation SET released_at = NOW() WHERE nths_group_id = $1`,
    ],
  ])('a school is free with only %s', async (_label, sql) => {
    const schoolId = await createSchool()
    const nthsGroupId = await createChapter(client)
    await insertSchoolAffiliation({
      nthsGroupId,
      schoolId,
      status: 'UNAFFILIATED',
    })
    const applicant = await createCoach()
    const eligibility = async () =>
      (
        await NTHSApplicationService.getApplicationEligibility(
          applicant,
          schoolId
        )
      ).eligible
    expect(await eligibility()).toBe(false)

    await client.query(sql, [nthsGroupId])

    expect(await eligibility()).toBe(true)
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

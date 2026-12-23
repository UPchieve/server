import { beforeEach, describe, expect, test, vi } from 'vitest'
import { USER_BAN_TYPES } from '../../../constants'
import { GRADES } from '../../../constants/user'
import { getClient } from '../../../db'
import { Ulid } from '../../../models/pgUtils'
import { VolunteerOccupations } from '../../../models/Volunteer'
import { getNthsStudentConversionChapterId } from '../../../services/FeatureFlagService'
import { setUpApi, signedInAs, signedOut } from '../app'
import { createCoach, createStudent, createTeacher, emailOf } from '../people'
import {
  addMember,
  Chapter,
  closeChapter,
  createApprovedApplicant,
  foundChapter,
  joinByInvite,
  leaveChapter,
  membershipOf,
  removeMember,
} from './chapters'

const JOIN = '/api-public/nths-groups/join'
const JOIN_AS_STUDENT = '/api/nths-groups/invite/student'
const JOIN_AT_LARGE = '/api/nths-groups/at-large/member'

beforeEach(setUpApi)

const CURRENT_MEMBER = { role: 'member', title: null, current: true }

async function rolesOf(userId: Ulid): Promise<string[]> {
  const { body } = await signedInAs(userId).get('/api/user').expect(200)
  return body.user.roles.sort()
}

function joinAsStudent(userId: Ulid, inviteCode: string) {
  return signedInAs(userId).post(JOIN_AS_STUDENT, { inviteCode })
}

describe('looking up an invite', () => {
  test('names the chapter without handing back its invite code', async () => {
    const chapter = await foundChapter()

    const { body } = await signedOut
      .get(`/api-public/nths-groups/${chapter.inviteCode}`)
      .expect(200)

    expect(body.NTHSGroup).toMatchObject({
      id: chapter.id,
      name: expect.any(String),
      closedAt: null,
    })
    expect(body.NTHSGroup).not.toHaveProperty('inviteCode')
  })

  test('says when the chapter has closed', async () => {
    const chapter = await foundChapter()
    await closeChapter(chapter)

    const { body } = await signedOut
      .get(`/api-public/nths-groups/${chapter.inviteCode}`)
      .expect(200)

    expect(body.NTHSGroup.closedAt).toEqual(expect.any(String))
  })

  test('refuses a code no chapter has', async () => {
    await signedOut.get('/api-public/nths-groups/NOPE99').expect(422)
  })
})

describe('a coach joining by invite', () => {
  test('becomes a member with no title', async () => {
    const chapter = await foundChapter()
    const coach = await createCoach()

    const { status, body } = await joinByInvite(coach, chapter.inviteCode)

    expect(status).toBe(200)
    expect(body.groups).toHaveLength(1)
    expect(body.groups[0].groupInfo.id).toBe(chapter.id)
    expect(await membershipOf(chapter, coach)).toEqual(CURRENT_MEMBER)
  })

  test('stays in the chapter they already have', async () => {
    const first = await foundChapter()
    const second = await foundChapter()
    const coach = await addMember(first)

    const { status, body } = await joinByInvite(coach, second.inviteCode)

    expect(status).toBe(200)
    expect(body.NTHSGroup.groupInfo.id).toBe(first.id)
    expect(await membershipOf(second, coach)).toBeUndefined()
    expect(await membershipOf(first, coach)).toEqual(CURRENT_MEMBER)
  })

  test('is refused when they are not a high school student', async () => {
    const chapter = await foundChapter()
    const coach = await createCoach({
      occupation: VolunteerOccupations.UNDERGRAD_STUDENT,
    })

    expect((await joinByInvite(coach, chapter.inviteCode)).status).toBe(422)
    expect(await membershipOf(chapter, coach)).toBeUndefined()
  })

  test.each([
    ['left', leaveChapter],
    ['were removed', removeMember],
  ])(
    'cannot rejoin a chapter after they %s, but can join another',
    async (_how, endMembership) => {
      const chapter = await foundChapter()
      const another = await foundChapter()
      const coach = await addMember(chapter)
      await endMembership(chapter, coach).expect(204)

      const { status, body } = await joinByInvite(coach, chapter.inviteCode)
      expect(status).toBe(403)
      expect(body.code).toBe('NTHS_FORMER_MEMBER')
      expect(await membershipOf(chapter, coach)).toMatchObject({
        current: false,
      })

      await joinByInvite(coach, another.inviteCode)
      expect(await membershipOf(another, coach)).toEqual(CURRENT_MEMBER)
    }
  )

  test('can join after their approval to start a chapter has lapsed', async () => {
    const chapter = await foundChapter()
    const applicant = await createApprovedApplicant()
    await getClient().query(
      `UPDATE nths_candidate_applications
          SET activated_at = NOW() - INTERVAL '31 days' WHERE user_id = $1`,
      [applicant]
    )
    await signedInAs(applicant).post('/api/nths-groups/new').expect(422)

    await joinByInvite(applicant, chapter.inviteCode)

    expect(await membershipOf(chapter, applicant)).toEqual(CURRENT_MEMBER)
  })

  test('is refused by a closed chapter', async () => {
    const chapter = await foundChapter()
    await closeChapter(chapter)
    const coach = await createCoach()

    expect((await joinByInvite(coach, chapter.inviteCode)).status).toBe(403)
    expect(await membershipOf(chapter, coach)).toBeUndefined()
  })
})

describe('anyone else using the coach invite', () => {
  test('a student is told to add coach access first', async () => {
    const chapter = await foundChapter()
    const student = await createStudent({ grade: GRADES.TENTH })

    const { status, body } = await joinByInvite(student, chapter.inviteCode)

    expect(status).toBe(403)
    expect(body.code).toBe('NTHS_STUDENT_CONVERSION_REQUIRED')
    expect(await membershipOf(chapter, student)).toBeUndefined()
  })

  test('a teacher is refused', async () => {
    const chapter = await foundChapter()
    const teacher = await createTeacher()

    expect((await joinByInvite(teacher, chapter.inviteCode)).status).toBe(403)
    expect(await membershipOf(chapter, teacher)).toBeUndefined()
  })

  test('a signed-out visitor is told which account to sign in to, and nobody joins', async () => {
    const chapter = await foundChapter()
    const coach = await createCoach()
    const student = await createStudent()
    const visit = async (email: string) => {
      const { body } = await signedOut
        .post(JOIN, { inviteCode: chapter.inviteCode, email })
        .expect(200)
      return body
    }

    expect(await visit(await emailOf(coach))).toEqual({
      isExistingVolunteer: true,
    })
    expect(await visit(await emailOf(student))).toEqual({
      isExistingVolunteer: false,
      isExistingStudent: true,
    })
    expect(await visit('nobody-has-this@example.org')).toEqual({
      isExistingVolunteer: false,
      isExistingStudent: false,
    })
    expect(await membershipOf(chapter, coach)).toBeUndefined()
  })

  test("a signed-in coach giving someone else's email adds neither of them", async () => {
    const chapter = await foundChapter()
    const coach = await createCoach()
    const other = await createCoach()

    await signedInAs(coach)
      .post(JOIN, {
        inviteCode: chapter.inviteCode,
        email: await emailOf(other),
      })
      .expect(200)

    expect(await membershipOf(chapter, coach)).toBeUndefined()
    expect(await membershipOf(chapter, other)).toBeUndefined()
  })
})

describe('a student joining by invite', () => {
  test('gains a coach account and joins', async () => {
    const chapter = await foundChapter()
    const student = await createStudent({ grade: GRADES.TENTH })

    await joinAsStudent(student, chapter.inviteCode).expect(200)

    expect(await membershipOf(chapter, student)).toEqual(CURRENT_MEMBER)
    expect(await rolesOf(student)).toEqual(['student', 'volunteer'])
  })

  test('can join the same chapter twice with no further effect', async () => {
    const chapter = await foundChapter()
    const student = await createStudent({ grade: GRADES.TENTH })

    await joinAsStudent(student, chapter.inviteCode).expect(200)
    await joinAsStudent(student, chapter.inviteCode).expect(200)

    expect(await membershipOf(chapter, student)).toEqual(CURRENT_MEMBER)
  })

  test('must be signed in', async () => {
    const { inviteCode } = await foundChapter()

    await signedOut.post(JOIN_AS_STUDENT, { inviteCode }).expect(401)
  })

  test('is asked for a grade when none is on file', async () => {
    const chapter = await foundChapter()
    const student = await createStudent()

    const { body } = await joinAsStudent(student, chapter.inviteCode).expect(
      422
    )

    expect(body.code).toBe('NTHS_GRADE_REQUIRED')
    expect(await rolesOf(student)).toEqual(['student'])
  })

  test.each([
    ['below high school', () => createStudent({ grade: GRADES.EIGHTH })],
    [
      'banned',
      () =>
        createStudent({
          grade: GRADES.TENTH,
          banType: USER_BAN_TYPES.COMPLETE,
        }),
    ],
    ['not a student', () => createCoach()],
  ])(
    'is refused when %s, and keeps the roles they had',
    async (_name, create) => {
      const chapter = await foundChapter()
      const userId = await create()
      const before = await rolesOf(userId)

      await joinAsStudent(userId, chapter.inviteCode).expect(403)

      expect(await membershipOf(chapter, userId)).toBeUndefined()
      expect(await rolesOf(userId)).toEqual(before)
    }
  )

  test('is refused by a closed chapter and by an unknown code', async () => {
    const closed = await foundChapter()
    await closeChapter(closed)
    const student = await createStudent({ grade: GRADES.TENTH })

    await joinAsStudent(student, closed.inviteCode).expect(403)
    await joinAsStudent(student, 'NOPE99').expect(422)

    expect(await membershipOf(closed, student)).toBeUndefined()
    expect(await rolesOf(student)).toEqual(['student'])
  })

  test('cannot join a second chapter', async () => {
    const first = await foundChapter()
    const second = await foundChapter()
    const student = await createStudent({ grade: GRADES.TENTH })
    await joinAsStudent(student, first.inviteCode).expect(200)

    await joinAsStudent(student, second.inviteCode).expect(422)

    expect(await membershipOf(second, student)).toBeUndefined()
    expect(await membershipOf(first, student)).toEqual(CURRENT_MEMBER)
  })

  test('cannot rejoin a chapter they left', async () => {
    const chapter = await foundChapter()
    const student = await createStudent({ grade: GRADES.TENTH })
    await joinAsStudent(student, chapter.inviteCode).expect(200)
    await leaveChapter(chapter, student).expect(204)

    const { body } = await joinAsStudent(student, chapter.inviteCode).expect(
      403
    )

    expect(body.code).toBe('NTHS_FORMER_MEMBER')
    expect(await membershipOf(chapter, student)).toMatchObject({
      current: false,
    })
  })
})

describe('a student joining the at-large chapter', () => {
  async function foundAtLarge() {
    const chapter = await foundChapter()
    vi.mocked(getNthsStudentConversionChapterId).mockResolvedValue(chapter.id)
    return chapter
  }

  test('gains a coach account and joins', async () => {
    const atLarge = await foundAtLarge()
    const student = await createStudent({ grade: GRADES.NINTH })

    await signedInAs(student).post(JOIN_AT_LARGE).expect(201)

    expect(await membershipOf(atLarge, student)).toEqual(CURRENT_MEMBER)
    expect(await rolesOf(student)).toEqual(['student', 'volunteer'])
  })

  test('must be signed in', async () => {
    await signedOut.post(JOIN_AT_LARGE).expect(401)
  })

  test('is refused below high school', async () => {
    const atLarge = await foundAtLarge()
    const student = await createStudent({ grade: GRADES.EIGHTH })

    await signedInAs(student).post(JOIN_AT_LARGE).expect(403)

    expect(await membershipOf(atLarge, student)).toBeUndefined()
  })

  test('is refused once they coach in another chapter', async () => {
    const chapter = await foundChapter()
    const atLarge = await foundAtLarge()
    const student = await createStudent({ grade: GRADES.TENTH })
    await joinAsStudent(student, chapter.inviteCode).expect(200)

    await signedInAs(student).post(JOIN_AT_LARGE).expect(403)

    expect(await membershipOf(atLarge, student)).toBeUndefined()
  })

  test('is refused once that chapter has closed', async () => {
    const atLarge = await foundAtLarge()
    await closeChapter(atLarge)
    const student = await createStudent({ grade: GRADES.NINTH })

    await signedInAs(student).post(JOIN_AT_LARGE).expect(403)

    expect(await membershipOf(atLarge, student)).toBeUndefined()
    expect(await rolesOf(student)).toEqual(['student'])
  })
})

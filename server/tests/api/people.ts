import { faker } from '@faker-js/faker'
import { getClient } from '../../db'
import { USER_BAN_TYPES } from '../../constants'
import { GRADES } from '../../constants/user'
import { Ulid } from '../../models/pgUtils'
import { getUserById, insertUserRoleByUserId } from '../../models/User'
import { upsertUserGradeLevel } from '../../models/UsersGradeLevels'
import {
  insertVolunteerOccupations,
  updateVolunteerApproved,
  updateVolunteerOnboarded,
  VolunteerOccupations,
} from '../../models/Volunteer'
import { getName } from '../mocks/generate'
import {
  createTestStudent,
  createTestTeacher,
  createTestUser,
  createTestVolunteer,
} from '../database/seed-utils'
import deidentifyUser from '../../worker/jobs/deidentify-user'
import { signedInAs } from './app'

export type CoachOptions = {
  occupation?: VolunteerOccupations
  onboarded?: boolean
  approved?: boolean
  banType?: USER_BAN_TYPES
}

export async function createCoach({
  occupation = VolunteerOccupations.HIGH_SCHOOL_STUDENT,
  onboarded = true,
  approved = true,
  banType,
}: CoachOptions = {}): Promise<Ulid> {
  const client = getClient()
  const { id } = await createTestUser(client, { banType })
  await insertUserRoleByUserId(id, 'volunteer')
  await createTestVolunteer(client, id)
  if (onboarded) await updateVolunteerOnboarded(id, client)
  await updateVolunteerApproved(id, approved)
  await insertVolunteerOccupations(id, [occupation], client)
  return id
}

type StudentOptions = { grade?: GRADES; banType?: USER_BAN_TYPES }

export async function createStudent({
  grade,
  banType,
}: StudentOptions = {}): Promise<Ulid> {
  const { user_id: id } = await createTestStudent(getClient(), { banType })
  await insertUserRoleByUserId(id, 'student')
  if (grade) await upsertUserGradeLevel(id, grade)
  return id
}

export async function createTeacher(): Promise<Ulid> {
  const client = getClient()
  const { id } = await createTestUser(client)
  await insertUserRoleByUserId(id, 'teacher')
  await createTestTeacher(id, client)
  return id
}

export async function createStaff(): Promise<Ulid> {
  const id = await createCoach()
  await insertUserRoleByUserId(id, 'admin')
  return id
}

export async function deleteAccount(userId: Ulid) {
  await signedInAs(userId).delete('/api/user').expect(200)
  await deidentifyUser({ data: { userId } } as Parameters<
    typeof deidentifyUser
  >[0])
}

export async function createSchool(
  name = `${getName()} ${faker.string.alphanumeric(8)}`
): Promise<Ulid> {
  const { rows } = await getClient().query(
    `INSERT INTO schools (id, name, city_id) VALUES (gen_random_uuid(), $1, 1) RETURNING id`,
    [name]
  )
  return rows[0].id
}

export async function emailOf(userId: Ulid): Promise<string> {
  const user = await getUserById(userId, { includeDeactivated: false })
  return user!.email
}

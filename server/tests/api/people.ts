import { faker } from '@faker-js/faker'
import { getClient } from '../../db'
import { USER_BAN_TYPES } from '../../constants'
import { Ulid } from '../../models/pgUtils'
import { getUserById, insertUserRoleByUserId } from '../../models/User'
import {
  insertVolunteerOccupations,
  updateVolunteerApproved,
  updateVolunteerOnboarded,
  VolunteerOccupations,
} from '../../models/Volunteer'
import { getName } from '../mocks/generate'
import {
  createTestStudent,
  createTestUser,
  createTestVolunteer,
} from '../database/seed-utils'

type CoachOptions = {
  onboarded?: boolean
  approved?: boolean
  banType?: USER_BAN_TYPES
}

export async function createCoach({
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
  await insertVolunteerOccupations(
    id,
    [VolunteerOccupations.HIGH_SCHOOL_STUDENT],
    client
  )
  return id
}

export async function createStudent(): Promise<Ulid> {
  const { user_id: id } = await createTestStudent(getClient())
  await insertUserRoleByUserId(id, 'student')
  return id
}

export async function createSchool(): Promise<Ulid> {
  const { rows } = await getClient().query(
    `INSERT INTO schools (id, name, city_id) VALUES (gen_random_uuid(), $1, 1) RETURNING id`,
    [`${getName()} ${faker.string.alphanumeric(8)}`]
  )
  return rows[0].id
}

export async function emailOf(userId: Ulid): Promise<string> {
  const user = await getUserById(userId, { includeDeactivated: false })
  return user!.email
}

// One bad pending student in a teacher's Clever sections doesn't stop the
// teacher's classes from syncing.

import { test, expect } from 'vitest'
import { faker } from '@faker-js/faker'
import { getClient } from '../../db'
import { Ulid } from '../../models/pgUtils'
import * as CleverAPIService from '../../services/CleverAPIService'
import * as CleverRosterService from '../../services/CleverRosterService'
import { getEmail } from '../mocks/generate'
import {
  createTestStudent,
  createTestTeacher,
  createTestUser,
} from './seed-utils'

const client = getClient()

test('a pending student listed twice in a section does not stop the sync', async () => {
  const teacher = await createTestUser(client)
  await createTestTeacher(teacher.id, client)
  const student = await createPendingCleverStudent()
  const sections = [
    buildSection([student.id, student.id]),
    buildSection([student.id]),
  ]

  await expect(
    CleverRosterService.rosterTeacherClasses(teacher.id, sections, [student])
  ).resolves.toBeUndefined()
  expect(await getCleverSync(teacher.id)).toEqual({
    classes: sections.map((s) => s.id).sort(),
    synced: true,
  })
})

test('a pending student with no last name does not stop the sync', async () => {
  const teacher = await createTestUser(client)
  await createTestTeacher(teacher.id, client)
  const student = await createPendingCleverStudent()
  const noLastName = {
    ...student,
    name: { first: student.name.first } as typeof student.name,
  }
  const sections = [buildSection([student.id]), buildSection([student.id])]

  await expect(
    CleverRosterService.rosterTeacherClasses(teacher.id, sections, [noLastName])
  ).resolves.toBeUndefined()
  expect(await getCleverSync(teacher.id)).toEqual({
    classes: sections.map((s) => s.id).sort(),
    synced: true,
  })
})

// Their own account, under the email Clever has for them, not linked to Clever.
async function createPendingCleverStudent(): Promise<CleverAPIService.TCleverRosterStudent> {
  const email = getEmail()
  await createTestStudent(client, { email })
  return {
    id: faker.database.mongodbObjectId(),
    email,
    name: { first: faker.person.firstName(), last: faker.person.lastName() },
    roles: { student: { grade: '8' } },
  }
}

function buildSection(students: string[]): CleverAPIService.TCleverRosterClass {
  return {
    id: faker.database.mongodbObjectId(),
    name: `English, Class ${faker.number.int({ min: 100, max: 999 })}`,
    subject: 'english/language arts',
    students,
  }
}

async function getCleverSync(teacherId: Ulid) {
  const { rows } = await client.query(
    `SELECT
       ARRAY(SELECT tc.clever_id FROM teacher_classes tc WHERE tc.user_id = tp.user_id ORDER BY tc.clever_id) AS classes,
       tp.last_successful_clever_sync IS NOT NULL AS synced
     FROM teacher_profiles tp
     WHERE tp.user_id = $1`,
    [teacherId]
  )
  return rows[0]
}

// A teacher's Clever sync with nothing changed in Clever leaves the class's
// pending students as they were.

import { test, expect } from 'vitest'
import { faker } from '@faker-js/faker'
import { getClient } from '../../db'
import * as CleverAPIService from '../../services/CleverAPIService'
import * as CleverRosterService from '../../services/CleverRosterService'
import { getEmail } from '../mocks/generate'
import {
  createTestStudent,
  createTestTeacher,
  createTestUser,
} from './seed-utils'

const client = getClient()

test('syncing an unchanged Clever roster does not rewrite its pending students', async () => {
  const teacher = await createTestUser(client)
  await createTestTeacher(teacher.id, client)
  // Their own account, under the email Clever has for them, not linked to Clever.
  const email = getEmail()
  await createTestStudent(client, { email })
  const student: CleverAPIService.TCleverRosterStudent = {
    id: faker.database.mongodbObjectId(),
    email,
    name: { first: faker.person.firstName(), last: faker.person.lastName() },
    roles: { student: { grade: '8' } },
  }
  const section: CleverAPIService.TCleverRosterClass = {
    id: faker.database.mongodbObjectId(),
    name: 'English, Class 802',
    subject: 'english/language arts',
    students: [student.id],
  }
  await CleverRosterService.rosterTeacherClasses(
    teacher.id,
    [section],
    [student]
  )
  const pendingAfterFirstSync = await getPendingRows(section.id)
  expect(pendingAfterFirstSync).toHaveLength(1)

  await CleverRosterService.rosterTeacherClasses(
    teacher.id,
    [section],
    [student]
  )

  expect(await getPendingRows(section.id)).toEqual(pendingAfterFirstSync)
})

async function getPendingRows(cleverSectionId: string) {
  const { rows } = await client.query(
    `SELECT pr.clever_student_id, pr.updated_at::text
     FROM pending_roster pr
     JOIN teacher_classes tc ON tc.id = pr.class_id
     WHERE tc.clever_id = $1`,
    [cleverSectionId]
  )
  return rows
}

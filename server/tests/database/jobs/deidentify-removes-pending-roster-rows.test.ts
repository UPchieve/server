// Deleting a pending student's account removes her name and Clever id from
// every class she was pending in.

import { test, expect, vi } from 'vitest'
import { faker } from '@faker-js/faker'
import { Job } from 'bull'
import { getClient } from '../../../db'
import { Ulid } from '../../../models/pgUtils'
import * as CleverAPIService from '../../../services/CleverAPIService'
import * as CleverRosterService from '../../../services/CleverRosterService'
import deidentifyUserJob from '../../../worker/jobs/deidentify-user'
import { getEmail } from '../../mocks/generate'
import {
  createTestStudent,
  createTestTeacher,
  createTestUser,
} from '../seed-utils'

vi.mock(import('../../../services/MailService'))
vi.mock(import('../../../services/AwsService'))

const client = getClient()

test('deidentifying a pending student removes her pending roster rows', async () => {
  // Her own account, never linked to Clever.
  const email = getEmail()
  const student = await createTestStudent(client, { email })
  const cleverStudent: CleverAPIService.TCleverRosterStudent = {
    id: faker.database.mongodbObjectId(),
    email,
    name: { first: faker.person.firstName(), last: faker.person.lastName() },
    roles: { student: { grade: '8' } },
  }
  const sections = [
    ['English, Class 802', 'english/language arts'],
    ['Mathematics, Class 802', 'math'],
  ]
  for (const [name, subject] of sections) {
    const teacher = await createTestUser(client)
    await createTestTeacher(teacher.id, client)
    await CleverRosterService.rosterTeacherClasses(
      teacher.id,
      [
        {
          id: faker.database.mongodbObjectId(),
          name,
          subject,
          students: [cleverStudent.id],
        },
      ],
      [cleverStudent]
    )
  }
  expect(await getPendingRows(cleverStudent.id)).toHaveLength(2)

  await deidentifyUserJob(createJob(student.user_id))

  expect(await getPendingRows(cleverStudent.id)).toEqual([])
})

async function getPendingRows(cleverStudentId: string) {
  const { rows } = await client.query(
    'SELECT clever_student_id, first_name, last_name FROM pending_roster WHERE clever_student_id = $1',
    [cleverStudentId]
  )
  return rows
}

function createJob(userId: Ulid) {
  return { data: { userId } } as Job
}

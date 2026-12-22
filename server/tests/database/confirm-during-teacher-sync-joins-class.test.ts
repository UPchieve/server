// A student who confirms her account while her teacher's Clever sync is still
// running joins the class.
//
// A race, forced: her confirm (linkPendingSsoForUser, what our /auth routes
// call once she proves the account) runs right after the sync looks her up by
// email and finds her pending, and before it writes the class and its pending
// rows.

import { test, expect, vi } from 'vitest'
import { faker } from '@faker-js/faker'
import { getClient } from '../../db'
import * as CleverAPIService from '../../services/CleverAPIService'
import * as CleverRosterService from '../../services/CleverRosterService'
import * as PendingRosterRepo from '../../models/PendingRoster'
import * as PendingRosterService from '../../services/PendingRosterService'
import * as FederatedCredentialService from '../../services/FederatedCredentialService'
import * as SsoLinkService from '../../services/SsoLinkService'
import * as StudentService from '../../services/StudentService'
import { getEmail } from '../mocks/generate'
import {
  createTestStudent,
  createTestTeacher,
  createTestTeacherClass,
  createTestUser,
} from './seed-utils'

const client = getClient()

test('a student who confirms her account while her teacher is syncing joins the class', async () => {
  const teacher = await createTestUser(client)
  await createTestTeacher(teacher.id, client)
  // Her own account, not linked to Clever yet.
  const email = getEmail()
  const student = await createTestStudent(client, { email })
  const cleverStudent: CleverAPIService.TCleverRosterStudent = {
    id: faker.database.mongodbObjectId(),
    email,
    name: { first: faker.person.firstName(), last: faker.person.lastName() },
    roles: { student: { grade: '8' } },
  }
  const section: CleverAPIService.TCleverRosterClass = {
    id: faker.database.mongodbObjectId(),
    name: 'English, Class 802',
    subject: 'english/language arts',
    students: [cleverStudent.id],
  }

  const getStudentByEmail = StudentService.getStudentByEmail
  let linkedMidSync: string | undefined
  vi.spyOn(StudentService, 'getStudentByEmail').mockImplementation(
    async (lookupEmail, tc) => {
      const found = await getStudentByEmail(lookupEmail, tc)
      if (lookupEmail === email && !linkedMidSync) {
        linkedMidSync = await SsoLinkService.linkPendingSsoForUser(
          {
            userId: student.user_id,
            profileId: cleverStudent.id,
            issuer: FederatedCredentialService.Issuer.CLEVER,
            provider: 'clever',
            createdAt: Date.now(),
          },
          student.user_id
        )
      }
      return found
    }
  )

  await CleverRosterService.rosterTeacherClasses(
    teacher.id,
    [section],
    [cleverStudent]
  )

  expect(linkedMidSync).toBe('clever')
  expect(await getClassRoster(section.id)).toEqual({
    members: [student.user_id],
    pending: [],
  })
})

test("a student's claim waits for a teacher's sync that is writing her pending row", async () => {
  const student = await createTestStudent(client)
  const teacherClass = await createTestTeacherClass(client)
  const cleverStudentId = faker.database.mongodbObjectId()

  // The sync: it holds the lock and has written her pending row, but hasn't
  // committed yet.
  const sync = await client.connect()
  let claim: Promise<void> | undefined
  try {
    await sync.query('BEGIN')
    await PendingRosterRepo.lockStudentAccounts([student.user_id], sync)
    await PendingRosterRepo.upsertPendingRosterStudents(
      teacherClass.id,
      [
        {
          cleverStudentId,
          userId: student.user_id,
          firstName: 'First',
          lastName: 'Last',
        },
      ],
      sync
    )

    // She links Clever and claims while the sync is still running.
    claim = PendingRosterService.claimPendingCleverRoster(
      cleverStudentId,
      student.user_id
    )
    await new Promise((resolve) => setTimeout(resolve, 100))
    await sync.query('COMMIT')
  } finally {
    sync.release()
  }
  await claim

  const { rows } = await client.query(
    `SELECT
       ARRAY(SELECT user_id::text FROM student_classes WHERE class_id = $1) AS members,
       ARRAY(SELECT clever_student_id FROM pending_roster WHERE class_id = $1) AS pending`,
    [teacherClass.id]
  )
  expect(rows[0]).toEqual({ members: [student.user_id], pending: [] })
})

async function getClassRoster(cleverSectionId: string) {
  const { rows } = await client.query(
    `SELECT
       ARRAY(SELECT sc.user_id::text FROM student_classes sc WHERE sc.class_id = tc.id) AS members,
       ARRAY(SELECT pr.clever_student_id FROM pending_roster pr WHERE pr.class_id = tc.id) AS pending
     FROM teacher_classes tc
     WHERE tc.clever_id = $1`,
    [cleverSectionId]
  )
  return rows[0]
}

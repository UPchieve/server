// A Clever student whose email matches their deactivated UPchieve account
// confirms the account like any other, then joins their teacher's class.

import { test, expect } from 'vitest'
import { faker } from '@faker-js/faker'
import type { Request } from 'express'
import { getClient } from '../../db'
import { USER_ROLES_TYPE } from '../../constants'
import type { TCleverPassportProfile } from '../../router/auth/clever-strategy'
import { handleSSOStrategy } from '../../router/auth/passport-auth-middleware'
import * as CleverAPIService from '../../services/CleverAPIService'
import * as CleverRosterService from '../../services/CleverRosterService'
import * as FederatedCredentialService from '../../services/FederatedCredentialService'
import * as SsoLinkService from '../../services/SsoLinkService'
import {
  holdPendingSsoLink,
  PendingSsoLink,
  SessionWithSsoData,
  SsoProviderNames,
} from '../../utils/auth-utils'
import { getEmail } from '../mocks/generate'
import {
  createTestStudent,
  createTestTeacher,
  createTestUser,
} from './seed-utils'

const client = getClient()

test('a Clever student whose email matches a deactivated account confirms it and joins the class', async () => {
  const teacher = await createTestUser(client)
  await createTestTeacher(teacher.id, client)
  const email = getEmail()
  const student = await createTestStudent(client, { email })
  await client.query('UPDATE users SET deactivated = TRUE WHERE id = $1', [
    student.user_id,
  ])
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

  await CleverRosterService.rosterTeacherClasses(
    teacher.id,
    [section],
    [cleverStudent]
  )
  // Their Clever sign-in holds for them to prove the account is theirs.
  const pendingLink = await signInWithClever(cleverStudent)
  expect(pendingLink).toEqual(
    expect.objectContaining({
      userId: student.user_id,
      profileId: cleverStudent.id,
    })
  )

  // The confirm page finds the held account and a way to prove it's theirs.
  const session: SessionWithSsoData = {} as SessionWithSsoData
  holdPendingSsoLink(session, { ...pendingLink!, provider: 'clever' })
  const held = await SsoLinkService.getPendingLinkWithUser(session)
  expect(held?.user.id).toBe(student.user_id)
  expect(await SsoLinkService.getPendingLinkProof(held!.user)).not.toBe('none')

  // They prove it, which links Clever.
  const linked = await SsoLinkService.linkPendingSsoForUser(
    held!.link,
    student.user_id
  )

  expect(linked).toBe('clever')
  expect(await getClassMembers(section.id)).toEqual([student.user_id])
})

async function signInWithClever(
  cleverStudent: CleverAPIService.TCleverRosterStudent
) {
  const profile = {
    id: cleverStudent.id,
    displayName: `${cleverStudent.name.first} ${cleverStudent.name.last}`,
    emails: [{ value: cleverStudent.email }],
    issuer: FederatedCredentialService.Issuer.CLEVER,
    name: {
      givenName: cleverStudent.name.first,
      familyName: cleverStudent.name.last,
    },
    provider: 'Clever',
    userType: 'student',
    gradeLevel: CleverRosterService.cleverGradeToUpchieveGrade(
      cleverStudent.roles.student.grade
    ),
  } as TCleverPassportProfile
  let info:
    | { pendingLink?: Omit<PendingSsoLink, 'provider' | 'createdAt'> }
    | undefined
  await handleSSOStrategy(
    { session: {} } as Request,
    profile,
    (_err: unknown, _user: unknown, result: typeof info) => {
      info = result
    },
    {
      providerName: SsoProviderNames.CLEVER,
      isStudent: (userType: USER_ROLES_TYPE) => userType === 'student',
      isTeacher: (userType: USER_ROLES_TYPE) => userType === 'teacher',
      rosterTeacherFn: CleverRosterService.rosterTeacherClasses,
    }
  )
  return info?.pendingLink
}

async function getClassMembers(cleverSectionId: string) {
  const { rows } = await client.query(
    `SELECT sc.user_id
     FROM student_classes sc
     JOIN teacher_classes tc ON tc.id = sc.class_id
     WHERE tc.clever_id = $1`,
    [cleverSectionId]
  )
  return rows.map((row) => row.user_id)
}

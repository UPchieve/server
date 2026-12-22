import { getClient, runInTransaction, TransactionClient } from '../db'
import {
  checkEmail,
  checkNames,
  checkPassword,
  checkValidPartnerEmailAddress,
  createResetToken,
  FedCred,
  hashPassword,
  RegisterStudentPayload,
  RegisterStudentWithPasswordPayload,
  RegisterStudentWithPGPayload,
  RegisterTeacherPayload,
  RegisterVolunteerPayload,
} from '../utils/auth-utils'
import {
  sendRosterStudentSetPasswordEmail,
  sendStudentParentGuardianCreatedAccountEmail,
} from './MailService'
import * as UserRepo from '../models/User'
import * as UsersSchoolsRepo from '../models/UsersSchools'
import * as UsersGradeLevelsRepo from '../models/UsersGradeLevels'
import * as StudentRepo from '../models/Student'
import * as StudentPartnerOrgRepo from '../models/StudentPartnerOrg'
import { createUPFByUserId } from '../models/UserProductFlags'
import { createAccountAction } from '../models/UserAction'
import * as SignUpSourceRepo from '../models/SignUpSource'
import * as RosterSisIdRepo from '../models/RosterSisId'
import { ACCOUNT_USER_ACTIONS, USER_ROLES_TYPE } from '../constants/user'
import { STUDENT_EVENTS, USER_EVENTS, USER_ROLES } from '../constants'
import { emitter } from './EventsService'
import { GetStudentPartnerOrgResult } from '../models/StudentPartnerOrg'
import { insertFederatedCredential } from '../models/FederatedCredential'
import * as AuthService from './AuthService'
import * as FederatedCredentialService from './FederatedCredentialService'
import { verifyEligibility } from './EligibilityService'
import * as TeacherService from './TeacherService'
import {
  createParentGuardian,
  linkParentGuardianToStudent,
} from '../models/ParentGuardian'
import { InputError } from '../models/Errors'
import { createTeacher } from '../models/Teacher'
import { getStudentCreationDisabledFeatureFlag } from './FeatureFlagService'
import {
  createUserVolunteerPartnerOrgInstance,
  createVolunteerProfile,
  getVolunteerPartnerOrgByKey,
} from '../models/Volunteer'
import * as VolunteerService from './VolunteerService'
import * as ReferralService from './ReferralService'
import * as NTHSGroupsService from './NTHSGroupsService'
import type { NewUser } from '../types/users'
import { numberToGradeLevel } from '../utils/grade-levels'
import { Issuer } from './FederatedCredentialService'

export interface RosterStudentPayload {
  cleverId?: string
  sisId?: string
  email: string
  firstName: string
  gradeLevel: string
  lastName: string
  password?: string
  proxyEmail?: string
  deactivatedOn?: string
}
export interface CreateStudentFedCredPayload {
  email: string
  firstName: string
  gradeLevel?: string
  lastName: string
  schoolId?: string
  studentPartnerOrg?: string
  profileId: string
  issuer: string
}

type DeactivationPlan =
  | { kind: 'preUpsertFailure'; reason: string }
  | { kind: 'postUpsertFailure'; reason: string }
  | { kind: 'deactivate'; deactivatedOn: Date; spoPartnerId: string }

async function planDeactivation(
  student: RosterStudentPayload,
  schoolId: string,
  schoolSpo: GetStudentPartnerOrgResult | undefined
): Promise<DeactivationPlan | null> {
  if (!student.deactivatedOn?.trim()) return null

  const existing = await UserRepo.getUserIdByEmail(student.email)
  if (!existing) {
    return {
      kind: 'preUpsertFailure',
      reason: `Cannot deactivate ${student.email}: no existing account. To deactivate a student, the email must match an existing account. Remove the deactivatedOn value to create a new student.`,
    }
  }

  const d = new Date(student.deactivatedOn)
  if (Number.isNaN(d.getTime())) {
    return {
      kind: 'postUpsertFailure',
      reason: `could not parse deactivatedOn value "${student.deactivatedOn}"`,
    }
  }

  if (!schoolSpo) {
    return {
      kind: 'postUpsertFailure',
      reason: `Cannot deactivate ${student.email}: no student partner org is associated with school ${schoolId}.`,
    }
  }

  return {
    kind: 'deactivate',
    deactivatedOn: d,
    spoPartnerId: schoolSpo.partnerId,
  }
}

/**
 * Process a CSV-driven roster upload for a partner school.
 *
 * A single row can land in multiple result arrays. The expected combinations:
 *   - new student            → `created`
 *   - existing student       → `updated`
 *   - deactivation row       → `updated` + `deactivated` (the row may still
 *                              correct fields like gradeLevel on the way out)
 *   - deactivation row with an unparseable `deactivatedOn` or no school SPO
 *     → `updated` + `failed` (upsert applied, deactivation skipped, surfaced
 *     as a row-level failure with a `reason`)
 *   - deactivation row whose email has no existing account → `failed` only
 *     (skipped pre-flight so we never silently create an account)
 */
export async function rosterPartnerStudents(
  students: RosterStudentPayload[],
  schoolId: string,
  shouldSendPasswordResetEmail = true
) {
  const newUsers: {
    id: string
    email: string
    firstName: string
    passwordResetToken?: string
    proxyEmail?: string
  }[] = []
  const updatedUsers: {
    id: string
    email: string
  }[] = []
  const deactivatedUsers: {
    id: string
    email: string
  }[] = []
  const failedUsers: {
    email: string
    firstName: string
    reason?: string
  }[] = []

  const signUpSource = await SignUpSourceRepo.getSignUpSourceByName(
    'Roster',
    getClient()
  )

  const anyDeactivation = students.some((s) => !!s.deactivatedOn?.trim())
  const schoolSpo = anyDeactivation
    ? await StudentPartnerOrgRepo.getStudentPartnerOrgBySchoolId(
        getClient(),
        schoolId
      )
    : undefined

  for (const student of students) {
    const deactivationPlan = await planDeactivation(
      student,
      schoolId,
      schoolSpo
    )

    if (deactivationPlan?.kind === 'preUpsertFailure') {
      failedUsers.push({
        email: student.email,
        firstName: student.firstName,
        reason: deactivationPlan.reason,
      })
    } else {
      try {
        const upsertedUser = await runInTransaction(
          async (tc: TransactionClient) => {
            checkNames(student.firstName, student.lastName)
            await checkEmail(student.email)
            if (student.proxyEmail) await checkEmail(student.proxyEmail)
            if (student.password) {
              student.password = await hashPassword(student.password)
            }

            const passwordResetToken =
              // we aren't going to deactivate them
              deactivationPlan === null &&
              !student.password &&
              shouldSendPasswordResetEmail
                ? createResetToken()
                : undefined
            const userData = {
              email: student.email,
              emailVerified: true,
              firstName: student.firstName,
              lastName: student.lastName,
              password: student.password,
              passwordResetToken,
              proxyEmail: student.proxyEmail,
              signupSourceId: signUpSource?.id,
              verified: true,
            }
            const user = await upsertUser(
              userData,
              undefined,
              USER_ROLES.STUDENT,
              tc
            )

            const studentData = {
              userId: user.id,
              gradeLevel: numberToGradeLevel(parseInt(student.gradeLevel)),
              schoolId,
            }
            await upsertStudent(studentData, tc)

            if (student.cleverId) {
              await FederatedCredentialService.linkAccount(
                student.cleverId,
                FederatedCredentialService.Issuer.CLEVER,
                user.id,
                tc
              )
            }

            if (student.sisId) {
              await RosterSisIdRepo.saveRosterSisId(user.id, student.sisId, tc)
            }

            if (user.isCreated) {
              newUsers.push({ passwordResetToken, ...user })
            } else {
              updatedUsers.push(user)
            }

            return user
          }
        )

        if (deactivationPlan?.kind === 'postUpsertFailure') {
          failedUsers.push({
            email: student.email,
            firstName: student.firstName,
            reason: deactivationPlan.reason,
          })
        } else if (deactivationPlan?.kind === 'deactivate') {
          const deactivated =
            await StudentPartnerOrgRepo.deactivateUserStudentPartnerOrgInstance(
              getClient(),
              upsertedUser.id,
              deactivationPlan.spoPartnerId,
              deactivationPlan.deactivatedOn
            )
          if (deactivated) {
            deactivatedUsers.push({
              id: upsertedUser.id,
              email: upsertedUser.email,
            })
          } else {
            failedUsers.push({
              email: student.email,
              firstName: student.firstName,
              reason: `Cannot deactivate ${student.email}: user is not a member of the student partner org for school ${schoolId}.`,
            })
          }
        }
      } catch (err) {
        failedUsers.push({
          email: student.email,
          firstName: student.firstName,
          reason: err instanceof Error ? err.message : undefined,
        })
      }
    }
  }

  if (shouldSendPasswordResetEmail) {
    for (const user of newUsers) {
      if (user.passwordResetToken) {
        await sendRosterStudentSetPasswordEmail(
          user.proxyEmail ?? user.email,
          user.firstName,
          user.passwordResetToken
        )
      }
    }
  }

  return {
    failed: failedUsers,
    updated: updatedUsers,
    created: newUsers,
    deactivated: deactivatedUsers,
  }
}

function isTrustedNameIssuer(fedCred?: FedCred): boolean {
  return (
    fedCred?.issuer === Issuer.CLEVER || fedCred?.issuer === Issuer.CLASSLINK
  )
}

export async function verifyStudentData(
  data: RegisterStudentPayload,
  fedCred?: FedCred
) {
  await checkEmail(data.email)
  if (!isTrustedNameIssuer(fedCred)) {
    checkNames(data.firstName, data.lastName)
  }
  await AuthService.checkUser(data.email)
  if (usePassword(data)) {
    checkPassword(data.password)
  }
  if (!data.studentPartnerOrgKey) {
    await verifyEligibility(data.zipCode, data.schoolId)
  }
  if (data.ip && !data.studentPartnerOrgKey) {
    await AuthService.checkIpAddress(data.ip)
  }
  if (!usePassword(data) && !useResetToken(data) && !fedCred) {
    throw new InputError('No authentication method provided.')
  }
}
export async function registerStudent(
  data: RegisterStudentPayload,
  fedCred?: FedCred,
  tc?: TransactionClient
): Promise<NewUser> {
  const userId = data.phId

  const isDisableStudentCreationEnabled =
    await getStudentCreationDisabledFeatureFlag(userId as string)

  if (isDisableStudentCreationEnabled)
    throw new Error(`Sorry, we can't create a new account right now.`)

  await verifyStudentData(data, fedCred)
  const newStudent = await runInTransaction(async (tc: TransactionClient) => {
    const passwordResetToken = useResetToken(data)
      ? createResetToken()
      : undefined
    const userData = {
      email: data.email,
      emailVerified: !!fedCred,
      firstName: data.firstName,
      lastName: data.lastName,
      otherSignupSource: data.otherSignupSource,
      password: usePassword(data)
        ? await hashPassword(data.password)
        : undefined,
      passwordResetToken,
      referredByCode: data.referredByCode,
      signupSourceId: data.signupSourceId,
      verified: !!fedCred,
    }
    const user = await createUser(
      {
        userData,
        fedCred,
        ip: data.ip,
        role: USER_ROLES.STUDENT,
      },
      tc
    )

    let teacherSchoolId
    if (data.classCode) {
      teacherSchoolId = await TeacherService.getTeacherSchoolIdFromClassCode(
        data.classCode,
        tc
      )
    }

    const studentData = {
      userId: user.id,
      gradeLevel: data.gradeLevel,
      schoolId: data.schoolId ?? teacherSchoolId,
      studentPartnerOrgKey: data.studentPartnerOrgKey,
      studentPartnerOrgSiteName: data.studentPartnerOrgSiteName,
      zipCode: data.zipCode,
    }
    await upsertStudent(studentData, tc)

    if (data.classCode) {
      await TeacherService.addStudentToTeacherClassByClassCode(
        user.id,
        data.classCode,
        tc
      )
    }

    if (useParentGuardianEmail(data) && passwordResetToken) {
      const parentGuardian = await createParentGuardian(
        data.parentGuardianEmail,
        tc
      )
      await linkParentGuardianToStudent(parentGuardian.id, user.id, tc)
      await sendStudentParentGuardianCreatedAccountEmail(
        data.email,
        passwordResetToken
      )
    }

    return user
  }, tc)

  emitter.emit(USER_EVENTS.USER_CREATED, newStudent.id)
  emitter.emit(STUDENT_EVENTS.STUDENT_CREATED, newStudent.id)

  return {
    ...newStudent,
    isAdmin: false,
    userType: 'student',
  }
}

export async function verifyVolunteerData(
  data: RegisterVolunteerPayload,
  fedCred?: FedCred
) {
  if (data.volunteerPartnerOrgKey) {
    await checkValidPartnerEmailAddress(data.email, data.volunteerPartnerOrgKey)
  }

  await checkEmail(data.email)
  checkNames(data.firstName, data.lastName)
  await AuthService.checkUser(data.email)
  if (usePassword(data)) {
    checkPassword(data.password)
  }
  if (data.ip) {
    await AuthService.checkIpAddress(data.ip)
  }
  if (!usePassword(data) && !useResetToken(data) && !fedCred) {
    throw new InputError('No authentication method provided.')
  }
}

export async function registerVolunteer(
  data: RegisterVolunteerPayload,
  fedCred?: FedCred,
  tc?: TransactionClient
) {
  await verifyVolunteerData(data, fedCred)
  const passwordResetToken = useResetToken(data)
    ? createResetToken()
    : undefined

  const userData = {
    email: data.email,
    emailVerified: !!fedCred,
    firstName: data.firstName,
    lastName: data.lastName,
    password: usePassword(data) ? await hashPassword(data.password) : undefined,
    passwordResetToken,
    referredByCode: data.referredByCode,
    signupSourceId: data.signupSourceId,
    otherSignupSource: data.otherSignupSource,
    verified: !!fedCred,
    smsConsent: true,
  }
  const newVolunteer = await runInTransaction(async (tc: TransactionClient) => {
    const user = await createUser(
      {
        userData,
        fedCred,
        ip: data.ip,
        role: USER_ROLES.VOLUNTEER,
      },
      tc
    )

    const partnerOrg = await getVolunteerPartnerOrgByKey(
      data.volunteerPartnerOrgKey,
      tc
    )
    const volunteerData = {
      partnerOrgId: partnerOrg?.partnerId ?? null,
      timezone: data.timezone ?? null,
    }

    await createVolunteerProfile(user.id, volunteerData, tc)
    if (partnerOrg) {
      await createUserVolunteerPartnerOrgInstance(
        {
          userId: user.id,
          vpoName: partnerOrg.partnerName,
        },
        tc
      )
    }

    if (data.inviteCode) {
      await NTHSGroupsService.joinGroupAtSignup(user.id, data.inviteCode, tc)
    }

    return user
  }, tc)

  await VolunteerService.queueOnboardingReminderOneEmail(newVolunteer.id)
  if (data.referredByCode) {
    await ReferralService.queueReferredByEmailsForVolunteer({
      referredBy: await ReferralService.getReferrerIdByCode(
        data.referredByCode
      ),
      firstName: userData.firstName,
      sendAmbassadorEmail: !data.volunteerPartnerOrgKey,
      referredByCode: data.referredByCode,
    })
  }

  emitter.emit(USER_EVENTS.USER_CREATED, newVolunteer.id)

  return {
    ...newVolunteer,
    isAdmin: false,
    userType: 'volunteer',
  }
}

async function createUser(
  args: {
    userData: UserRepo.CreateUserPayload
    fedCred?: FedCred
    ip?: string
    role: USER_ROLES_TYPE
  },
  tc: TransactionClient
) {
  const { userData, fedCred, ip, role } = args
  const user = await UserRepo.createUser(userData, tc)
  await createUserMetadata(user.id, ip, role, tc)

  if (userData.referredByCode) {
    await ReferralService.addReferralForUserByCode(
      user.id,
      userData.referredByCode,
      tc
    )
  }

  if (fedCred) {
    await insertFederatedCredential(
      fedCred.profileId,
      fedCred.issuer,
      user.id,
      tc
    )
  }

  return user
}

async function upsertUser(
  userData: UserRepo.CreateUserPayload,
  ip: string | undefined,
  role: USER_ROLES_TYPE,
  tc: TransactionClient
) {
  const user = await UserRepo.upsertUser(userData, tc)

  if (user.isCreated) {
    await createUserMetadata(user.id, ip, role, tc)
  }

  return user
}

async function createUserMetadata(
  userId: string,
  ip: string | undefined,
  role: USER_ROLES_TYPE,
  tc: TransactionClient
) {
  // TODO: Should any of these be moved to the listener?
  await Promise.all([
    UserRepo.insertUserRoleByUserId(userId, role, tc),
    createUPFByUserId(userId, tc),
    createAccountAction(
      {
        action: ACCOUNT_USER_ACTIONS.CREATED,
        userId: userId,
        ipAddress: ip,
      },
      tc
    ),
  ])
}

export async function upsertStudent(
  studentData: StudentRepo.CreateStudentProfilePayload,
  tc?: TransactionClient
) {
  await runInTransaction(async (tc: TransactionClient) => {
    const activeInstances = await StudentRepo.getActivePartnersForStudent(
      studentData.userId,
      tc
    )

    let spoOrgToAdd = studentData.studentPartnerOrgKey
      ? await StudentPartnerOrgRepo.getStudentPartnerOrgByKey(
          tc,
          studentData.studentPartnerOrgKey,
          studentData.studentPartnerOrgSiteName
        )
      : null
    let spoSchoolToAdd =
      // Don't add a school student partner org from the school id if
      // the non-school student partner org to add is that already school.
      studentData.schoolId && spoOrgToAdd?.schoolId !== studentData.schoolId
        ? await StudentPartnerOrgRepo.getStudentPartnerOrgBySchoolId(
            tc,
            studentData.schoolId
          )
        : null

    for (const a of activeInstances ?? []) {
      if (spoOrgToAdd && spoOrgToAdd.partnerId === a.id) {
        // The non-school student partner org we want to add for the student
        // already has an active instance.
        spoOrgToAdd = null
      } else if (spoSchoolToAdd && spoSchoolToAdd.partnerId === a.id) {
        // The school student partner org we want to add for the student
        // already has an active instance.
        spoSchoolToAdd = null
      } else {
        // This active instance doesn't match any of the ones we want to add
        // for that student. We can deactivate it.
        await StudentPartnerOrgRepo.deactivateUserStudentPartnerOrgInstance(
          tc,
          studentData.userId,
          a.id
        )
      }
    }

    if (spoOrgToAdd) {
      await addUserStudentPartnerOrgInstance(spoOrgToAdd)
    }

    if (spoSchoolToAdd) {
      await addUserStudentPartnerOrgInstance(spoSchoolToAdd)
    }

    if (spoOrgToAdd?.schoolId && !studentData.schoolId) {
      studentData.schoolId = spoOrgToAdd.schoolId
    }

    await StudentRepo.upsertStudentProfile(studentData, tc)
    if (studentData.schoolId) {
      await UsersSchoolsRepo.upsertUsersSchool(
        studentData.userId,
        studentData.schoolId,
        'student_at_school',
        tc
      )
    }
    if (studentData.gradeLevel) {
      await UsersGradeLevelsRepo.upsertUserGradeLevel(
        studentData.userId,
        studentData.gradeLevel,
        tc
      )
    }

    async function addUserStudentPartnerOrgInstance(
      spo: GetStudentPartnerOrgResult
    ) {
      await StudentPartnerOrgRepo.createUserStudentPartnerOrgInstance(
        {
          userId: studentData.userId,
          studentPartnerOrgId: spo.partnerId,
          studentPartnerOrgSiteId: spo.siteId,
        },
        tc
      )
    }
  }, tc)
}

export async function registerTeacher(
  data: RegisterTeacherPayload,
  fedCred?: FedCred
): Promise<NewUser> {
  await checkEmail(data.email)
  if (!isTrustedNameIssuer(fedCred)) {
    checkNames(data.firstName, data.lastName)
  }
  if (usePassword(data)) {
    checkPassword(data.password)
  }
  await AuthService.checkUser(data.email)

  const newTeacher = await runInTransaction(async (tc: TransactionClient) => {
    const signupSource = await SignUpSourceRepo.getSignUpSourceByName(
      'Other',
      tc
    )

    const userData = {
      email: data.email,
      emailVerified: !!fedCred,
      firstName: data.firstName,
      lastName: data.lastName,
      password: usePassword(data)
        ? await hashPassword(data.password)
        : undefined,
      signupSourceId: signupSource?.id,
      otherSignupSource: data.signupSource,
      verified: !!fedCred,
    }
    const user = await createUser(
      {
        userData,
        fedCred,
        ip: data.ip,
        role: USER_ROLES.TEACHER,
      },
      tc
    )

    const teacherData = {
      userId: user.id,
      schoolId: data.schoolId,
    }
    await createTeacher(teacherData, tc)

    return user
  })

  emitter.emit(USER_EVENTS.USER_CREATED, newTeacher.id)

  return {
    ...newTeacher,
    isAdmin: false,
    userType: 'teacher',
  }
}

function usePassword(
  object: any
): object is RegisterStudentWithPasswordPayload {
  return 'password' in object && !!object.password
}

function useResetToken(object: any): object is RegisterStudentWithPGPayload {
  return 'parentGuardianEmail' in object && !!object.parentGuardianEmail
}

function useParentGuardianEmail(
  object: any
): object is RegisterStudentWithPGPayload {
  return 'parentGuardianEmail' in object && object.parentGuardianEmail
}

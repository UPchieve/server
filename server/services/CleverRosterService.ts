import { runInTransaction, TransactionClient } from '../db'
import logger from '../logger'
import { Ulid, Uuid } from '../models/pgUtils'
import type { TeacherClass, TeacherClassWithStudents } from '../types/teachers'
import * as SchoolRepo from '../models/School'
import * as CleverAPIService from './CleverAPIService'
import * as FederatedCredentialService from './FederatedCredentialService'
import * as PendingRosterService from './PendingRosterService'
import * as SchoolService from './SchoolService'
import * as StudentService from './StudentService'
import * as SubjectsService from './SubjectsService'
import * as TeacherService from './TeacherService'
import * as UserCreationService from './UserCreationService'
import { GRADES } from '../constants'
import { numberToGradeLevel } from '../utils/grade-levels'

/**
 * Clever Secure Sync Integration (i.e. rostering with Clever).
 *
 * Admins can perform this action through the "Clever Roster" option on the admin
 * console in app.
 *
 * First, we get the district's access token using the district's id and basic auth.
 *
 * With the district access token, we can then get the schools in the district and
 * the students within those schools. Once we have the students belonging to a school,
 * we can upsert the students.
 *
 * Right now, we are really just interested in getting the updated school for students who
 * are using Clever, but there is a lot more data we can pull from Clever that might
 * be useful to integrate with in the future.
 */
export async function rosterDistrict(districtId: string) {
  const accessToken = await CleverAPIService.getDistrictAccessToken(districtId)
  const district = await CleverAPIService.getDistrict(districtId, accessToken)
  const viaClassLink = CleverAPIService.isClassLinkDistrict(district)
  const schools = await CleverAPIService.getSchoolsInDistrict(accessToken)

  const upsertReport: {
    updatedSchools: {
      [cleverSchoolId: string]: {
        upchieveSchoolId: string
        created: unknown[]
        updated: unknown[]
        skipped: unknown[]
        failed: unknown[]
      }
    }
    failedSchools: { [cleverSchoolId: string]: string }
  } = {
    updatedSchools: {},
    failedSchools: {},
  }

  for (const school of schools) {
    try {
      const upchieveSchool = await getUpchieveSchoolFromCleverId(school.id)

      if (!upchieveSchool) {
        upsertReport.failedSchools[school.id] =
          `No mapping provided for Clever school with id ${school.id}.`
        continue
      }

      let cleverStudents = await CleverAPIService.getStudentsInSchool(
        school.id,
        accessToken
      )
      while (cleverStudents.length) {
        const filteredOut: {
          id: string
          email: string
          gradeLevel?: string
          parsedGradeLevel?: number
        }[] = []
        const students = cleverStudents
          .filter((s) => {
            const grade = CleverAPIService.parseCleverGrade(
              s.roles.student.grade
            )
            if (grade && grade > 5 && grade < 13) {
              return true
            }
            filteredOut.push({
              id: s.id,
              email: s.email,
              gradeLevel: s.roles.student.grade,
              parsedGradeLevel: grade,
            })
            return false
          })
          .map((s) => {
            return {
              firstName: s.name.first,
              lastName: s.name.last,
              email: s.email,
              gradeLevel: s.roles.student.grade,
              cleverId: viaClassLink ? undefined : s.id,
              sisId: viaClassLink
                ? s.roles.student.sis_id || undefined
                : undefined,
            }
          })

        const result = await UserCreationService.rosterPartnerStudents(
          students,
          upchieveSchool.id,
          false
        )

        const {
          created = [],
          updated = [],
          failed = [],
        } = upsertReport.updatedSchools[school.id] || {}
        upsertReport.updatedSchools[school.id] = {
          upchieveSchoolId: upchieveSchool.id,
          created: [...created, ...result.created],
          updated: [...updated, ...result.updated],
          skipped: filteredOut,
          failed: [...failed, ...result.failed],
        }

        const lastStudentCleverId = cleverStudents[cleverStudents.length - 1].id
        cleverStudents = await CleverAPIService.getStudentsInSchool(
          school.id,
          accessToken,
          lastStudentCleverId
        )
      }
    } catch (err) {
      upsertReport.failedSchools[school.id] = `Error: ${err}`
      continue
    }
  }

  return upsertReport
}

type CleverId = string
type UcId = Ulid
type UcCleverClass = TeacherClassWithStudents & {
  cleverId: CleverId
}
/**
 * To roster a teacher, we go through all their classes from Clever to see which
 * are new, update the students in whichever are the same, and archive the
 * ones that are no longer in Clever.
 *
 * We roster a teacher whenever they sign in with Clever. When they
 * do so, we are able to use their access token to get their classes (called
 * sections in Clever) and all their students.
 *
 * The Clever sections only contain a list of ids of the students in the class,
 * which is why we also fetch all the students, so we have the
 * necessary student data in the event we need to create them.
 */
export async function rosterTeacherClasses(
  teacherId: Ulid,
  cleverClasses: CleverAPIService.TCleverRosterClass[],
  cleverTeacherStudents: CleverAPIService.TCleverRosterStudent[]
) {
  const teacher = await TeacherService.getTeacherById(teacherId)
  if (!teacher) {
    return
  }

  const { cleverStudentIdToUcId, pendingByCleverId } =
    await resolveCleverStudents(
      teacherId,
      cleverTeacherStudents,
      teacher.schoolId
    )

  await runInTransaction(async (tc: TransactionClient) => {
    const pendingStudents = [...pendingByCleverId.values()]
    await PendingRosterService.lockStudentAccounts(
      pendingStudents.map((s) => s.userId),
      tc
    )
    for (const { cleverStudentId } of pendingStudents) {
      const linked = await StudentService.getStudentByCleverId(
        cleverStudentId,
        tc
      )
      if (linked) {
        cleverStudentIdToUcId.set(cleverStudentId, linked.id)
        pendingByCleverId.delete(cleverStudentId)
      }
    }

    const cleverClassIdToUcClass = new Map<CleverId, UcCleverClass>(
      (await TeacherService.getTeacherClasses(teacherId, tc))
        .filter((ucClass): ucClass is UcCleverClass => !!ucClass.cleverId)
        .map((ucClass: UcCleverClass) => [ucClass.cleverId, ucClass])
    )
    const cleverClassIdToCleverClass = new Map<
      CleverId,
      CleverAPIService.TCleverRosterClass
    >(cleverClasses.map((cleverClass) => [cleverClass.id, cleverClass]))

    const { classesToAdd, classesToUpdate, classesToRemove } =
      categorizeTeacherClasses(
        cleverClassIdToUcClass,
        cleverClassIdToCleverClass
      )

    // Add all the new classes and students to those classes.
    for (const cleverId of classesToAdd) {
      const cleverClass = cleverClassIdToCleverClass.get(cleverId)
      if (!cleverClass) continue
      const newClass = await addCleverClass(teacherId, cleverClass, tc)

      const ucStudents = cleverClass.students.flatMap(
        (cleverStudentId) => cleverStudentIdToUcId.get(cleverStudentId) ?? []
      )
      await TeacherService.addStudentsToTeacherClassById(
        ucStudents,
        newClass.id,
        tc
      )
      await PendingRosterService.syncPendingStudentsForClass(
        newClass.id,
        pickPendingStudents(cleverClass, pendingByCleverId),
        tc
      )
    }

    // Add or remove students from existing classes.
    for (const cleverId of classesToUpdate) {
      const ucClass = cleverClassIdToUcClass.get(cleverId)
      const cleverClass = cleverClassIdToCleverClass.get(cleverId)
      if (!ucClass || !cleverClass) continue

      const ucStudents = await TeacherService.getStudentIdsInTeacherClass(
        ucClass.id,
        tc
      )
      const { studentsToAdd, studentsToRemove } = categorizeStudentsInClass(
        ucStudents,
        cleverClass.students,
        cleverStudentIdToUcId
      )
      if (studentsToAdd.length) {
        await TeacherService.addStudentsToTeacherClassById(
          studentsToAdd,
          ucClass.id,
          tc
        )
      }
      if (studentsToRemove.length) {
        await TeacherService.removeStudentsFromTeacherClassById(
          studentsToRemove,
          ucClass.id,
          tc
        )
      }
      await PendingRosterService.syncPendingStudentsForClass(
        ucClass.id,
        pickPendingStudents(cleverClass, pendingByCleverId),
        tc
      )
    }

    // Archive any classes that are no longer in Clever.
    for (const cleverId of classesToRemove) {
      const ucClassId = cleverClassIdToUcClass.get(cleverId)?.id
      if (!ucClassId) continue
      await TeacherService.deactivateTeacherClass(ucClassId, tc)
      await PendingRosterService.syncPendingStudentsForClass(ucClassId, [], tc)
    }

    await TeacherService.updateLastSuccessfulCleverSync(teacherId, tc)
  })
}

/**
 * Map each Clever student to an UPchieve account, or to a pending entry when
 * their email matches an account they haven't linked to Clever yet.
 *
 * Skips any we can't create; creation is idempotent, so the next sign-in retries them.
 */
async function resolveCleverStudents(
  teacherId: Ulid,
  cleverTeacherStudents: CleverAPIService.TCleverRosterStudent[],
  schoolId: Uuid | undefined
) {
  const cleverStudentIdToUcId = new Map<CleverId, UcId>()
  const pendingByCleverId = new Map<
    CleverId,
    PendingRosterService.PendingRosterStudentInput
  >()
  for (const cleverStudent of cleverTeacherStudents) {
    try {
      const resolved = await findOrCreateUpchieveStudent(
        cleverStudent,
        schoolId
      )
      if (resolved?.status === 'rostered') {
        cleverStudentIdToUcId.set(cleverStudent.id, resolved.id)
      } else if (resolved?.status === 'pending') {
        const { first: firstName, last: lastName } = cleverStudent.name
        // Skipped like a new student, whose account can't be made without both.
        if (!firstName || !lastName) {
          throw new Error('Clever student has no first or last name.')
        }
        pendingByCleverId.set(cleverStudent.id, {
          cleverStudentId: cleverStudent.id,
          userId: resolved.userId,
          firstName,
          lastName,
        })
      }
    } catch (err) {
      // TODO: return a list of students that couldn't be rostered to the teacher
      logger.warn('Skipped a Clever student while rostering a teacher.', {
        err,
        teacherId,
        cleverStudentId: cleverStudent.id,
      })
    }
  }
  return { cleverStudentIdToUcId, pendingByCleverId }
}

function pickPendingStudents(
  cleverClass: CleverAPIService.TCleverRosterClass,
  pendingByCleverId: Map<
    CleverId,
    PendingRosterService.PendingRosterStudentInput
  >
) {
  return [...new Set(cleverClass.students)].flatMap(
    (cleverStudentId) => pendingByCleverId.get(cleverStudentId) ?? []
  )
}

export async function addCleverSchoolMapping(
  cleverSchoolId: string,
  upchieveSchoolId: Uuid
) {
  return SchoolRepo.addCleverSchoolMapping(cleverSchoolId, upchieveSchoolId)
}

export async function getUpchieveSchoolIdFromCleverId(cleverSchoolId: string) {
  return SchoolRepo.getUpchieveSchoolIdFromCleverId(cleverSchoolId)
}

async function getUpchieveSchoolFromCleverId(cleverSchoolId: string) {
  const ucSchoolId = await getUpchieveSchoolIdFromCleverId(cleverSchoolId)
  if (ucSchoolId) {
    return SchoolService.getSchool(ucSchoolId)
  }
}

export type ResolvedCleverStudent =
  | { status: 'rostered'; id: UcId }
  | { status: 'pending'; userId: UcId }

/**
 * Find the UPchieve student for a Clever student, creating them if needed.
 *
 * If the Clever email matches an existing UPchieve account that isn't linked
 * to this Clever student, we don't link it here: the student has to prove they
 * own the account first. They're returned as pending so the teacher can see
 * them until they sign in with Clever and link.
 *
 * Returns undefined for students we don't roster (e.g. outside grades 6-12).
 */
// Exported for testing.
export async function findOrCreateUpchieveStudent(
  cleverStudent: CleverAPIService.TCleverRosterStudent,
  schoolId: Uuid | undefined
): Promise<ResolvedCleverStudent | undefined> {
  if (
    !isStudentInValidGrade(
      CleverAPIService.parseCleverGrade(cleverStudent.roles.student.grade)
    )
  )
    return

  const linkedStudent = await StudentService.getStudentByCleverId(
    cleverStudent.id
  )
  if (linkedStudent) {
    return { status: 'rostered', id: linkedStudent.id }
  }

  if (!cleverStudent.email) {
    return
  }

  const existingStudent = await StudentService.getStudentByEmail(
    cleverStudent.email
  )
  if (existingStudent) {
    return { status: 'pending', userId: existingStudent.id }
  }

  const data = {
    email: cleverStudent.email,
    firstName: cleverStudent.name.first,
    lastName: cleverStudent.name.last,
    schoolId: schoolId,
  }
  const fedCred = {
    profileId: cleverStudent.id,
    issuer: FederatedCredentialService.Issuer.CLEVER,
  }
  const newStudent = await UserCreationService.registerStudent(data, fedCred)
  return { status: 'rostered', id: newStudent.id }
}

// Exported for testing.
export function categorizeTeacherClasses(
  ucClasses: Map<CleverId, TeacherClass>,
  cleverClasses: Map<CleverId, CleverAPIService.TCleverRosterClass>
) {
  const ucClassKeys = [...ucClasses.keys()]
  const cleverClassKeys = [...cleverClasses.keys()]

  // The Clever classes that we don't have in our db.
  const classesToAdd = cleverClassKeys.filter((id) => !ucClasses.has(id))
  // The Clever classes that exist in both our db and from Clever.
  const classesToUpdate = cleverClassKeys.filter((id) => ucClasses.has(id))
  // The Clever classes that are still in our db, but no longer in Clever.
  const classesToRemove = ucClassKeys.filter((id) => !cleverClasses.has(id))

  return { classesToAdd, classesToUpdate, classesToRemove }
}

async function addCleverClass(
  teacherId: Ulid,
  cleverClass: CleverAPIService.TCleverRosterClass,
  tc: TransactionClient
) {
  const topicName = CleverAPIService.getTopicFromCleverSubject(
    cleverClass.subject
  )
  const topicId = await SubjectsService.getTopicIdFromName(topicName, tc)
  return TeacherService.createTeacherClass(
    teacherId,
    cleverClass.name,
    topicId,
    cleverClass.id,
    tc
  )
}

// Exported for testing.
export function categorizeStudentsInClass(
  ucStudentsInUcClass: UcId[],
  cleverStudentsInCleverClass: CleverId[],
  cleverStudentIdToUcId: Map<CleverId, UcId>
) {
  const ucStudentsInCleverClass = cleverStudentsInCleverClass.flatMap(
    (cleverId) => cleverStudentIdToUcId.get(cleverId) ?? []
  )

  const ucStudentSet = new Set<UcId>(ucStudentsInUcClass)
  const cleverStudentSet = new Set<UcId>(ucStudentsInCleverClass)

  const studentsToAdd = ucStudentsInCleverClass.filter((ucId) => {
    return !ucStudentSet.has(ucId)
  })
  const studentsToRemove = ucStudentsInUcClass.filter((ucId) => {
    return !cleverStudentSet.has(ucId)
  })

  return { studentsToAdd, studentsToRemove }
}

export function isStudentInValidGrade(grade?: number) {
  return grade && grade > 5 && grade < 13
}

export function cleverGradeToUpchieveGrade(grade?: string): GRADES | undefined {
  // https://dev.clever.com/docs/users#schema-users
  const parsedGrade = CleverAPIService.parseCleverGrade(grade)
  if (parsedGrade && isStudentInValidGrade(parsedGrade)) {
    return numberToGradeLevel(parsedGrade)
  }
}

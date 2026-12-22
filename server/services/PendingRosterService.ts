import { runInTransaction, TransactionClient } from '../db'
import { Ulid, Uuid } from '../models/pgUtils'
import * as PendingRosterRepo from '../models/PendingRoster'
import * as TeacherService from './TeacherService'

export type PendingRosterStudentInput =
  PendingRosterRepo.PendingRosterStudentInput
export type PendingRosterStudent = PendingRosterRepo.PendingRosterStudent

export async function getPendingStudentsInClass(
  classId: Uuid
): Promise<PendingRosterStudent[]> {
  return PendingRosterRepo.getPendingRosterForClass(classId)
}

/**
 * Make a class's pending roster match the given students: add or rename the
 * ones passed in and remove everyone else. Pass an empty list to clear it.
 */
export async function syncPendingStudentsForClass(
  classId: Uuid,
  pendingStudents: PendingRosterStudentInput[],
  tc: TransactionClient
) {
  await PendingRosterRepo.upsertPendingRosterStudents(
    classId,
    pendingStudents,
    tc
  )
  await PendingRosterRepo.syncPendingRosterForClass(
    classId,
    pendingStudents.map((s) => s.cleverStudentId),
    tc
  )
}

/**
 * Lock the accounts of students who may be pending, until the transaction
 * ends. A teacher's sync and a student's claim both take it, so a sync can't
 * mark a student pending while they link Clever and claim.
 */
export async function lockStudentAccounts(
  userIds: Uuid[],
  tc: TransactionClient
) {
  await PendingRosterRepo.lockStudentAccounts(userIds, tc)
}

export async function claimPendingCleverRoster(
  cleverStudentId: string,
  userId: Ulid,
  tc?: TransactionClient
): Promise<void> {
  return runInTransaction(async (tc: TransactionClient) => {
    await lockStudentAccounts([userId], tc)
    const classIds =
      await PendingRosterRepo.getActivePendingClassIdsForCleverStudent(
        cleverStudentId,
        tc
      )
    for (const classId of classIds) {
      await TeacherService.addStudentsToTeacherClassById([userId], classId, tc)
    }
    await PendingRosterRepo.deletePendingRosterForCleverStudent(
      cleverStudentId,
      tc
    )
  }, tc)
}

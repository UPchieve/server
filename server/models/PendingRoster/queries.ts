import * as pgQueries from './pg.queries'
import { getClient, TransactionClient } from '../../db'
import { makeSomeRequired } from '../pgUtils'
import type { Uuid } from '../../types/shared'
import { RepoDeleteError, RepoReadError, RepoUpsertError } from '../Errors'

export type PendingRosterStudentInput = {
  cleverStudentId: string
  userId: Uuid
  firstName: string
  lastName: string
}

export type PendingRosterStudent = {
  id: Uuid
  firstName: string
  lastName: string
}

export async function upsertPendingRosterStudents(
  classId: Uuid,
  students: PendingRosterStudentInput[],
  tc: TransactionClient
): Promise<void> {
  if (!students.length) return
  try {
    await pgQueries.upsertPendingRosterStudents.run(
      { students: students.map((s) => ({ classId, ...s })) },
      tc
    )
  } catch (err) {
    throw new RepoUpsertError(err)
  }
}

export async function syncPendingRosterForClass(
  classId: Uuid,
  keepCleverStudentIds: string[],
  tc: TransactionClient
): Promise<void> {
  try {
    await pgQueries.syncPendingRosterForClass.run(
      { classId, keepCleverStudentIds },
      tc
    )
  } catch (err) {
    throw new RepoDeleteError(err)
  }
}

export async function getPendingRosterForClass(
  classId: Uuid,
  tc: TransactionClient = getClient()
): Promise<PendingRosterStudent[]> {
  try {
    const rows = await pgQueries.getPendingRosterForClass.run({ classId }, tc)
    return rows.map((row) =>
      makeSomeRequired(row, ['id', 'firstName', 'lastName'])
    )
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function hasPendingRosterForCleverStudent(
  cleverStudentId: string,
  tc: TransactionClient = getClient()
): Promise<boolean> {
  try {
    const [row] = await pgQueries.hasPendingRosterForCleverStudent.run(
      { cleverStudentId },
      tc
    )
    return row.exists
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getActivePendingClassIdsForCleverStudent(
  cleverStudentId: string,
  tc: TransactionClient = getClient()
): Promise<Uuid[]> {
  try {
    const rows = await pgQueries.getActivePendingClassIdsForCleverStudent.run(
      { cleverStudentId },
      tc
    )
    return rows.map((row) => makeSomeRequired(row, ['classId']).classId)
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function deletePendingRosterForCleverStudent(
  cleverStudentId: string,
  tc: TransactionClient
): Promise<void> {
  try {
    await pgQueries.deletePendingRosterForCleverStudent.run(
      { cleverStudentId },
      tc
    )
  } catch (err) {
    throw new RepoDeleteError(err)
  }
}

export async function lockStudentAccounts(
  userIds: Uuid[],
  tc: TransactionClient
): Promise<void> {
  if (!userIds.length) return
  try {
    await pgQueries.lockStudentAccounts.run({ userIds }, tc)
  } catch (err) {
    throw new RepoReadError(err)
  }
}

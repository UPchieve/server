import { describe, test, expect, afterEach, beforeAll } from 'vitest'
import { faker } from '@faker-js/faker'
import { getClient, TransactionClient } from '../../db'
import * as PendingRosterRepo from '../../models/PendingRoster'
import * as TeacherRepo from '../../models/Teacher'
import {
  RepoDeleteError,
  RepoReadError,
  RepoUpsertError,
} from '../../models/Errors'
import { createTestTeacherClass, createTestUser } from './seed-utils'

const client = getClient()
let userId: string

beforeAll(async () => {
  userId = (await createTestUser(client)).id
})

afterEach(async () => {
  await client.query('SET search_path TO upchieve')
})

function buildPendingStudent(
  overrides: Partial<PendingRosterRepo.PendingRosterStudentInput> = {}
): PendingRosterRepo.PendingRosterStudentInput {
  return {
    cleverStudentId: faker.string.uuid(),
    userId,
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    ...overrides,
  }
}

async function getRows(classId: string) {
  return (
    await client.query(
      'SELECT clever_student_id, first_name, last_name FROM pending_roster WHERE class_id = $1 ORDER BY clever_student_id',
      [classId]
    )
  ).rows
}

async function getUpdatedAt(classId: string) {
  return (
    await client.query(
      'SELECT updated_at::text FROM pending_roster WHERE class_id = $1',
      [classId]
    )
  ).rows
}

describe('upsertPendingRosterStudents', () => {
  test('inserts pending students for a class', async () => {
    const teacherClass = await createTestTeacherClass(client)
    const students = [buildPendingStudent(), buildPendingStudent()]

    await PendingRosterRepo.upsertPendingRosterStudents(
      teacherClass.id,
      students,
      client
    )

    const rows = await getRows(teacherClass.id)
    expect(rows).toHaveLength(2)
    expect(rows).toEqual(
      expect.arrayContaining(
        students.map((s) => ({
          clever_student_id: s.cleverStudentId,
          first_name: s.firstName,
          last_name: s.lastName,
        }))
      )
    )
  })

  test('updates the name instead of duplicating an existing pending student', async () => {
    const teacherClass = await createTestTeacherClass(client)
    const student = buildPendingStudent()
    await PendingRosterRepo.upsertPendingRosterStudents(
      teacherClass.id,
      [student],
      client
    )

    await PendingRosterRepo.upsertPendingRosterStudents(
      teacherClass.id,
      [{ ...student, firstName: 'Renamed' }],
      client
    )

    const rows = await getRows(teacherClass.id)
    expect(rows).toEqual([
      {
        clever_student_id: student.cleverStudentId,
        first_name: 'Renamed',
        last_name: student.lastName,
      },
    ])
  })

  test('leaves an unchanged pending student as it was', async () => {
    const teacherClass = await createTestTeacherClass(client)
    const student = buildPendingStudent()
    await PendingRosterRepo.upsertPendingRosterStudents(
      teacherClass.id,
      [student],
      client
    )
    const before = await getUpdatedAt(teacherClass.id)

    await PendingRosterRepo.upsertPendingRosterStudents(
      teacherClass.id,
      [student],
      client
    )
    expect(await getUpdatedAt(teacherClass.id)).toEqual(before)

    await PendingRosterRepo.upsertPendingRosterStudents(
      teacherClass.id,
      [{ ...student, lastName: 'Renamed' }],
      client
    )
    expect(await getUpdatedAt(teacherClass.id)).not.toEqual(before)
  })

  test('allows the same Clever student to be pending in multiple classes', async () => {
    const class1 = await createTestTeacherClass(client)
    const class2 = await createTestTeacherClass(client)
    const student = buildPendingStudent()

    await PendingRosterRepo.upsertPendingRosterStudents(
      class1.id,
      [student],
      client
    )
    await PendingRosterRepo.upsertPendingRosterStudents(
      class2.id,
      [student],
      client
    )

    expect(await getRows(class1.id)).toHaveLength(1)
    expect(await getRows(class2.id)).toHaveLength(1)
  })

  test('does nothing when given no students', async () => {
    const teacherClass = await createTestTeacherClass(client)
    await PendingRosterRepo.upsertPendingRosterStudents(
      teacherClass.id,
      [],
      client
    )
    expect(await getRows(teacherClass.id)).toHaveLength(0)
  })
})

describe('syncPendingRosterForClass', () => {
  test('removes pending students not in the keep list', async () => {
    const teacherClass = await createTestTeacherClass(client)
    const keep = buildPendingStudent()
    const remove = buildPendingStudent()
    await PendingRosterRepo.upsertPendingRosterStudents(
      teacherClass.id,
      [keep, remove],
      client
    )

    await PendingRosterRepo.syncPendingRosterForClass(
      teacherClass.id,
      [keep.cleverStudentId],
      client
    )

    const rows = await getRows(teacherClass.id)
    expect(rows.map((r) => r.clever_student_id)).toEqual([keep.cleverStudentId])
  })

  test('clears the class when the keep list is empty', async () => {
    const teacherClass = await createTestTeacherClass(client)
    await PendingRosterRepo.upsertPendingRosterStudents(
      teacherClass.id,
      [buildPendingStudent(), buildPendingStudent()],
      client
    )

    await PendingRosterRepo.syncPendingRosterForClass(
      teacherClass.id,
      [],
      client
    )

    expect(await getRows(teacherClass.id)).toHaveLength(0)
  })

  test('does not touch other classes', async () => {
    const class1 = await createTestTeacherClass(client)
    const class2 = await createTestTeacherClass(client)
    const student = buildPendingStudent()
    await PendingRosterRepo.upsertPendingRosterStudents(
      class1.id,
      [student],
      client
    )
    await PendingRosterRepo.upsertPendingRosterStudents(
      class2.id,
      [student],
      client
    )

    await PendingRosterRepo.syncPendingRosterForClass(class1.id, [], client)

    expect(await getRows(class1.id)).toHaveLength(0)
    expect(await getRows(class2.id)).toHaveLength(1)
  })
})

describe('getPendingRosterForClass', () => {
  test('returns the pending students sorted by name, without Clever ids', async () => {
    const teacherClass = await createTestTeacherClass(client)
    await PendingRosterRepo.upsertPendingRosterStudents(
      teacherClass.id,
      [
        buildPendingStudent({ firstName: 'Zoe', lastName: 'Bravo' }),
        buildPendingStudent({ firstName: 'Ana', lastName: 'Alpha' }),
        buildPendingStudent({ firstName: 'Ben', lastName: 'Bravo' }),
      ],
      client
    )

    const result = await PendingRosterRepo.getPendingRosterForClass(
      teacherClass.id,
      client
    )

    expect(result.map((s) => [s.firstName, s.lastName])).toEqual([
      ['Ana', 'Alpha'],
      ['Ben', 'Bravo'],
      ['Zoe', 'Bravo'],
    ])
    for (const student of result) {
      expect(Object.keys(student).sort()).toEqual([
        'firstName',
        'id',
        'lastName',
      ])
    }
  })

  test('returns an empty list for a class with no pending students', async () => {
    const teacherClass = await createTestTeacherClass(client)
    const result = await PendingRosterRepo.getPendingRosterForClass(
      teacherClass.id,
      client
    )
    expect(result).toEqual([])
  })
})

describe('getActivePendingClassIdsForCleverStudent', () => {
  test('returns only active classes the student is pending in', async () => {
    const activeClass = await createTestTeacherClass(client)
    const deactivatedClass = await createTestTeacherClass(client)
    const otherClass = await createTestTeacherClass(client)
    const student = buildPendingStudent()
    await PendingRosterRepo.upsertPendingRosterStudents(
      activeClass.id,
      [student],
      client
    )
    await PendingRosterRepo.upsertPendingRosterStudents(
      deactivatedClass.id,
      [student],
      client
    )
    await PendingRosterRepo.upsertPendingRosterStudents(
      otherClass.id,
      [buildPendingStudent()],
      client
    )
    await TeacherRepo.deactivateTeacherClass(deactivatedClass.id, client)

    const result =
      await PendingRosterRepo.getActivePendingClassIdsForCleverStudent(
        student.cleverStudentId,
        client
      )

    expect(result).toEqual([activeClass.id])
  })

  test('returns an empty list when the student is not pending anywhere', async () => {
    const result =
      await PendingRosterRepo.getActivePendingClassIdsForCleverStudent(
        faker.string.uuid(),
        client
      )
    expect(result).toEqual([])
  })
})

describe('deletePendingRosterForCleverStudent', () => {
  test('removes the student from every class, including deactivated ones', async () => {
    const class1 = await createTestTeacherClass(client)
    const class2 = await createTestTeacherClass(client)
    const student = buildPendingStudent()
    const otherStudent = buildPendingStudent()
    await PendingRosterRepo.upsertPendingRosterStudents(
      class1.id,
      [student, otherStudent],
      client
    )
    await PendingRosterRepo.upsertPendingRosterStudents(
      class2.id,
      [student],
      client
    )
    await TeacherRepo.deactivateTeacherClass(class2.id, client)
    expect(
      await PendingRosterRepo.hasPendingRosterForCleverStudent(
        student.cleverStudentId,
        client
      )
    ).toBe(true)

    await PendingRosterRepo.deletePendingRosterForCleverStudent(
      student.cleverStudentId,
      client
    )

    expect((await getRows(class1.id)).map((r) => r.clever_student_id)).toEqual([
      otherStudent.cleverStudentId,
    ])
    expect(await getRows(class2.id)).toHaveLength(0)
    expect(
      await PendingRosterRepo.hasPendingRosterForCleverStudent(
        student.cleverStudentId,
        client
      )
    ).toBe(false)
  })
})

describe('deleting a teacher class', () => {
  test('cascades to its pending students', async () => {
    const teacherClass = await createTestTeacherClass(client)
    await PendingRosterRepo.upsertPendingRosterStudents(
      teacherClass.id,
      [buildPendingStudent()],
      client
    )

    await client.query('DELETE FROM teacher_classes WHERE id = $1', [
      teacherClass.id,
    ])

    expect(await getRows(teacherClass.id)).toHaveLength(0)
  })
})

describe('when the database query fails', () => {
  const failingClient = {
    query: () => Promise.reject(new Error('connection lost')),
  } as unknown as TransactionClient
  const classId = faker.string.uuid()
  const cleverStudentId = faker.string.uuid()

  test.each([
    {
      name: 'upsertPendingRosterStudents',
      error: RepoUpsertError,
      call: () =>
        PendingRosterRepo.upsertPendingRosterStudents(
          classId,
          [buildPendingStudent()],
          failingClient
        ),
    },
    {
      name: 'syncPendingRosterForClass',
      error: RepoDeleteError,
      call: () =>
        PendingRosterRepo.syncPendingRosterForClass(
          classId,
          [cleverStudentId],
          failingClient
        ),
    },
    {
      name: 'getPendingRosterForClass',
      error: RepoReadError,
      call: () =>
        PendingRosterRepo.getPendingRosterForClass(classId, failingClient),
    },
    {
      name: 'hasPendingRosterForCleverStudent',
      error: RepoReadError,
      call: () =>
        PendingRosterRepo.hasPendingRosterForCleverStudent(
          cleverStudentId,
          failingClient
        ),
    },
    {
      name: 'getActivePendingClassIdsForCleverStudent',
      error: RepoReadError,
      call: () =>
        PendingRosterRepo.getActivePendingClassIdsForCleverStudent(
          cleverStudentId,
          failingClient
        ),
    },
    {
      name: 'deletePendingRosterForCleverStudent',
      error: RepoDeleteError,
      call: () =>
        PendingRosterRepo.deletePendingRosterForCleverStudent(
          cleverStudentId,
          failingClient
        ),
    },
    {
      name: 'lockStudentAccounts',
      error: RepoReadError,
      call: () =>
        PendingRosterRepo.lockStudentAccounts([userId], failingClient),
    },
  ])('$name throws $error.name', async ({ call, error }) => {
    await expect(call()).rejects.toThrow(error)
  })
})

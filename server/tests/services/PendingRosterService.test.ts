import { describe, test, expect, beforeEach, vi } from 'vitest'
import * as PendingRosterRepo from '../../models/PendingRoster'
import * as PendingRosterService from '../../services/PendingRosterService'
import * as TeacherService from '../../services/TeacherService'
import { TransactionClient } from '../../db'

vi.mock(import('../../models/PendingRoster'))
const mockedPendingRosterRepo = vi.mocked(PendingRosterRepo)
vi.mock(import('../../services/TeacherService'))
const mockedTeacherService = vi.mocked(TeacherService)

const tc = {} as TransactionClient

beforeEach(() => {
  vi.resetAllMocks()
})

describe('syncPendingStudentsForClass', () => {
  test('upserts the pending students and removes everyone else', async () => {
    const students = [
      {
        cleverStudentId: 'cs-1',
        userId: 'u-1',
        firstName: 'A',
        lastName: 'One',
      },
      {
        cleverStudentId: 'cs-2',
        userId: 'u-2',
        firstName: 'B',
        lastName: 'Two',
      },
    ]

    await PendingRosterService.syncPendingStudentsForClass(
      'class-1',
      students,
      tc
    )

    expect(
      mockedPendingRosterRepo.upsertPendingRosterStudents
    ).toHaveBeenCalledWith('class-1', students, tc)
    expect(
      mockedPendingRosterRepo.syncPendingRosterForClass
    ).toHaveBeenCalledWith('class-1', ['cs-1', 'cs-2'], tc)
  })

  test('clears the class when there are no pending students', async () => {
    await PendingRosterService.syncPendingStudentsForClass('class-1', [], tc)

    expect(
      mockedPendingRosterRepo.syncPendingRosterForClass
    ).toHaveBeenCalledWith('class-1', [], tc)
  })
})

describe('getPendingStudentsInClass', () => {
  test('returns the pending students for the class', async () => {
    const pending = [{ id: 'p-1', firstName: 'A', lastName: 'One' }]
    mockedPendingRosterRepo.getPendingRosterForClass.mockResolvedValue(pending)

    const result =
      await PendingRosterService.getPendingStudentsInClass('class-1')

    expect(result).toEqual(pending)
    expect(
      mockedPendingRosterRepo.getPendingRosterForClass
    ).toHaveBeenCalledWith('class-1')
  })
})

describe('claimPendingCleverRoster', () => {
  test('adds the student to each active pending class and clears their pending rows', async () => {
    mockedPendingRosterRepo.getActivePendingClassIdsForCleverStudent.mockResolvedValue(
      ['class-1', 'class-2']
    )

    await PendingRosterService.claimPendingCleverRoster('cs-1', 'user-1')

    expect(
      mockedPendingRosterRepo.getActivePendingClassIdsForCleverStudent
    ).toHaveBeenCalledWith('cs-1', expect.anything())
    expect(
      mockedTeacherService.addStudentsToTeacherClassById
    ).toHaveBeenCalledTimes(2)
    expect(
      mockedTeacherService.addStudentsToTeacherClassById
    ).toHaveBeenCalledWith(['user-1'], 'class-1', expect.anything())
    expect(
      mockedTeacherService.addStudentsToTeacherClassById
    ).toHaveBeenCalledWith(['user-1'], 'class-2', expect.anything())
    expect(
      mockedPendingRosterRepo.deletePendingRosterForCleverStudent
    ).toHaveBeenCalledWith('cs-1', expect.anything())
  })

  test('rethrows when the claim fails, without clearing pending rows', async () => {
    mockedPendingRosterRepo.getActivePendingClassIdsForCleverStudent.mockResolvedValue(
      ['class-1']
    )
    mockedTeacherService.addStudentsToTeacherClassById.mockRejectedValue(
      new Error('db down')
    )

    await expect(
      PendingRosterService.claimPendingCleverRoster('cs-1', 'user-1')
    ).rejects.toThrow('db down')

    expect(
      mockedPendingRosterRepo.deletePendingRosterForCleverStudent
    ).not.toHaveBeenCalled()
  })
})

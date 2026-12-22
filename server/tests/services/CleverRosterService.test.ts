import { describe, test, expect, beforeEach, vi } from 'vitest'
import _ from 'lodash'

import * as CleverAPIService from '../../services/CleverAPIService'
import * as CleverRosterService from '../../services/CleverRosterService'
import * as FederatedCredentialService from '../../services/FederatedCredentialService'
import * as PendingRosterService from '../../services/PendingRosterService'
import * as StudentService from '../../services/StudentService'
import * as SubjectsService from '../../services/SubjectsService'
import * as TeacherService from '../../services/TeacherService'
import * as UserCreationService from '../../services/UserCreationService'
import {
  buildNewUser,
  buildTeacherClass,
  buildTeacherClassWithStudents,
} from '../mocks/generate'
import { GRADES } from '../../constants'
import * as SchoolRepo from '../../models/School'
import * as SchoolService from '../../services/SchoolService'

vi.mock(import('../../services/CleverAPIService'), async () => {
  const actual = await vi.importActual<
    typeof import('../../services/CleverAPIService')
  >('../../services/CleverAPIService')
  return {
    ...actual,
    getDistrictAccessToken: vi.fn(),
    getDistrict: vi.fn(),
    getSchoolsInDistrict: vi.fn(),
    getStudentsInSchool: vi.fn(),
  }
})
const mockedCleverAPIService = vi.mocked(CleverAPIService)
vi.mock(import('../../models/School'))
const mockedSchoolRepo = vi.mocked(SchoolRepo)
vi.mock(import('../../services/SchoolService'))
const mockedSchoolService = vi.mocked(SchoolService)
vi.mock(import('../../services/FederatedCredentialService'))
const mockedFedCredService = FederatedCredentialService
vi.mock(import('../../services/PendingRosterService'))
const mockedPendingRosterService = vi.mocked(PendingRosterService)
vi.mock(import('../../services/StudentService'))
const mockedStudentService = vi.mocked(StudentService)
vi.mock(import('../../services/SubjectsService'))
const mockedSubjectsService = vi.mocked(SubjectsService)
vi.mock(import('../../services/TeacherService'))
const mockedTeacherService = vi.mocked(TeacherService)
vi.mock(import('../../services/UserCreationService'))
const mockedUserCreationService = vi.mocked(UserCreationService)

describe('rosterDistrict', () => {
  const cleverStudent = {
    id: 'clever-student-1',
    email: 'student@district.org',
    name: { first: 'A', last: 'Student' },
    roles: { student: { grade: '9', sis_id: 'sourced-id-1' } },
  } as unknown as CleverAPIService.TCleverStudentData

  beforeEach(() => {
    vi.resetAllMocks()
    mockedCleverAPIService.getDistrictAccessToken.mockResolvedValue('token')
    mockedCleverAPIService.getSchoolsInDistrict.mockResolvedValue([
      { id: 'clever-school-1' },
    ] as unknown as Awaited<
      ReturnType<typeof CleverAPIService.getSchoolsInDistrict>
    >)
    mockedCleverAPIService.getStudentsInSchool
      .mockResolvedValueOnce([cleverStudent])
      .mockResolvedValueOnce([])
    mockedSchoolRepo.getUpchieveSchoolIdFromCleverId.mockResolvedValue(
      'uc-school-1'
    )
    mockedSchoolService.getSchool.mockResolvedValue({
      id: 'uc-school-1',
    } as unknown as Awaited<ReturnType<typeof SchoolService.getSchool>>)
    mockedUserCreationService.rosterPartnerStudents.mockResolvedValue({
      created: [],
      updated: [],
      deactivated: [],
      failed: [],
    } as unknown as Awaited<
      ReturnType<typeof UserCreationService.rosterPartnerStudents>
    >)
  })

  test('passes the Clever id for a Clever district', async () => {
    mockedCleverAPIService.getDistrict.mockResolvedValue({
      id: 'district-1',
      name: 'Clever District',
      sis_type: 'clever',
    })

    await CleverRosterService.rosterDistrict('district-1')

    const [students] =
      mockedUserCreationService.rosterPartnerStudents.mock.calls[0]
    expect(students[0].cleverId).toBe('clever-student-1')
    expect(students[0].sisId).toBeUndefined()
  })

  test('sends the sis_id instead of the Clever id for a ClassLink district', async () => {
    mockedCleverAPIService.getDistrict.mockResolvedValue({
      id: 'district-2',
      name: 'ClassLink District',
      sis_type: 'classlink-oneroster-api-v1p1',
    })

    await CleverRosterService.rosterDistrict('district-2')

    const [students] =
      mockedUserCreationService.rosterPartnerStudents.mock.calls[0]
    expect(students[0].cleverId).toBeUndefined()
    expect(students[0].sisId).toBe('sourced-id-1')
  })
})

describe('rosterTeacherClasses', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  test('creates the classes to add and adds the students', async () => {
    const cleverStudents = [
      { id: 'cs-1', roles: { student: { grade: 6 } } },
      { id: 'cs-2', roles: { student: { grade: 8 } } },
      { id: 'cs-3', roles: { student: { grade: 12 } } },
    ]
    const cleverClasses = [
      {
        id: 'cc-1',
        name: 'CleverClass1',
        subject: 'math',
        students: ['cs-1'],
      },
      {
        id: 'cc-2',
        name: 'CleverClass2',
        subject: 'english/language arts',
        students: ['cs-1', 'cs-2', 'cs-3'],
      },
      {
        id: 'cc3',
        name: 'CleverClass3',
        subject: 'language',
        students: [],
      },
    ]
    const teacherId = 't-1'

    mockedTeacherService.getTeacherById.mockResolvedValue({
      userId: teacherId,
      schoolId: 's-1',
      createdAt: new Date(),
    })
    mockedStudentService.getStudentByCleverId
      .mockResolvedValueOnce({
        id: 'ucs-1',
      })
      .mockResolvedValueOnce({
        id: 'ucs-2',
      })
      .mockResolvedValueOnce({
        id: 'ucs-3',
      })
    // No UPchieve classes, add all the Clever classes.
    mockedTeacherService.getTeacherClasses.mockResolvedValue([])
    mockedSubjectsService.getTopicIdFromName
      .mockResolvedValueOnce(0)
      .mockResolvedValueOnce(1)
      .mockResolvedValueOnce(2)
    mockedTeacherService.createTeacherClass
      .mockResolvedValueOnce(buildTeacherClass({ id: 'newClass1' }))
      .mockResolvedValueOnce(buildTeacherClass({ id: 'newClass2' }))
      .mockResolvedValueOnce(buildTeacherClass({ id: 'newClass3' }))

    await CleverRosterService.rosterTeacherClasses(
      teacherId,
      cleverClasses as unknown as CleverAPIService.TCleverSectionData[],
      cleverStudents as unknown as CleverAPIService.TCleverStudentData[]
    )

    expect(
      mockedTeacherService.removeStudentsFromTeacherClassById
    ).not.toHaveBeenCalled()
    expect(mockedTeacherService.deactivateTeacherClass).not.toHaveBeenCalled()

    expect(mockedTeacherService.createTeacherClass).toHaveBeenNthCalledWith(
      1,
      teacherId,
      cleverClasses[0].name,
      0,
      cleverClasses[0].id,
      expect.anything()
    )
    expect(mockedTeacherService.createTeacherClass).toHaveBeenNthCalledWith(
      2,
      teacherId,
      cleverClasses[1].name,
      1,
      cleverClasses[1].id,
      expect.anything()
    )
    expect(mockedTeacherService.createTeacherClass).toHaveBeenNthCalledWith(
      3,
      teacherId,
      cleverClasses[2].name,
      2,
      cleverClasses[2].id,
      expect.anything()
    )

    expect(
      mockedTeacherService.addStudentsToTeacherClassById
    ).toHaveBeenNthCalledWith(1, ['ucs-1'], 'newClass1', expect.anything())
    expect(
      mockedTeacherService.addStudentsToTeacherClassById
    ).toHaveBeenNthCalledWith(
      2,
      ['ucs-1', 'ucs-2', 'ucs-3'],
      'newClass2',
      expect.anything()
    )
    expect(
      mockedTeacherService.addStudentsToTeacherClassById
    ).toHaveBeenNthCalledWith(3, [], 'newClass3', expect.anything())
    for (const classId of ['newClass1', 'newClass2', 'newClass3']) {
      expect(
        mockedPendingRosterService.syncPendingStudentsForClass
      ).toHaveBeenCalledWith(classId, [], expect.anything())
    }
    expect(
      mockedTeacherService.updateLastSuccessfulCleverSync
    ).toHaveBeenCalledWith(teacherId, expect.anything())
  })

  test('adds or removes the students in the classes to update', async () => {
    const cleverStudents = [
      { id: 'cs-11', roles: { student: { grade: 7 } } },
      { id: 'cs-22', roles: { student: { grade: 9 } } },
      { id: 'cs-33', roles: { student: { grade: 11 } } },
    ]
    const cleverClasses = [
      {
        id: 'cc-11',
        name: 'CleverClass11',
        subject: 'math',
        students: ['cs-11', 'cs-33'],
      },
      {
        id: 'cc-22',
        name: 'CleverClass22',
        subject: 'english/language arts',
        students: ['cs-1', 'cs-22', 'cs-33'],
      },
      {
        id: 'cc-33',
        name: 'CleverClass33',
        subject: 'language',
        students: [],
      },
    ]
    const teacherId = 't-2'

    mockedTeacherService.getTeacherById.mockResolvedValue({
      userId: teacherId,
      schoolId: 's-2',
      createdAt: new Date(),
    })
    mockedStudentService.getStudentByCleverId
      .mockResolvedValueOnce({
        id: 'ucs-11',
      })
      .mockResolvedValueOnce({
        id: 'ucs-22',
      })
      .mockResolvedValueOnce({
        id: 'ucs-33',
      })
    // All Clever classes exist in UPchieve - update all the students for those classes.
    mockedTeacherService.getTeacherClasses.mockResolvedValue([
      buildTeacherClassWithStudents({
        id: 'ucc-11',
        cleverId: 'cc-11',
        students: [],
      }),
      buildTeacherClassWithStudents({
        id: 'ucc-22',
        cleverId: 'cc-22',
        students: [],
      }),
      buildTeacherClassWithStudents({
        id: 'ucc-33',
        cleverId: 'cc-33',
        students: [],
      }),
    ])
    mockedTeacherService.getStudentIdsInTeacherClass
      // Add student cs-33 into class ucc-11.
      .mockResolvedValueOnce(['ucs-11'])
      // No change in class ucc-22.
      .mockResolvedValueOnce(['ucs-11', 'ucs-22', 'ucs-33'])
      // Remove both students in class ucc-33.
      .mockResolvedValueOnce(['ucs-22', 'ucs-33'])

    await CleverRosterService.rosterTeacherClasses(
      teacherId,
      cleverClasses as unknown as CleverAPIService.TCleverSectionData[],
      cleverStudents as unknown as CleverAPIService.TCleverStudentData[]
    )

    expect(mockedTeacherService.createTeacherClass).not.toHaveBeenCalled()
    expect(mockedTeacherService.deactivateTeacherClass).not.toHaveBeenCalled()

    expect(
      mockedTeacherService.addStudentsToTeacherClassById
    ).toHaveBeenCalledWith(['ucs-33'], 'ucc-11', expect.anything())
    expect(
      mockedTeacherService.removeStudentsFromTeacherClassById
    ).toHaveBeenCalledWith(['ucs-22', 'ucs-33'], 'ucc-33', expect.anything())
    for (const classId of ['ucc-11', 'ucc-22', 'ucc-33']) {
      expect(
        mockedPendingRosterService.syncPendingStudentsForClass
      ).toHaveBeenCalledWith(classId, [], expect.anything())
    }
    expect(
      mockedTeacherService.updateLastSuccessfulCleverSync
    ).toHaveBeenCalledWith(teacherId, expect.anything())
  })

  test('archives the classes that no longer exist', async () => {
    const cleverStudents = [
      { id: 'cs-111', roles: { student: { grade: 10 } } },
      { id: 'cs-222', roles: { student: { grade: 9 } } },
      { id: 'cs-333', roles: { student: { grade: 6 } } },
    ]
    const teacherId = 't-3'

    mockedTeacherService.getTeacherById.mockResolvedValue({
      userId: teacherId,
      schoolId: 's-3',
      createdAt: new Date(),
    })
    mockedStudentService.getStudentByCleverId
      .mockResolvedValueOnce({
        id: 'ucs-111',
      })
      .mockResolvedValueOnce({
        id: 'ucs-222',
      })
      .mockResolvedValueOnce({
        id: 'ucs-333',
      })
    // None of these classes exist in Clever anymore.
    mockedTeacherService.getTeacherClasses.mockResolvedValue([
      buildTeacherClassWithStudents({
        id: 'ucc-111',
        cleverId: 'cc-111',
        students: [],
      }),
      buildTeacherClassWithStudents({
        id: 'ucc-222',
        cleverId: 'cc-222',
        students: [],
      }),
      buildTeacherClassWithStudents({
        id: 'ucc-333',
        cleverId: 'cc-333',
        students: [],
      }),
    ])

    await CleverRosterService.rosterTeacherClasses(
      teacherId,
      [],
      cleverStudents as unknown as CleverAPIService.TCleverStudentData[]
    )

    expect(mockedTeacherService.createTeacherClass).not.toHaveBeenCalled()
    expect(
      mockedTeacherService.getStudentIdsInTeacherClass
    ).not.toHaveBeenCalled()
    expect(
      mockedTeacherService.addStudentsToTeacherClassById
    ).not.toHaveBeenCalled()
    expect(
      mockedTeacherService.removeStudentsFromTeacherClassById
    ).not.toHaveBeenCalled()

    expect(mockedTeacherService.deactivateTeacherClass).toHaveBeenNthCalledWith(
      1,
      'ucc-111',
      expect.anything()
    )
    expect(mockedTeacherService.deactivateTeacherClass).toHaveBeenNthCalledWith(
      2,
      'ucc-222',
      expect.anything()
    )
    expect(mockedTeacherService.deactivateTeacherClass).toHaveBeenNthCalledWith(
      3,
      'ucc-333',
      expect.anything()
    )
    for (const classId of ['ucc-111', 'ucc-222', 'ucc-333']) {
      expect(
        mockedPendingRosterService.syncPendingStudentsForClass
      ).toHaveBeenCalledWith(classId, [], expect.anything())
    }
    expect(
      mockedTeacherService.updateLastSuccessfulCleverSync
    ).toHaveBeenCalledWith(teacherId, expect.anything())
  })

  test('adds pending students to the pending roster instead of the class', async () => {
    const teacherId = 't-5'
    const cleverStudents = [
      {
        id: 'cs-linked',
        email: 'linked@up.org',
        name: { first: 'Lin', last: 'Ked' },
        roles: { student: { grade: 9 } },
      },
      {
        id: 'cs-pending',
        email: 'pending@up.org',
        name: { first: 'Pen', last: 'Ding' },
        roles: { student: { grade: 9 } },
      },
      // Skipped: not in a valid grade, so neither added nor pending.
      {
        id: 'cs-fifth-grader',
        email: 'fifth@up.org',
        name: { first: 'Fif', last: 'Th' },
        roles: { student: { grade: 5 } },
      },
    ]
    const cleverClasses = [
      {
        id: 'cc-new',
        name: 'NewClass',
        subject: 'math',
        students: ['cs-linked', 'cs-pending', 'cs-fifth-grader'],
      },
      {
        id: 'cc-existing',
        name: 'ExistingClass',
        subject: 'math',
        students: ['cs-pending'],
      },
    ]
    const pendingStudent = {
      cleverStudentId: 'cs-pending',
      userId: 'ucs-unlinked',
      firstName: 'Pen',
      lastName: 'Ding',
    }

    mockedTeacherService.getTeacherById.mockResolvedValue({
      userId: teacherId,
      schoolId: 's-5',
      createdAt: new Date(),
    })
    mockedStudentService.getStudentByCleverId.mockImplementation(
      async (cleverId) =>
        cleverId === 'cs-linked' ? { id: 'ucs-linked' } : undefined
    )
    // The pending student's email matches an account that isn't linked to Clever.
    mockedStudentService.getStudentByEmail.mockResolvedValue({
      id: 'ucs-unlinked',
    })
    mockedTeacherService.getTeacherClasses.mockResolvedValue([
      buildTeacherClassWithStudents({
        id: 'ucc-existing',
        cleverId: 'cc-existing',
        students: [],
      }),
    ])
    mockedTeacherService.getStudentIdsInTeacherClass.mockResolvedValue([])
    mockedSubjectsService.getTopicIdFromName.mockResolvedValue(0)
    mockedTeacherService.createTeacherClass.mockResolvedValue(
      buildTeacherClass({ id: 'ucc-new' })
    )

    await CleverRosterService.rosterTeacherClasses(
      teacherId,
      cleverClasses as unknown as CleverAPIService.TCleverSectionData[],
      cleverStudents as unknown as CleverAPIService.TCleverStudentData[]
    )

    expect(mockedFedCredService.linkAccount).not.toHaveBeenCalled()
    expect(
      mockedTeacherService.addStudentsToTeacherClassById
    ).toHaveBeenCalledWith(['ucs-linked'], 'ucc-new', expect.anything())
    expect(
      mockedTeacherService.addStudentsToTeacherClassById
    ).not.toHaveBeenCalledWith(
      expect.arrayContaining(['ucs-unlinked']),
      expect.anything(),
      expect.anything()
    )
    expect(
      mockedPendingRosterService.syncPendingStudentsForClass
    ).toHaveBeenCalledWith('ucc-new', [pendingStudent], expect.anything())
    expect(
      mockedPendingRosterService.syncPendingStudentsForClass
    ).toHaveBeenCalledWith('ucc-existing', [pendingStudent], expect.anything())
  })

  describe('when one Clever student cannot be created', () => {
    const teacherId = 't-4'
    const cleverStudents = [
      {
        id: 'cs-a',
        email: 'a@up.org',
        name: { first: 'Ann', last: 'Adams' },
        roles: { student: { grade: 9 } },
      },
      {
        id: 'cs-b',
        email: 'b@up.org',
        name: { first: 'Bo', last: 'Bell' },
        roles: { student: { grade: 9 } },
      },
      {
        id: 'cs-c',
        email: 'c@up.org',
        name: { first: 'Cy', last: 'Cole' },
        roles: { student: { grade: 9 } },
      },
    ] as unknown as CleverAPIService.TCleverStudentData[]

    beforeEach(() => {
      mockedTeacherService.getTeacherById.mockResolvedValue({
        userId: teacherId,
        schoolId: 's-4',
        createdAt: new Date(),
      })
      mockedStudentService.getStudentByCleverId.mockResolvedValue(undefined)
      mockedStudentService.getStudentByEmail.mockResolvedValue(undefined)
      mockedTeacherService.getTeacherClasses.mockResolvedValue([])
      mockedUserCreationService.registerStudent.mockImplementation(
        async (_data, fedCred) => {
          if (fedCred?.profileId === 'cs-b')
            throw new Error('Could not create student')
          return buildNewUser({ id: `uc-${fedCred?.profileId}` })
        }
      )
    })

    test('skips that student and rosters the rest', async () => {
      const cleverClasses = [
        {
          id: 'cc-a',
          name: 'CleverClassA',
          subject: 'math',
          students: ['cs-a', 'cs-b', 'cs-c'],
        },
      ]
      mockedSubjectsService.getTopicIdFromName.mockResolvedValue(0)
      mockedTeacherService.createTeacherClass.mockResolvedValue(
        buildTeacherClass({ id: 'newClassA' })
      )

      await CleverRosterService.rosterTeacherClasses(
        teacherId,
        cleverClasses as unknown as CleverAPIService.TCleverSectionData[],
        cleverStudents
      )

      expect(
        mockedTeacherService.addStudentsToTeacherClassById
      ).toHaveBeenCalledWith(
        ['uc-cs-a', 'uc-cs-c'],
        'newClassA',
        expect.anything()
      )
      expect(
        mockedTeacherService.updateLastSuccessfulCleverSync
      ).toHaveBeenCalledWith(teacherId, expect.anything())
    })
  })

  describe('findOrCreateUpchieveStudent', () => {
    test('returns undefined if the student is not in a valid grade', async () => {
      const cleverStudent1 = {
        roles: {
          student: {
            grade: 5,
          },
        },
      }

      const ucStudent1 = await CleverRosterService.findOrCreateUpchieveStudent(
        cleverStudent1 as unknown as CleverAPIService.TCleverStudentData,
        'school-id'
      )
      expect(ucStudent1).toBe(undefined)

      const cleverStudent2 = {
        roles: {
          student: {
            grade: 13,
          },
        },
      }
      const ucStudent2 = await CleverRosterService.findOrCreateUpchieveStudent(
        cleverStudent2 as unknown as CleverAPIService.TCleverStudentData,
        'school-id'
      )
      expect(ucStudent2).toBe(undefined)

      const cleverStudent3 = {
        roles: {
          student: {
            grade: 'kindergarten',
          },
        },
      }
      const ucStudent3 = await CleverRosterService.findOrCreateUpchieveStudent(
        cleverStudent3 as unknown as CleverAPIService.TCleverStudentData,
        'school-id'
      )
      expect(ucStudent3).toBe(undefined)

      const cleverStudent4 = {
        roles: {
          student: {},
        },
      }
      const ucStudent4 = await CleverRosterService.findOrCreateUpchieveStudent(
        cleverStudent4 as unknown as CleverAPIService.TCleverStudentData,
        'school-id'
      )
      expect(ucStudent4).toBe(undefined)
    })

    test('can get the student by their Clever ID', async () => {
      const cleverStudent = {
        id: 'c-abc',
        roles: {
          student: {
            grade: 6,
          },
        },
      }
      mockedStudentService.getStudentByCleverId.mockResolvedValue({
        id: 'uc-abc',
      })

      const ucStudent = await CleverRosterService.findOrCreateUpchieveStudent(
        cleverStudent as unknown as CleverAPIService.TCleverStudentData,
        'school-id'
      )

      expect(ucStudent).toEqual({ status: 'rostered', id: 'uc-abc' })
      expect(mockedStudentService.getStudentByCleverId).toHaveBeenCalledWith(
        cleverStudent.id
      )
      expect(mockedStudentService.getStudentByEmail).not.toHaveBeenCalled()
    })

    test('creates the student if does not already exist', async () => {
      const cleverStudent = {
        id: 'c-zzz',
        email: 'zzz@up.org',
        name: {
          first: 'zzz',
          last: 'yyy',
        },
        roles: {
          student: {
            grade: 10,
          },
        },
      }
      mockedStudentService.getStudentByCleverId.mockResolvedValue(undefined)
      mockedStudentService.getStudentByEmail.mockResolvedValue(undefined)
      mockedUserCreationService.registerStudent.mockResolvedValue({
        id: 'uc-zzz',
        isAdmin: false,
        userType: 'student',
        firstName: 'any',
        proxyEmail: 'any',
        email: 'any',
      })

      const ucStudent = await CleverRosterService.findOrCreateUpchieveStudent(
        cleverStudent as unknown as CleverAPIService.TCleverStudentData,
        'school-id'
      )

      expect(ucStudent).toEqual({ status: 'rostered', id: 'uc-zzz' })
      expect(mockedStudentService.getStudentByCleverId).toHaveBeenCalledWith(
        cleverStudent.id
      )
      expect(mockedStudentService.getStudentByEmail).toHaveBeenCalledWith(
        cleverStudent.email
      )
      expect(mockedUserCreationService.registerStudent).toHaveBeenCalledWith(
        expect.objectContaining({
          email: cleverStudent.email,
          firstName: cleverStudent.name.first,
          lastName: cleverStudent.name.last,
          schoolId: 'school-id',
        }),
        {
          issuer: FederatedCredentialService.Issuer.CLEVER,
          profileId: cleverStudent.id,
        }
      )
    })
  })

  describe('categorizeTeacherClasses', () => {
    test('correctly categories classes to add, update, or remove', () => {
      const ucClasses = new Map<string, any>([
        ['update-this-class', {}],
        ['remove-this-class', {}],
      ])
      const cleverClasses = new Map<string, any>([
        ['add-this-class', {}],
        ['update-this-class', {}],
      ])

      const { classesToAdd, classesToUpdate, classesToRemove } =
        CleverRosterService.categorizeTeacherClasses(ucClasses, cleverClasses)

      expect(classesToAdd.length).toBe(1)
      expect(classesToAdd[0]).toBe('add-this-class')
      expect(classesToUpdate.length).toBe(1)
      expect(classesToUpdate[0]).toBe('update-this-class')
      expect(classesToRemove.length).toBe(1)
      expect(classesToRemove[0]).toBe('remove-this-class')
    })

    test('correctly categorizes as add all classes if none in UPchieve yet', () => {
      const ucClasses = new Map()
      const cleverClasses = new Map<string, any>([
        ['123', {}],
        ['456', {}],
        ['789', {}],
      ])

      const { classesToAdd, classesToUpdate, classesToRemove } =
        CleverRosterService.categorizeTeacherClasses(ucClasses, cleverClasses)

      expect(classesToAdd.length).toBe(3)
      expect(classesToUpdate.length).toBe(0)
      expect(classesToRemove.length).toBe(0)
    })

    test('correctly categorizes as update all classes if all the same', () => {
      const ucClasses = new Map<string, any>([
        ['aaa', {}],
        ['bbb', {}],
      ])
      const cleverClasses = new Map<string, any>([
        ['aaa', {}],
        ['bbb', {}],
      ])

      const { classesToAdd, classesToUpdate, classesToRemove } =
        CleverRosterService.categorizeTeacherClasses(ucClasses, cleverClasses)

      expect(classesToAdd.length).toBe(0)
      expect(classesToUpdate.length).toBe(2)
      expect(classesToRemove.length).toBe(0)
    })

    test('correctly categorizes as remove all classes if none the same', () => {
      const ucClasses = new Map<string, any>([
        ['a1z', {}],
        ['b2y', {}],
        ['c3x', {}],
        ['d4w', {}],
      ])
      const cleverClasses = new Map<string, any>([])

      const { classesToAdd, classesToUpdate, classesToRemove } =
        CleverRosterService.categorizeTeacherClasses(ucClasses, cleverClasses)

      expect(classesToAdd.length).toBe(0)
      expect(classesToUpdate.length).toBe(0)
      expect(classesToRemove.length).toBe(4)
    })
  })

  describe('categorizeStudentsInClass', () => {
    test('correctly categories students to add and remove', () => {
      const ucStudents = ['uc-1', 'uc-2', 'uc-3', 'uc-5']
      const cleverStudents = ['c-1', 'c-2', 'c-4', 'c-6']
      const mapOfAll = new Map<string, string>([
        ['c-1', 'uc-1'],
        ['c-2', 'uc-2'],
        ['c-3', 'uc-3'],
        ['c-4', 'uc-4'],
        ['c-5', 'uc-5'],
        ['c-6', 'uc-6'],
      ])

      const { studentsToAdd, studentsToRemove } =
        CleverRosterService.categorizeStudentsInClass(
          ucStudents,
          cleverStudents,
          mapOfAll
        )

      expect(studentsToAdd.length).toBe(2)
      expect(studentsToRemove.length).toBe(2)
      expect(studentsToAdd).toEqual(['uc-4', 'uc-6'])
      expect(studentsToRemove).toEqual(['uc-3', 'uc-5'])
    })

    test('correctly categories students to add', () => {
      const ucStudents: string[] = []
      const cleverStudents = ['c-11', 'c-22', 'c-33', 'c-44']
      const mapOfAll = new Map<string, string>([
        ['c-11', 'uc-11'],
        ['c-22', 'uc-22'],
        ['c-33', 'uc-33'],
        ['c-44', 'uc-44'],
      ])

      const { studentsToAdd, studentsToRemove } =
        CleverRosterService.categorizeStudentsInClass(
          ucStudents,
          cleverStudents,
          mapOfAll
        )

      expect(studentsToAdd.length).toBe(4)
      expect(studentsToRemove.length).toBe(0)
    })

    test('correctly categories students to remove', () => {
      const ucStudents = ['uc-aa', 'uc-bb', 'uc-cc', 'uc-dd']
      const cleverStudents: string[] = []
      const mapOfAll = new Map<string, string>([
        ['c-aa', 'uc-aa'],
        ['c-bb', 'uc-bb'],
        ['c-cc', 'uc-cc'],
        ['c-dd', 'uc-dd'],
      ])

      const { studentsToAdd, studentsToRemove } =
        CleverRosterService.categorizeStudentsInClass(
          ucStudents,
          cleverStudents,
          mapOfAll
        )

      expect(studentsToAdd.length).toBe(0)
      expect(studentsToRemove.length).toBe(4)
    })
  })
})

describe('cleverGradeToUpchieveGrade', () => {
  test.each([
    ['6', GRADES.SIXTH],
    ['9', GRADES.NINTH],
    ['12', GRADES.TWELVETH],
  ])('converts Clever grade %s to %s', (cleverGrade, expected) => {
    expect(CleverRosterService.cleverGradeToUpchieveGrade(cleverGrade)).toBe(
      expected
    )
  })

  test.each([
    '5',
    '13',
    'Kindergarten',
    'PostGraduate',
    'Ungraded',
    '',
    undefined,
  ])('returns undefined for Clever grade %o', (cleverGrade) => {
    expect(
      CleverRosterService.cleverGradeToUpchieveGrade(cleverGrade)
    ).toBeUndefined()
  })
})

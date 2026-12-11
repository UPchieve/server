import { describe, test, expect, beforeEach, vi } from 'vitest'
import request, { Response } from 'supertest'
import { mockApp, mockPassportMiddleware, mockRouter } from '../../mock-app'
import { routeStudents } from '../../../router/api/students'
import * as StudentRepo from '../../../models/Student/queries'
import * as AssignmentsService from '../../../services/AssignmentsService'
import * as StudentService from '../../../services/StudentService'
import config from '../../../config'
import { getUuid } from '../../../models/pgUtils'
import { FavoriteLimitReachedError } from '../../../services/Errors'
import {
  buildStudent,
  buildStudentAssignment,
  buildTeacherClass,
  buildTeacherClassForStudentPublic,
  buildUser,
} from '../../mocks/generate'

vi.mock(import('../../../models/Student/queries'))
vi.mock(import('../../../services/StudentService'))
vi.mock(import('../../../services/AssignmentsService'))
vi.mock(import('../../../utils/auth-utils'), async () => {
  const { mockAuthPassport } = await import('../../mocks/auth-passport')
  return {
    authPassport: mockAuthPassport({
      isAdmin(_req, _res, next) {
        next()
      },
    }),
  }
})
const mockedStudentRepo = vi.mocked(StudentRepo)
const mockedAssignmentsService = vi.mocked(AssignmentsService)
const mockedStudentService = vi.mocked(StudentService)

const app = mockApp()

let mockUser = buildUser()

function mockGetUser() {
  return mockUser
}

app.use(mockPassportMiddleware(mockGetUser))

// use the students router
const router = mockRouter()
routeStudents(router)
app.use('/api', router)

const agent = request.agent(app)
function sendGet(path: string): Promise<Response> {
  return agent.get(path).set('Accept', 'application/json')
}

function sendPost(
  path: string,
  payload?: Record<string, unknown>
): Promise<Response> {
  return agent.post(path).set('Accept', 'application/json').send(payload)
}

describe('routeStudents', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    mockUser = buildStudent()
  })

  describe('GET /api/students/remaining-favorite-volunteers', () => {
    test('Students should see remaining number of volunteers they can favorite', async () => {
      const totalFavorited = 5
      mockedStudentRepo.getTotalFavoriteVolunteers.mockResolvedValueOnce(
        totalFavorited
      )
      const response = await sendGet(
        '/api/students/remaining-favorite-volunteers'
      )
      expect(response.body).toEqual({
        remaining: config.favoriteVolunteerLimit - totalFavorited,
      })
      expect(mockedStudentRepo.getTotalFavoriteVolunteers).toHaveBeenCalledWith(
        mockUser.id
      )
      expect(response.status).toBe(200)
    })
  })

  describe('GET /api/students/favorite-volunteers/:volunteerId', () => {
    test('Students should see volunteer is favorited', async () => {
      const volunteerId = getUuid()
      const expectedIsFavorite = false
      mockedStudentRepo.isFavoriteVolunteer.mockResolvedValueOnce(
        expectedIsFavorite
      )
      const response = await sendGet(
        `/api/students/favorite-volunteers/${volunteerId}`
      )

      expect(response.body).toEqual({ isFavorite: expectedIsFavorite })
      expect(response.status).toBe(200)
    })
  })

  describe('POST /api/students/favorite-volunteers/:volunteerId', () => {
    test('Students should be able to favorite volunteer', async () => {
      const volunteerId = getUuid()
      const expectedIsFavorite = true
      const payload = { isFavorite: expectedIsFavorite }
      mockedStudentService.checkAndUpdateVolunteerFavoriting.mockResolvedValueOnce(
        { isFavorite: true }
      )
      const response = await sendPost(
        `/api/students/favorite-volunteers/${volunteerId}`,
        payload
      )

      expect(response.body).toEqual({ isFavorite: expectedIsFavorite })
      expect(response.status).toBe(200)
    })

    test('Students should be able to favorite volunteer with sessionId in the payload', async () => {
      const volunteerId = getUuid()
      const expectedIsFavorite = true
      const payload = { isFavorite: expectedIsFavorite, sessionId: getUuid() }
      mockedStudentService.checkAndUpdateVolunteerFavoriting.mockResolvedValueOnce(
        { isFavorite: true }
      )
      const response = await sendPost(
        `/api/students/favorite-volunteers/${volunteerId}`,
        payload
      )

      expect(response.body).toEqual({ isFavorite: expectedIsFavorite })
      expect(response.status).toBe(200)
    })

    test('Students should be able to unfavorite volunteer', async () => {
      const volunteerId = getUuid()
      const expectedIsFavorite = false
      const payload = { isFavorite: expectedIsFavorite }
      mockedStudentService.checkAndUpdateVolunteerFavoriting.mockResolvedValueOnce(
        { isFavorite: false }
      )
      const response = await sendPost(
        `/api/students/favorite-volunteers/${volunteerId}`,
        payload
      )

      expect(response.body).toEqual({ isFavorite: expectedIsFavorite })
      expect(response.status).toBe(200)
    })

    test('Students should be not be able to favorite more than max volunteers', async () => {
      const volunteerId = getUuid()
      const expectedIsFavorite = true
      const payload = { isFavorite: expectedIsFavorite }
      mockedStudentService.checkAndUpdateVolunteerFavoriting.mockImplementationOnce(
        async () => {
          throw new FavoriteLimitReachedError(
            'Favorite volunteer limit reached.'
          )
        }
      )
      const response = await sendPost(
        `/api/students/favorite-volunteers/${volunteerId}`,
        payload
      )

      expect(response.status).toBe(422)
      expect(response.body).toEqual({
        success: false,
        message: 'Favorite volunteer limit reached.',
      })
    })
  })

  describe('GET /api/students/past-volunteers', () => {
    test('Students should get a list of past volunteers', async () => {
      const lastSession = {
        sessionId: getUuid(),
        subjectName: 'algebraOne',
        subjectDisplayName: 'Algebra 1',
        createdAt: new Date('2026-10-01T12:00:00.000Z'),
        timeTutored: 600000,
      }
      const pastVolunteers = [
        {
          volunteerId: getUuid(),
          firstName: 'Test 1',
          subjects: ['algebraOne'],
          numSessions: 3,
          lastSession,
          isFavorite: true,
          isUnavailable: false,
          publicProfileStats: {
            occupation: ['A graduate student'],
            numSessionsTutored: 12,
          },
        },
        {
          volunteerId: getUuid(),
          firstName: 'Test 2',
          subjects: [],
          numSessions: 1,
          lastSession,
          isFavorite: false,
          isUnavailable: true,
          publicProfileStats: {},
        },
      ]
      const expected = pastVolunteers.map((volunteer) => ({
        ...volunteer,
        lastSession: {
          ...lastSession,
          createdAt: '2026-10-01T12:00:00.000Z',
        },
      }))
      mockedStudentService.getPastVolunteersByStudentId.mockResolvedValueOnce(
        pastVolunteers
      )
      const response = await sendGet('/api/students/past-volunteers')
      expect(response.body).toEqual({ pastVolunteers: expected })
      expect(
        mockedStudentService.getPastVolunteersByStudentId
      ).toHaveBeenCalledWith(mockUser.id)
      expect(response.status).toBe(200)
    })
  })

  describe('GET /api/students/partners/active', () => {
    test('returns active partners for student', async () => {
      mockUser = buildUser({ isAdmin: true })
      const studentId = getUuid()
      const activePartners = [
        {
          id: getUuid(),
          name: 'Partner 1',
          schoolId: getUuid(),
          siteName: 'Partner Site',
        },
        { id: getUuid(), name: 'Partner 2' },
      ]
      mockedStudentService.adminGetActivePartnersForStudent.mockResolvedValueOnce(
        activePartners
      )

      const response = await sendGet(
        `/api/students/partners/active?student=${studentId}`
      )
      expect(response.status).toBe(200)
      expect(
        mockedStudentService.adminGetActivePartnersForStudent
      ).toHaveBeenCalledWith(studentId)
      expect(response.body).toEqual({ activePartners })
    })

    test('returns empty list when service returns undefined', async () => {
      mockUser = buildUser({ isAdmin: true })
      const studentId = getUuid()
      mockedStudentService.adminGetActivePartnersForStudent.mockResolvedValueOnce(
        undefined
      )

      const response = await sendGet(
        `/api/students/partners/active?student=${studentId}`
      )

      expect(response.status).toBe(200)
      expect(response.body).toEqual({ activePartners: [] })
    })
  })

  describe('GET /api/students/classes', () => {
    test('returns active classes for student', async () => {
      const classes = [
        buildTeacherClass(),
        buildTeacherClass({ topicId: undefined }),
      ]
      mockedStudentService.getActiveClassesForStudent.mockResolvedValueOnce(
        classes
      )

      const response = await sendGet('/api/students/classes')
      expect(response.status).toBe(200)
      expect(
        mockedStudentService.getActiveClassesForStudent
      ).toHaveBeenCalledWith(mockUser.id)
      expect(response.body).toEqual({
        classes: classes.map((teacherClass) =>
          buildTeacherClassForStudentPublic(teacherClass)
        ),
      })
    })
  })

  describe('GET /api/students/assignments', () => {
    test('returns assignments for student', async () => {
      const assignments = [buildStudentAssignment(), buildStudentAssignment()]
      mockedAssignmentsService.getAssignmentsByStudentId.mockResolvedValueOnce(
        assignments
      )

      const response = await sendGet('/api/students/assignments')
      expect(response.status).toBe(200)
      expect(
        mockedAssignmentsService.getAssignmentsByStudentId
      ).toHaveBeenCalledWith(mockUser.id)
      expect(response.body).toEqual({
        assignments: assignments.map((assignment) => ({
          ...assignment,
          assignedAt: assignment.assignedAt.toISOString(),
          dueDate: assignment.dueDate?.toISOString(),
          startDate: assignment.startDate?.toISOString(),
          submittedAt: assignment.submittedAt?.toISOString(),
        })),
      })
    })
  })
})

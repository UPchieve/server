import { describe, test, expect, beforeEach, vi } from 'vitest'
import request, { Response } from 'supertest'
import { mockApp, mockPassportMiddleware } from '../../mock-app'
import { routes as routeApiPublic } from '../../../router/api-public'
import * as StudentService from '../../../services/StudentService'
import * as TeacherService from '../../../services/TeacherService'
import {
  buildTeacherClass,
  buildTeacherClassPublic,
  buildUser,
  getEmail,
} from '../../mocks/generate'
import { getUuid } from '../../../models/pgUtils'
import { AppUser } from '../../types'

vi.mock(import('../../../services/StudentService'))
vi.mock(import('../../../services/TeacherService'))
vi.mock(import('../../../logger'))

const mockedStudentService = vi.mocked(StudentService)
const mockedTeacherService = vi.mocked(TeacherService)

let mockUser = buildUser()

function mockGetUser() {
  return mockUser
}

const app = mockApp()
app.use(mockPassportMiddleware(mockGetUser))
routeApiPublic(app)

const agent = request.agent(app)

function sendPost(
  path: string,
  payload?: Record<string, unknown>
): Promise<Response> {
  return agent.post(path).set('Accept', 'application/json').send(payload)
}

describe('routeApiPublic', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    mockUser = buildUser()
  })

  describe('POST /api-public/students/class', () => {
    const classCode = getUuid()
    test('adds authenticated user to class when authenticated email matches request email', async () => {
      const email = mockUser.email
      const teacherClass = buildTeacherClass({ code: classCode })

      mockedTeacherService.addStudentToTeacherClassByClassCode.mockResolvedValueOnce(
        teacherClass
      )

      const response = await sendPost('/api-public/students/class', {
        classCode,
        email,
      })
      expect(response.status).toBe(200)
      expect(
        mockedTeacherService.addStudentToTeacherClassByClassCode
      ).toHaveBeenCalledWith(mockUser.id, classCode)
      expect(response.body).toEqual({
        teacherClass: buildTeacherClassPublic(teacherClass),
      })
      expect(
        mockedTeacherService.getTeacherClassByClassCode
      ).not.toHaveBeenCalled()
      expect(
        mockedStudentService.doesStudentWithEmailExist
      ).not.toHaveBeenCalled()
    })

    test('returns whether student exists when authenticated email does not match request email', async () => {
      const email = mockUser.email
      const teacherClass = buildTeacherClass({ code: classCode })

      mockUser = buildUser({
        email: getEmail(),
      })
      // TODO: Update underlying type
      mockedTeacherService.getTeacherClassByClassCode.mockResolvedValueOnce(
        teacherClass
      )
      mockedStudentService.doesStudentWithEmailExist.mockResolvedValueOnce(true)

      const response = await sendPost('/api-public/students/class', {
        classCode,
        email,
      })
      expect(response.status).toBe(200)
      expect(
        mockedTeacherService.getTeacherClassByClassCode
      ).toHaveBeenCalledWith(classCode)
      expect(
        mockedStudentService.doesStudentWithEmailExist
      ).toHaveBeenCalledWith(email)
      expect(response.body).toEqual({
        isExistingStudent: true,
      })
      expect(
        mockedTeacherService.addStudentToTeacherClassByClassCode
      ).not.toHaveBeenCalled()
    })

    test('returns whether student exists when request is unauthenticated', async () => {
      const email = getEmail()
      const teacherClass = buildTeacherClass({ code: classCode })
      mockUser = undefined as unknown as AppUser
      // TODO: Update underlying type
      mockedTeacherService.getTeacherClassByClassCode.mockResolvedValueOnce(
        teacherClass
      )
      mockedStudentService.doesStudentWithEmailExist.mockResolvedValueOnce(
        false
      )

      const response = await sendPost('/api-public/students/class', {
        classCode,
        email,
      })
      expect(response.status).toBe(200)
      expect(
        mockedTeacherService.getTeacherClassByClassCode
      ).toHaveBeenCalledWith(classCode)
      expect(
        mockedStudentService.doesStudentWithEmailExist
      ).toHaveBeenCalledWith(email)
      expect(response.body).toEqual({
        isExistingStudent: false,
      })
    })

    test('returns 422 when class code is invalid', async () => {
      mockedTeacherService.getTeacherClassByClassCode.mockResolvedValueOnce(
        undefined
      )

      const response = await sendPost('/api-public/students/class', {
        classCode: 'BADCODE',
        email: getEmail(),
      })
      expect(response.status).toBe(422)
      expect(
        mockedTeacherService.getTeacherClassByClassCode
      ).toHaveBeenCalledWith('BADCODE')
      expect(
        mockedStudentService.doesStudentWithEmailExist
      ).not.toHaveBeenCalled()
    })
  })
})

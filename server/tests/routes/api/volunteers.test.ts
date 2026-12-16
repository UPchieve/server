import { describe, test, expect, beforeEach, afterEach, vi } from 'vitest'
import request, { Response } from 'supertest'
import {
  NextFunction,
  Request as ExpressRequest,
  Response as ExpressResponse,
} from 'express'
import { mockApp, mockPassportMiddleware, mockRouter } from '../../mock-app'
import { routeVolunteers } from '../../../router/api/volunteers'
import * as VolunteersCtrl from '../../../controllers/VolunteersCtrl'
import * as VolunteerService from '../../../services/VolunteerService'
import * as PresenceService from '../../../services/PresenceService'
import * as UserActionService from '../../../services/UserActionService'
import * as cache from '../../../cache'
import config from '../../../config'
import {
  buildHeatMap,
  buildUser,
  buildVolunteerToReview,
  buildVolunteerToReviewPublic,
} from '../../mocks/generate'
import { getUuid } from '../../../models/pgUtils'
import { ACCOUNT_USER_ACTIONS, DAYS, HOURS } from '../../../constants'
import moment from 'moment'
import * as Queue from '../../../services/SessionOfferService/queue'
import { redisClient } from '../../../services/RedisService'
import SocketService from '../../../services/SocketService'
import { useFakeDate } from '../../fake-date'
import { resetQueueWaitingSpans } from '../../mocks/queue-waiting-span'

function isAdmin(
  _req: ExpressRequest,
  _res: ExpressResponse,
  next: NextFunction
): void {
  next()
}

vi.mock(import('../../../controllers/VolunteersCtrl'))
vi.mock(import('../../../services/VolunteerService'))
vi.mock(import('../../../services/UserActionService'))
vi.mock(import('../../../cache'))
vi.mock(import('../../../logger'))
vi.mock(import('../../../services/AnalyticsService'))
vi.mock(
  import('../../../models/QueueWaitingSpan'),
  async () => await vi.importActual('../../mocks/queue-waiting-span')
)
vi.mock(import('../../../services/SocketService'))
vi.mock(import('../../../utils/auth-utils'), async (importOriginal) => {
  const { authPassport } = await importOriginal()
  return { authPassport: { ...authPassport, isAdmin } }
})

const mockedVolunteersCtrl = vi.mocked(VolunteersCtrl)
const mockedVolunteerService = vi.mocked(VolunteerService)
const mockedCache = vi.mocked(cache)

const router = mockRouter()
routeVolunteers(router)

let mockUser = buildUser()

const app = mockApp()
app.use(mockPassportMiddleware(() => mockUser))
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

describe('routeVolunteers', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  describe('GET /api/volunteers/availability/:certifiedSubject', () => {
    test('returns aggregated volunteer availabilities', async () => {
      const subject = 'algebraOne'
      const aggAvailabilities = {
        ...buildHeatMap(),
        daysOfWeek: ['Sunday', 'Monday'] as DAYS[],
        timesOfDay: ['12a', '1a'] as HOURS[],
        table: Array(7)
          .fill(0)
          .map(() => Array(24).fill(0)),
        min: 0,
        max: 4,
      }
      mockedVolunteersCtrl.getVolunteersAvailability.mockResolvedValueOnce(
        aggAvailabilities
      )

      const response = await sendGet(`/api/volunteers/availability/${subject}`)
      expect(response.status).toBe(200)
      expect(
        mockedVolunteersCtrl.getVolunteersAvailability
      ).toHaveBeenCalledWith(subject)
      expect(response.body).toEqual({
        msg: 'Users retreived from database',
        aggAvailabilities,
      })
    })
  })

  describe('GET /api/volunteers/review', () => {
    test('returns volunteers to review', async () => {
      const volunteers = [buildVolunteerToReview()]
      const page = 1
      mockedVolunteerService.getVolunteersToReview.mockResolvedValueOnce({
        volunteers,
        isLastPage: false,
      })

      const response = await sendGet(`/api/volunteers/review?page=${page}`)
      expect(response.status).toBe(200)
      expect(mockedVolunteerService.getVolunteersToReview).toHaveBeenCalledWith(
        page
      )
      expect(response.body).toEqual({
        volunteers: volunteers.map(buildVolunteerToReviewPublic),
        isLastPage: false,
      })
    })

    test('defaults page to 1 when page query is missing', async () => {
      mockedVolunteerService.getVolunteersToReview.mockResolvedValueOnce({
        volunteers: [],
        isLastPage: true,
      })

      const response = await sendGet('/api/volunteers/review')
      expect(response.status).toBe(200)
      expect(mockedVolunteerService.getVolunteersToReview).toHaveBeenCalledWith(
        1
      )
    })

    test('returns fixed error message on failure', async () => {
      mockedVolunteerService.getVolunteersToReview.mockRejectedValueOnce(
        new Error('Error')
      )

      const response = await sendGet('/api/volunteers/review')
      expect(response.status).toBe(500)
      expect(response.body).toEqual({
        err: 'There was an error retrieving the pending volunteers.',
      })
    })
  })

  describe('POST /api/volunteers/review/:id', () => {
    test('updates pending volunteer status to approved', async () => {
      const volunteerId = getUuid()
      mockedVolunteerService.updatePendingVolunteerStatus.mockResolvedValueOnce()

      const response = await sendPost(`/api/volunteers/review/${volunteerId}`, {
        photoIdStatus: 'APPROVED',
      })
      expect(response.status).toBe(200)
      expect(
        mockedVolunteerService.updatePendingVolunteerStatus
      ).toHaveBeenCalledWith(volunteerId, 'approved')
    })

    test('returns error message on failure', async () => {
      const volunteerId = getUuid()
      const errorMessage = 'Failed to update'
      mockedVolunteerService.updatePendingVolunteerStatus.mockRejectedValueOnce(
        new Error(errorMessage)
      )

      const response = await sendPost(`/api/volunteers/review/${volunteerId}`, {
        photoIdStatus: 'REJECTED',
      })
      expect(response.status).toBe(500)
      expect(response.body).toEqual({ err: errorMessage })
    })
  })

  describe('GET /api/volunteers/hours-last-updated', () => {
    test('returns formatted last updated date', async () => {
      const updatedAt = new Date()
      mockedCache.get.mockResolvedValueOnce(updatedAt.toISOString())

      const response = await sendGet('/api/volunteers/hours-last-updated')
      expect(response.status).toBe(200)
      expect(mockedCache.get).toHaveBeenCalledWith(
        config.cacheKeys.updateTotalVolunteerHoursLastRun
      )
      expect(response.body).toEqual({
        lastUpdated: moment(updatedAt).format('M/DD/YYYY'),
      })
    })

    test('returns 409 when cache key is not found', async () => {
      mockedCache.get.mockRejectedValueOnce(
        new cache.KeyNotFoundError('Missing key')
      )

      const response = await sendGet('/api/volunteers/hours-last-updated')
      expect(response.status).toBe(409)
    })

    test('returns 500 for other non cache related errors', async () => {
      const errorMessage = 'Error'
      mockedCache.get.mockRejectedValueOnce(new Error(errorMessage))

      const response = await sendGet('/api/volunteers/hours-last-updated')
      expect(response.status).toBe(500)
      expect(response.body).toEqual({
        err: errorMessage,
      })
    })
  })

  describe('GET /api/volunteers/presence', () => {
    test('returns volunteer presence by subject', async () => {
      const presenceBySubject = {
        algebraOne: 3,
        biology: 2,
      }
      mockedVolunteerService.getSubjectPresence.mockResolvedValueOnce(
        presenceBySubject
      )

      const response = await sendGet('/api/volunteers/presence')
      expect(response.status).toBe(200)
      expect(mockedVolunteerService.getSubjectPresence).toHaveBeenCalled()
      expect(response.body).toEqual({ presenceBySubject })
    })
  })
  describe('GET /api/volunteers/past-students', () => {
    test('returns the past students for the volunteer', async () => {
      const pastStudent = {
        studentId: getUuid(),
        firstName: 'Student',
        sessionId: getUuid(),
        subjectName: 'algebraOne',
        subjectDisplayName: 'Algebra 1',
        createdAt: new Date('2026-10-01T12:00:00.000Z'),
        timeTutored: 600000,
        canDirectMessage: true,
      }
      mockedVolunteerService.getPastStudentsByVolunteerId.mockResolvedValueOnce(
        [pastStudent]
      )

      const response = await sendGet('/api/volunteers/past-students')

      expect(response.status).toBe(200)
      expect(
        mockedVolunteerService.getPastStudentsByVolunteerId
      ).toHaveBeenCalledWith(mockUser.id)
      expect(response.body).toEqual({
        pastStudents: [
          { ...pastStudent, createdAt: '2026-10-01T12:00:00.000Z' },
        ],
      })
    })

    test('returns 500 on failure', async () => {
      mockedVolunteerService.getPastStudentsByVolunteerId.mockRejectedValueOnce(
        new Error('Error')
      )

      const response = await sendGet('/api/volunteers/past-students')

      expect(response.status).toBe(500)
    })
  })

  describe('POST /api/volunteers/queue/join', () => {
    const path = '/api/volunteers/queue/join'
    const emitJoinedQueue = vi.fn()

    beforeEach(async () => {
      useFakeDate()
      await redisClient.flushall()
      mockUser = buildUser({ isVolunteer: true, roles: ['volunteer'] })
      vi.mocked(SocketService.getInstance).mockReturnValue({
        emitJoinedQueue,
      } as unknown as SocketService)
    })

    afterEach(() => {
      mockUser = buildUser()
      vi.useRealTimers()
    })

    test('marks the coach as online before joining queue', async () => {
      expect(await PresenceService.isOnline(mockUser.id, 'volunteer')).toBe(
        false
      )

      const clientUUID = getUuid()
      const joinedAt = new Date().toISOString()
      const resp = await sendPost(path, { clientUUID })

      expect(resp.status).toBe(200)
      expect(resp.body).toEqual({ joinedAt })
      expect(await PresenceService.isOnline(mockUser.id, 'volunteer')).toBe(
        true
      )
      expect(UserActionService.createAccountAction).toHaveBeenCalledWith(
        expect.objectContaining({
          userId: mockUser.id,
          clientUUID,
          action: ACCOUNT_USER_ACTIONS.ACTIVE_ON_SITE,
        })
      )
    })

    test('returns an error if we never get `joinedAt` for the coach', async () => {
      const addToQueue = vi
        .spyOn(Queue, 'addToQueue')
        .mockResolvedValueOnce(undefined)
      try {
        const response = await sendPost(path, { clientUUID: getUuid() })

        expect(response.status).toBe(409)
        expect(response.body.clientMessage).toBe(
          "We couldn't add you to the queue. Please refresh the page and try again."
        )
        expect(response.body).not.toHaveProperty('joinedAt')
        expect(emitJoinedQueue).not.toHaveBeenCalled()
      } finally {
        addToQueue.mockRestore()
      }
    })

    test('returns a 403 if the coach is offline when joining (in case where no clientUUID and could not be marked online)', async () => {
      const isOnline = vi
        .spyOn(PresenceService, 'isOnline')
        .mockResolvedValueOnce(false)
      try {
        const response = await sendPost(path, { clientUUID: getUuid() })

        expect(response.status).toBe(403)
        expect(response.body.clientMessage).toBe(
          'You must be online as a volunteer to join the queue.'
        )
        expect(response.body).not.toHaveProperty('joinedAt')
        expect(await Queue.isUserInQueue(mockUser.id)).toBe(false)
        expect(emitJoinedQueue).not.toHaveBeenCalled()
      } finally {
        isOnline.mockRestore()
      }
    })
  })

  describe('GET /api/volunteers/queue', () => {
    beforeEach(async () => {
      useFakeDate()
      await redisClient.flushall()
      resetQueueWaitingSpans()
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    test('returns no check-in for a coach who is not on hold', async () => {
      const joinedAt = await Queue.addToQueue(mockUser.id)

      const response = await sendGet('/api/volunteers/queue')

      expect(response.status).toBe(200)
      expect(response.body).toEqual({
        isInQueue: true,
        inQueueSince: joinedAt!.toISOString(),
        checkIn: null,
      })
    })

    test('returns the check-in for a coach on hold', async () => {
      await Queue.addToQueue(mockUser.id)
      const expiresAt = await Queue.holdForCheckIn(mockUser.id, 'missed offer')

      const response = await sendGet('/api/volunteers/queue')

      expect(response.status).toBe(200)
      expect(response.body.checkIn).toEqual({
        reason: 'missed offer',
        expiresAt: expiresAt!.toISOString(),
      })
    })
  })

  describe('POST /api/volunteers/queue/check-in', () => {
    beforeEach(async () => {
      await redisClient.flushall()
      resetQueueWaitingSpans()
      vi.mocked(SocketService.getInstance).mockReturnValue({
        emitCheckedIn: vi.fn(),
      } as unknown as SocketService)
    })

    test('checks in a coach who is on hold', async () => {
      await Queue.addToQueue(mockUser.id)
      await Queue.holdForCheckIn(mockUser.id, 'missed offer')

      const response = await sendPost('/api/volunteers/queue/check-in')

      expect(response.status).toBe(200)
      expect(response.body).toEqual({ checkedIn: true })
    })
  })
})

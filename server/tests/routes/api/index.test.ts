import { describe, test, expect, beforeEach, vi } from 'vitest'
import request, { Response } from 'supertest'
import { mockApp } from '../../mock-app'
import { routes } from '../../../router/api'
import * as UserModel from '../../../models/User'
import * as TwilioClient from '../../../clients/twilio'
import config from '../../../config'
import { buildVolunteer } from '../../mocks/generate'
import { AppVolunteer } from '../../types'

vi.mock(import('../../../router/api/volunteers'), () => ({
  routeVolunteers: vi.fn(),
}))
vi.mock(import('../../../router/api/verify'), () => ({
  routeVerify: vi.fn(),
}))
vi.mock(import('../../../router/api/session'), () => ({
  routeSession: vi.fn(),
}))
vi.mock(import('../../../router/api/calendar'), () => ({
  routeCalendar: vi.fn(),
}))
vi.mock(import('../../../router/api/sockets'), () => ({
  routeSockets: vi.fn(),
}))
vi.mock(import('../../../router/api/moderate'), () => ({
  routeModeration: vi.fn(),
}))
vi.mock(import('../../../router/api/push-token'), () => ({
  routePushToken: vi.fn(),
}))
vi.mock(import('../../../router/api/reports'), () => ({
  routeReports: vi.fn(),
}))
vi.mock(import('../../../router/api/survey'), () => ({
  routeSurvey: vi.fn(),
}))
vi.mock(import('../../../router/api/stats'), () => ({
  routes: vi.fn(),
}))
vi.mock(import('../../../router/api/training'), () => ({
  routeTraining: vi.fn(),
}))
vi.mock(import('../../../router/api/user'), () => ({
  routeUser: vi.fn(),
}))
vi.mock(import('../../../router/api/product-flags'), () => ({
  routeProductFlags: vi.fn(),
}))
vi.mock(import('../../../router/api/students'), () => ({
  routeStudents: vi.fn(),
}))
vi.mock(import('../../../router/api/subjects'), () => ({
  routeSubjects: vi.fn(),
}))
vi.mock(import('../../../router/api/progress-reports'), () => ({
  routeProgressReports: vi.fn(),
}))
vi.mock(import('../../../router/api/teachers'), () => ({
  routeTeachers: vi.fn(),
}))
vi.mock(import('../../../router/api/admin'), () => ({
  routeAdmin: vi.fn(),
}))
vi.mock(import('../../../router/api/voice-messages'), () => ({
  routeVoiceMessages: vi.fn(),
}))
vi.mock(import('../../../router/api/tutor-bot'), () => ({
  routeTutorBot: vi.fn(),
}))
vi.mock(import('../../../router/api/assignments'), () => ({
  routeAssignments: vi.fn(),
}))
vi.mock(import('../../../router/api/rewards'), () => ({
  routeRewards: vi.fn(),
}))
vi.mock(import('../../../router/api/nths-groups'), () => ({
  routeNTHSGroups: vi.fn(),
}))

vi.mock(import('../../../middleware/add-last-activity'), () => ({
  async addLastActivity(
    req: unknown,
    res: unknown,
    next: () => void
  ): Promise<void> {
    next()
  },
}))

vi.mock(import('../../../middleware/add-user-action'), () => ({
  async addUserAction(
    req: unknown,
    res: unknown,
    next: () => void
  ): Promise<void> {
    next()
  },
}))

let mockUser: AppVolunteer | undefined = buildVolunteer()

vi.mock(import('../../../utils/auth-utils'), async () => {
  const { mockAuthPassport } = await import('../../mocks/auth-passport')
  return {
    authPassport: mockAuthPassport({
      isAuthenticated(req, _res, next) {
        req.user = mockUser
        next()
      },
      isAdminOnly(_req, _res, next) {
        next()
      },
      isAdmin(_req, _res, next) {
        next()
      },
    }),
  }
})
vi.mock(import('../../../models/User'))
vi.mock(import('../../../services/MailService'))
vi.mock(import('../../../clients/twilio'))

const mockedUserModel = vi.mocked(UserModel)
const mockedTwilioClient = vi.mocked(TwilioClient)

const app = mockApp()
routes(app, {} as never)
const agent = request.agent(app)

function sendPost(path: string, payload?: object): Promise<Response> {
  return agent.post(path).set('Accept', 'application/json').send(payload)
}

function buildReferralLink(referralCode: string) {
  return `https://${config.client.host}/referral/${referralCode}`
}

describe('routes defined in router/api/index', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    mockUser = buildVolunteer()
  })

  describe('POST /api/send-referral-text', () => {
    test('should return success false when req.user is missing', async () => {
      mockUser = undefined

      const response = await sendPost('/api/send-referral-text', {})
      expect(response.status).toBe(200)
      expect(response.body).toEqual({ success: false })
      expect(mockedUserModel.getUserReferralLink).not.toHaveBeenCalled()
      expect(mockedTwilioClient.sendTextMessage).not.toHaveBeenCalled()
    })

    test('should return success false when no referral user is found', async () => {
      const volunteer = mockUser as AppVolunteer
      mockedUserModel.getUserReferralLink.mockResolvedValueOnce(undefined)

      const response = await sendPost('/api/send-referral-text', {
        phoneNumber: volunteer.phone,
      })
      expect(response.status).toBe(200)
      expect(response.body).toEqual({ success: false })
      expect(mockedUserModel.getUserReferralLink).toHaveBeenCalledWith(
        volunteer.id
      )
      expect(mockedTwilioClient.sendTextMessage).not.toHaveBeenCalled()
    })

    test('should send referral text and return success true', async () => {
      const volunteer = mockUser as AppVolunteer
      mockedUserModel.getUserReferralLink.mockResolvedValueOnce({
        email: volunteer.email,
        firstName: volunteer.firstName,
        referralCode: volunteer.referralCode,
      })

      const response = await sendPost('/api/send-referral-text', {
        phoneNumber: volunteer.phone,
      })
      expect(response.status).toBe(200)
      expect(response.body).toEqual({ success: true })
      expect(mockedUserModel.getUserReferralLink).toHaveBeenCalledWith(
        volunteer.id
      )
      expect(mockedTwilioClient.sendTextMessage).toHaveBeenCalledWith(
        volunteer.phone,
        `Hey! Want to change lives in your spare time? ✨
        ${volunteer.firstName} is volunteering online at UPchieve to tutor students at low-income schools and thought you'd enjoy it, too! 🍎
        💬 It's all chat & audio based and you can tutor as little or as much as you want. (Plus earn volunteer hours!)
        Sign up today to start making an impact! ${buildReferralLink(volunteer.referralCode)}`
      )
    })

    test('should return success false when sendTextMessage throws', async () => {
      const volunteer = mockUser as AppVolunteer
      mockedUserModel.getUserReferralLink.mockResolvedValueOnce({
        email: volunteer.email,
        firstName: volunteer.firstName,
        referralCode: volunteer.referralCode,
      })
      mockedTwilioClient.sendTextMessage.mockRejectedValueOnce(
        new Error('Error')
      )

      const response = await sendPost('/api/send-referral-text', {
        phoneNumber: volunteer.phone,
      })
      expect(response.status).toBe(200)
      expect(response.body).toEqual({ success: false })
    })
  })
})

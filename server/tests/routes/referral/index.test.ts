import { describe, test, expect, beforeEach, vi } from 'vitest'
import request, { Response } from 'supertest'
import { mockApp } from '../../mock-app'
import * as ReferralRouter from '../../../router/referral'
import * as UserService from '../../../services/UserService'
import { buildUserByReferralCode } from '../../mocks/generate'
import { getUuid } from '../../../models/pgUtils'

vi.mock(import('../../../services/UserService'))
vi.mock(import('../../../logger'))

const mockedUserService = vi.mocked(UserService)

const app = mockApp()
ReferralRouter.routes(app)

const agent = request.agent(app)

function sendGet(path: string): Promise<Response> {
  return agent.get(path).set('Accept', 'application/json')
}

describe('routeReferral', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('GET /api-public/referral/:referralCode', () => {
    const referralCode = getUuid()
    test('returns user for referral code', async () => {
      const user = buildUserByReferralCode()
      mockedUserService.getUserByReferralCode.mockResolvedValueOnce(user)

      const response = await sendGet(`/api-public/referral/${referralCode}`)
      expect(response.status).toBe(200)
      expect(mockedUserService.getUserByReferralCode).toHaveBeenCalledWith(
        referralCode
      )
      expect(response.body).toEqual({
        user,
      })
    })

    test('returns an empty response when referral code is not found', async () => {
      mockedUserService.getUserByReferralCode.mockResolvedValueOnce(undefined)

      const response = await sendGet(`/api-public/referral/${referralCode}`)
      expect(response.status).toBe(200)
      expect(mockedUserService.getUserByReferralCode).toHaveBeenCalledWith(
        referralCode
      )
      expect(response.body).toStrictEqual({})
    })

    test('returns 500 when service throws', async () => {
      const errorMessage = 'Error'
      mockedUserService.getUserByReferralCode.mockRejectedValueOnce(
        new Error(errorMessage)
      )

      const response = await sendGet(`/api-public/referral/${referralCode}`)
      expect(response.status).toBe(500)
      expect(mockedUserService.getUserByReferralCode).toHaveBeenCalledWith(
        referralCode
      )
      expect(response.body).toEqual({
        err: errorMessage,
      })
    })
  })
})

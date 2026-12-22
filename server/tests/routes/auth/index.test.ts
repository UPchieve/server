import { describe, test, expect, beforeEach, afterEach, vi } from 'vitest'
import request, { Response } from 'supertest'
import { Request as ExpressRequest, Response as ExpressResponse } from 'express'
import passport from 'passport'
import * as AuthRouter from '../../../router/auth'
import * as AuthService from '../../../services/AuthService'
import * as UserCreationService from '../../../services/UserCreationService'
import * as StudentService from '../../../services/StudentService'
import * as FedCredService from '../../../services/FederatedCredentialService'
import * as UserRolesService from '../../../services/UserRolesService'
import * as UserAction from '../../../models/UserAction'
import * as UserQueries from '../../../models/User/queries'
import * as LegacyUser from '../../../models/User/legacy-user'
import * as AccountVerificationClient from '../../../clients/twilio'
import {
  buildCreatedVolunteer,
  buildLegacyUser,
  buildLegacyUserPublic,
  buildNewUser,
  buildStudentPartnerOrg,
  buildUser,
  buildVolunteerPartnerOrg,
  getEmail,
  getLastName,
} from '../../mocks/generate'
import { mockApp, mockPassportMiddleware } from '../../mock-app'
import { ACCOUNT_USER_ACTIONS, VERIFICATION_METHOD } from '../../../constants'
import { RoleContext } from '../../../services/UserRolesService'
import { AppUser } from '../../types'
import { getUuid } from '../../../models/pgUtils'
import logger from '../../../logger'

vi.mock(import('../../../services/AuthService'))
vi.mock(import('../../../services/UserCreationService'))
vi.mock(import('../../../services/StudentService'))
vi.mock(import('../../../services/FederatedCredentialService'))
vi.mock(import('../../../services/UserRolesService'), async () => {
  const actual = await vi.importActual<
    typeof import('../../../services/UserRolesService')
  >('../../../services/UserRolesService')
  return {
    ...actual,
    switchActiveRole: vi.fn(),
  }
})
vi.mock(import('../../../models/UserAction'))
vi.mock(import('../../../models/User/queries'))
vi.mock(import('../../../models/User/legacy-user'))
vi.mock(import('../../../clients/twilio'))
vi.mock(import('../../../router/auth/passport-auth-middleware'))
vi.mock(import('../../../logger'))
vi.mock<{ default: Partial<typeof import('passport')> }>(
  import('passport'),
  () => ({
    default: {
      authenticate: vi.fn(() => {
        return (
          _req: ExpressRequest,
          _res: ExpressResponse,
          next?: Function
        ) => {
          if (next) return next()
        }
      }),
    },
  })
)
vi.mock(import('../../../utils/auth-utils'), async () => {
  const actual = await vi.importActual<
    typeof import('../../../utils/auth-utils')
  >('../../../utils/auth-utils')
  function isAdmin(
    _req: ExpressRequest,
    _res: ExpressResponse,
    next: () => void
  ) {
    next()
  }
  async function checkRecaptcha(
    _req: ExpressRequest,
    _res: ExpressResponse,
    next: () => void
  ) {
    next()
  }

  return {
    ...actual,
    authPassport: {
      ...actual.authPassport,
      isAdmin,
      checkRecaptcha,
      isTotpSessionValid: vi.fn(),
    },
  }
})

const mockedAuthService = vi.mocked(AuthService)
const mockedUserCreationService = vi.mocked(UserCreationService)
const mockedStudentService = vi.mocked(StudentService)
const mockedFedCredService = vi.mocked(FedCredService)
const mockedUserRolesService = vi.mocked(UserRolesService)
const mockedUserAction = vi.mocked(UserAction)
const mockedUserQueries = vi.mocked(UserQueries)
const mockedLegacyUser = vi.mocked(LegacyUser)
const mockedAccountVerificationClient = vi.mocked(AccountVerificationClient)
const mockedPassport = vi.mocked(passport)
const mockedLogger = vi.mocked(logger)

const US_IP_ADDRESS = '161.185.160.93'
const AUTH_ROUTE = '/auth'

let mockUser = buildUser()
const asyncLogin = vi.fn()
const asyncLogout = vi.fn()

function mockGetUser() {
  return mockUser
}

// SSO data to seed into each request's session, and the last session a route saw.
let mockSso: Record<string, unknown> | undefined
let lastSession: { sso?: any } | undefined

const app = mockApp()
app.use(mockPassportMiddleware(mockGetUser, asyncLogin, asyncLogout, vi.fn()))
app.use((req, _res, next) => {
  if (mockSso) (req.session as unknown as { sso?: unknown }).sso = mockSso
  lastSession = req.session as unknown as { sso?: any }
  next()
})
AuthRouter.routes(app)

const agent = request.agent(app)

function sendGet(path: string): Promise<Response> {
  return agent
    .get(AUTH_ROUTE + path)
    .set('X-Forwarded-For', US_IP_ADDRESS)
    .set('Accept', 'application/json')
}

function sendGetQuery(
  path: string,
  payload?: Record<string, unknown>
): Promise<Response> {
  return agent
    .get(AUTH_ROUTE + path)
    .set('X-Forwarded-For', US_IP_ADDRESS)
    .set('Accept', 'application/json')
    .query(payload ?? {})
}

function sendPost(
  path: string,
  payload?: Record<string, unknown>
): Promise<Response> {
  return agent
    .post(AUTH_ROUTE + path)
    .set('X-Forwarded-For', US_IP_ADDRESS)
    .set('Accept', 'application/json')
    .send(payload)
}

const password = 'Password123'

describe('AuthRouter.routes', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    mockUser = buildUser()
    mockSso = undefined
    lastSession = undefined
    asyncLogin.mockReset()
    asyncLogout.mockReset()
    asyncLogin.mockResolvedValue(undefined)
    asyncLogout.mockResolvedValue(undefined)
  })

  describe('GET /auth/status', () => {
    test('returns unauthenticated when req.user does not exist', async () => {
      mockUser = undefined as unknown as AppUser

      const response = await sendGet('/status')
      expect(response.status).toBe(200)
      expect(response.body).toEqual({ authenticated: false })
    })

    test('returns authenticated for non-admin user', async () => {
      mockUser = buildUser({ isAdmin: false })

      const response = await sendGet('/status')
      expect(response.status).toBe(200)
      expect(response.body).toEqual({ authenticated: true })
    })

    test('returns authenticated admin status with totp state', async () => {
      const { authPassport } = await import('../../../utils/auth-utils')
      vi.mocked(authPassport.isTotpSessionValid).mockReturnValueOnce(true)
      mockUser = buildUser({ isAdmin: true })

      const response = await sendGet('/status')
      expect(response.status).toBe(200)
      expect(authPassport.isTotpSessionValid).toHaveBeenCalled()
      expect(response.body).toEqual({
        authenticated: true,
        isAdmin: true,
        totpVerified: true,
      })
    })
  })

  describe('GET /auth/logout', () => {
    test('logs out and tracks logout action when user exists', async () => {
      const response = await sendGet('/logout')

      expect(response.status).toBe(200)
      expect(asyncLogout).toHaveBeenCalledTimes(1)
      expect(response.body).toEqual({
        msg: 'You have been logged out!',
      })
      expect(mockedUserAction.createAccountAction).toHaveBeenCalledWith({
        userId: mockUser.id,
        action: ACCOUNT_USER_ACTIONS.LOGGED_OUT,
        ipAddress: expect.any(String),
      })
    })

    test('logs out and does not track action when user does not exist', async () => {
      mockUser = undefined as unknown as AppUser

      const response = await sendGet('/logout')
      expect(response.status).toBe(200)
      expect(asyncLogout).toHaveBeenCalledTimes(1)
      expect(mockedUserAction.createAccountAction).not.toHaveBeenCalled()
    })
  })

  describe('POST /auth/login', () => {
    test('returns legacy user and tracks login', async () => {
      const user = buildLegacyUser()
      mockedLegacyUser.getLegacyUserObject.mockResolvedValueOnce(user)

      const response = await sendPost('/login', {
        email: user.email,
        password,
      })
      expect(response.status).toBe(200)
      expect(mockedLegacyUser.getLegacyUserObject).toHaveBeenCalledWith(
        mockUser.id
      )
      expect(mockedUserAction.createAccountAction).toHaveBeenCalledWith({
        userId: user.id,
        action: ACCOUNT_USER_ACTIONS.LOGGED_IN,
        ipAddress: expect.any(String),
      })
      expect(response.body).toEqual({
        user: buildLegacyUserPublic(user),
      })
    })

    test('switches active role when forceLoginWithRole is allowed', async () => {
      const user = buildLegacyUser({
        userType: 'student',
        roleContext: new RoleContext(
          ['student', 'volunteer'],
          'student',
          'student'
        ),
      })
      const newRoleContext = new RoleContext(
        ['student', 'volunteer'],
        'volunteer',
        'volunteer'
      )
      mockedLegacyUser.getLegacyUserObject.mockResolvedValueOnce(user)
      mockedUserRolesService.switchActiveRole.mockResolvedValueOnce({
        newRoleContext,
      })

      const response = await sendPost('/login', {
        email: getEmail(),
        password,
        forceLoginWithRole: 'volunteer',
      })
      expect(response.status).toBe(200)
      expect(mockedUserRolesService.switchActiveRole).toHaveBeenCalledWith(
        user.id,
        'volunteer'
      )
      expect(response.body).toEqual({
        user: buildLegacyUserPublic(user),
      })
    })

    test('does not switch active role when requested role is not available', async () => {
      const user = buildLegacyUser({
        roleContext: new RoleContext(['student'], 'student', 'student'),
      })
      mockedLegacyUser.getLegacyUserObject.mockResolvedValueOnce(user)

      const response = await sendPost('/login', {
        email: user.email,
        password,
        forceLoginWithRole: 'volunteer',
      })
      expect(response.status).toBe(200)
      expect(mockedUserRolesService.switchActiveRole).not.toHaveBeenCalled()
      expect(response.body).toEqual({
        user: buildLegacyUserPublic(user),
      })
    })

    test('links a SSO sign-in and returns the provider', async () => {
      const user = buildLegacyUser()
      mockedLegacyUser.getLegacyUserObject.mockResolvedValueOnce(user)
      const pendingLink = {
        userId: user.id,
        profileId: 'classlink-profile-1',
        issuer: 'https://launchpad.classlink.com',
        provider: 'classlink',
        createdAt: Date.now(),
      }
      mockSso = { pendingLink }

      const response = await sendPost('/login', {
        email: user.email,
        password,
        linkPendingSso: true,
      })

      expect(response.status).toBe(200)
      expect(response.body).toEqual({
        user: buildLegacyUserPublic(user),
        linkedProvider: 'classlink',
      })
    })
  })

  describe('GET /auth/oauth2/redirect', () => {
    function mockAuthenticateResult(
      err: unknown,
      user: unknown,
      info?: unknown
    ) {
      mockedPassport.authenticate.mockImplementationOnce(
        (_strategy: unknown, callback: unknown) => () => {
          if (typeof callback === 'function') callback(err, user, info)
        }
      )
    }

    function sendCallback() {
      return sendGetQuery('/oauth2/redirect', {
        provider: 'clever',
        code: 'provider-code',
        state: 'state',
      })
    }

    test.each(['clever', 'classlink'])(
      'restarts %s login through /auth/sso when state is missing',
      async (provider) => {
        const response = await sendGetQuery('/oauth2/redirect', {
          provider,
          code: 'provider-code',
        })
        expect(response.status).toBe(302)
        expect(response.header.location).toBe(`/auth/sso?provider=${provider}`)
        expect(mockedPassport.authenticate).not.toHaveBeenCalled()
      }
    )

    test('restarts Clever Instant Login identified by referer', async () => {
      const response = await agent
        .get(AUTH_ROUTE + '/oauth2/redirect')
        .set('Referer', 'https://clever.com/')
        .query({ code: 'provider-code' })
      expect(response.status).toBe(302)
      expect(response.header.location).toBe('/auth/sso?provider=clever')
      expect(mockedPassport.authenticate).not.toHaveBeenCalled()
    })

    test('authenticates when state is present', async () => {
      mockAuthenticateResult(null, false)
      await sendCallback()
      expect(mockedPassport.authenticate).toHaveBeenCalledWith(
        'clever',
        expect.any(Function)
      )
    })

    test('sends the user to the failure page when logging them in fails', async () => {
      mockAuthenticateResult(null, { id: getUuid() })
      asyncLogin.mockRejectedValueOnce(new Error('Session store unavailable'))
      const response = await sendCallback()
      expect(response.status).toBe(302)
      expect(new URL(response.header.location).pathname).toBe(
        '/clever-signin-instructions'
      )
    })

    describe('logs the outcome', () => {
      test('of a restart, not as a failure', async () => {
        await sendGetQuery('/oauth2/redirect', {
          provider: 'classlink',
          code: 'provider-code',
        })
        expect(mockedLogger.info.mock.calls).toEqual([
          [
            'SSO callback',
            { ssoProvider: 'classlink', ssoCallbackOutcome: 'restart' },
          ],
        ])
        expect(mockedLogger.warn.mock.calls).toEqual([])
      })

      test('of a login', async () => {
        mockAuthenticateResult(null, { id: getUuid() })
        await sendCallback()
        expect(mockedLogger.info.mock.calls).toEqual([
          [
            'SSO callback',
            { ssoProvider: 'clever', ssoCallbackOutcome: 'success' },
          ],
        ])
        expect(mockedLogger.warn.mock.calls).toEqual([])
      })

      test('of a failure, with the reason passport gives', async () => {
        mockAuthenticateResult(null, false, {
          message: 'Unable to verify authorization request state.',
        })
        await sendCallback()
        expect(mockedLogger.warn.mock.calls).toEqual([
          [
            'SSO callback',
            expect.objectContaining({
              ssoProvider: 'clever',
              ssoCallbackOutcome: 'failed',
              ssoFailureReason: 'Unable to verify authorization request state.',
            }),
          ],
        ])
      })

      test('of a login that fails after the provider accepts it', async () => {
        mockAuthenticateResult(null, { id: getUuid() })
        asyncLogin.mockRejectedValueOnce(new Error('Session store unavailable'))
        await sendCallback()
        expect(mockedLogger.warn.mock.calls).toEqual([
          [
            'SSO callback',
            expect.objectContaining({
              ssoProvider: 'clever',
              ssoCallbackOutcome: 'failed',
              ssoFailureReason: 'Session store unavailable',
            }),
          ],
        ])
        expect(mockedLogger.info.mock.calls).toEqual([])
      })

      test('of an unknown provider as a failure', async () => {
        await sendGetQuery('/oauth2/redirect', {
          code: 'provider-code',
          state: 'state',
        })
        expect(mockedLogger.warn.mock.calls).toEqual([
          [
            'SSO callback',
            expect.objectContaining({
              ssoProvider: '',
              ssoCallbackOutcome: 'failed',
              ssoFailureReason: 'Unknown provider: ',
            }),
          ],
        ])
      })
    })

    describe('email matched an existing account', () => {
      const PENDING_LINK = {
        userId: 'existing-user-id',
        profileId: 'provider-profile-1',
        issuer: 'https://clever.com',
        studentData: { schoolId: 'school-1' },
      }

      test('redirects to login and holds the SSO sign-in in the session', async () => {
        mockSso = { provider: 'clever', redirect: '/dashboard' }
        mockAuthenticateResult(null, false, { pendingLink: PENDING_LINK })

        const response = await sendCallback()

        expect(response.status).toBe(302)
        const location = new URL(response.header.location, 'http://localhost')
        expect(location.pathname).toBe('/login')
        expect(location.searchParams.get('linkProvider')).toBe('clever')
        expect(lastSession?.sso).toEqual({
          pendingLink: {
            ...PENDING_LINK,
            provider: 'clever',
            redirect: '/dashboard',
            createdAt: expect.any(Number),
          },
        })
      })
    })
  })

  describe('POST /auth/register/checkcred', () => {
    test('checks credentials', async () => {
      const email = getEmail()
      mockedAuthService.checkCredential.mockResolvedValueOnce(true)

      const response = await sendPost('/register/checkcred', {
        email,
        password,
      })
      expect(response.status).toBe(200)
      expect(mockedAuthService.checkCredential).toHaveBeenCalledWith({
        email,
        password,
      })
      expect(response.body).toEqual({ checked: true })
    })
  })

  describe('GET /auth/sso/pending-link', () => {
    const userId = getUuid()
    const email = 'linked-student@example.org'
    const createdAt = new Date('2026-11-04T12:00:00Z').getTime()

    beforeEach(() => {
      vi.useFakeTimers({
        toFake: [
          'Date',
          'hrtime',
          'performance',
          'queueMicrotask',
          'clearImmediate',
          'setInterval',
          'clearInterval',
          'setTimeout',
          'clearTimeout',
        ],
      })
      vi.setSystemTime(createdAt + 1000)
      mockSso = {
        pendingLink: {
          userId,
          profileId: 'classlink-student-1',
          issuer: 'https://launchpad.classlink.com',
          provider: 'classlink',
          redirect: '/dashboard',
          createdAt,
        },
      }
      mockedUserQueries.getUserById.mockResolvedValue({
        id: userId,
        email,
        isAdmin: false,
      } as Awaited<ReturnType<typeof UserQueries.getUserById>>)
      mockedUserQueries.getUserForPassport.mockResolvedValue({
        id: userId,
        email,
      })
      mockedUserQueries.getUserVerificationByEmail.mockResolvedValue({
        id: userId,
        email,
        emailVerified: false,
        phoneVerified: false,
        verified: false,
      })
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    test('describes the hold and asks for an emailed code when the account has no password', async () => {
      const response = await sendGet('/sso/pending-link')

      expect(response.status).toBe(200)
      expect(response.body).toEqual({
        provider: 'classlink',
        email,
        proof: 'code',
        redirect: '/dashboard',
        expiresAt: new Date(createdAt + 5 * 60 * 1000).toISOString(),
      })
    })
  })

  describe('POST /auth/sso/pending-link/send-code', () => {
    const userId = getUuid()
    const email = 'linked-student@example.org'

    beforeEach(() => {
      mockSso = {
        pendingLink: {
          userId,
          profileId: 'classlink-student-1',
          issuer: 'https://launchpad.classlink.com',
          provider: 'classlink',
          createdAt: Date.now(),
        },
      }
      // No password and a verified email, so the proof is an emailed code.
      mockedUserQueries.getUserById.mockResolvedValue({
        id: userId,
        email,
        firstName: 'Sam',
        isAdmin: false,
      } as Awaited<ReturnType<typeof UserQueries.getUserById>>)
      mockedUserQueries.getUserForPassport.mockResolvedValue({
        id: userId,
        email,
      })
      mockedUserQueries.getUserVerificationByEmail.mockResolvedValue({
        id: userId,
        email,
        emailVerified: true,
        phoneVerified: false,
        verified: true,
      })
    })

    test("emails a code to the held account's email", async () => {
      const response = await sendPost('/sso/pending-link/send-code')

      expect(response.status).toBe(200)
      expect(
        mockedAccountVerificationClient.sendVerification
      ).toHaveBeenCalledWith(email, VERIFICATION_METHOD.EMAIL, 'Sam', userId)
    })

    test('returns 400 without sending a code when the account has a password', async () => {
      mockedUserQueries.getUserForPassport.mockResolvedValue({
        id: userId,
        email,
        password: 'hashed',
      })

      const response = await sendPost('/sso/pending-link/send-code')

      expect(response.status).toBe(400)
      expect(
        mockedAccountVerificationClient.sendVerification
      ).not.toHaveBeenCalled()
    })
  })

  describe('POST /auth/sso/pending-link/confirm-code', () => {
    const userId = getUuid()
    const email = 'linked-student@example.org'

    beforeEach(() => {
      mockSso = {
        pendingLink: {
          userId,
          profileId: 'classlink-student-1',
          issuer: 'https://launchpad.classlink.com',
          provider: 'classlink',
          createdAt: Date.now(),
        },
      }
      mockedUserQueries.getUserById.mockResolvedValue({
        id: userId,
        email,
        isAdmin: false,
      } as Awaited<ReturnType<typeof UserQueries.getUserById>>)
      mockedUserQueries.getUserForPassport.mockResolvedValue({
        id: userId,
        email,
      })
      mockedUserQueries.getUserVerificationByEmail.mockResolvedValue({
        id: userId,
        email,
        emailVerified: true,
        phoneVerified: false,
        verified: true,
      })
    })

    describe('when the code is correct', () => {
      const studentData = {
        schoolId: 'school-1',
        studentPartnerOrgKey: 'partner-x',
      }

      beforeEach(() => {
        ;(
          mockSso as { pendingLink: Record<string, unknown> }
        ).pendingLink.studentData = studentData
        mockedAccountVerificationClient.confirmVerification.mockResolvedValueOnce(
          true
        )
        mockedLegacyUser.getLegacyUserObject.mockResolvedValueOnce(
          buildLegacyUser({ id: userId })
        )
      })

      test('links, applies the sign-up data, verifies the email and logs the user in', async () => {
        const response = await sendPost('/sso/pending-link/confirm-code', {
          code: '123456',
        })

        expect(response.status).toBe(200)
        expect(response.body.linkedProvider).toBe('classlink')
        expect(mockedUserCreationService.upsertStudent).toHaveBeenCalledWith({
          ...studentData,
          userId,
        })
        expect(asyncLogin).toHaveBeenCalledWith({ id: userId, isAdmin: false })
      })
    })

    test('returns 400 without checking the code when the account has a password', async () => {
      mockedUserQueries.getUserForPassport.mockResolvedValue({
        id: userId,
        email,
        password: 'hashed',
      })

      const response = await sendPost('/sso/pending-link/confirm-code', {
        code: '123456',
      })

      expect(response.status).toBe(400)
      expect(
        mockedAccountVerificationClient.confirmVerification
      ).not.toHaveBeenCalled()
      expect(mockedFedCredService.linkAccount).not.toHaveBeenCalled()
      expect(asyncLogin).not.toHaveBeenCalled()
    })

    test('rejects a wrong code without linking or logging in', async () => {
      mockedAccountVerificationClient.confirmVerification.mockResolvedValueOnce(
        false
      )

      const response = await sendPost('/sso/pending-link/confirm-code', {
        code: '123456',
      })

      expect(response.status).toBe(400)
      expect(response.body.err).toBe(
        "That code didn't work. Please enter the most recent code we emailed you."
      )
      expect(
        mockedAccountVerificationClient.confirmVerification
      ).toHaveBeenCalledWith(email, '123456')
      expect(mockedFedCredService.linkAccount).not.toHaveBeenCalled()
      expect(asyncLogin).not.toHaveBeenCalled()
      expect(mockedUserAction.createAccountAction).not.toHaveBeenCalled()
    })
  })

  describe('POST /auth/register/student', () => {
    test('registers a student and logs them in when password is present', async () => {
      const student = buildNewUser({ userType: 'student' })
      mockedUserCreationService.registerStudent.mockResolvedValueOnce(student)

      const response = await sendPost('/register/student', {
        email: student.email,
        firstName: student.firstName,
        lastName: getLastName(),
        password,
      })
      expect(response.status).toBe(200)
      expect(mockedUserCreationService.registerStudent).toHaveBeenCalledTimes(1)
      expect(asyncLogin).toHaveBeenCalledWith(student)
      expect(response.body).toEqual({ user: student })
    })

    describe('when an SSO sign-up has no provider email', () => {
      const studentId = getUuid()
      const fedCredData = {
        profileId: 'clever-student-1',
        issuer: 'https://clever.com',
        validator: 'session-validator',
      }

      beforeEach(() => {
        mockSso = { fedCredData, redirect: '/join-class/ABC123' }
      })

      test('holds the SSO identity instead of linking when the typed email matches an existing student', async () => {
        mockedStudentService.getStudentByEmail.mockResolvedValueOnce({
          id: studentId,
        } as Awaited<ReturnType<typeof StudentService.getStudentByEmail>>)

        const response = await sendPost('/register/student', {
          email: 'existing@example.org',
          firstName: 'Sam',
          lastName: getLastName(),
          validator: fedCredData.validator,
        })

        expect(response.status).toBe(409)
        expect(response.body).toEqual({
          err: 'You already have an UPchieve account with this email. Sign in to connect it to Clever.',
          linkProvider: 'clever',
        })
        expect(mockedFedCredService.linkAccount).not.toHaveBeenCalled()
        expect(asyncLogin).not.toHaveBeenCalled()
        expect(mockedUserCreationService.registerStudent).not.toHaveBeenCalled()
        expect(lastSession?.sso).toEqual({
          pendingLink: {
            userId: studentId,
            profileId: fedCredData.profileId,
            issuer: fedCredData.issuer,
            provider: 'clever',
            redirect: '/join-class/ABC123',
            createdAt: expect.any(Number),
          },
        })
      })

      test('registers a new student with the SSO identity when the typed email is new', async () => {
        const student = buildNewUser({ userType: 'student' })
        mockedStudentService.getStudentByEmail.mockResolvedValueOnce(undefined)
        mockedUserCreationService.registerStudent.mockResolvedValueOnce(student)

        const response = await sendPost('/register/student', {
          email: student.email,
          firstName: student.firstName,
          lastName: getLastName(),
          validator: fedCredData.validator,
        })

        expect(response.status).toBe(200)
        const [, fedCred] =
          mockedUserCreationService.registerStudent.mock.calls[0]
        expect(fedCred).toEqual({
          profileId: fedCredData.profileId,
          issuer: fedCredData.issuer,
        })
        expect(asyncLogin).toHaveBeenCalledWith(student)
        expect(mockedFedCredService.linkAccount).not.toHaveBeenCalled()
      })
    })

    test('registers a student without login when password is not present', async () => {
      const student = buildNewUser({ userType: 'student' })
      mockedUserCreationService.registerStudent.mockResolvedValueOnce(student)

      const response = await sendPost('/register/student', {
        email: student.email,
        firstName: student.firstName,
        lastName: getLastName(),
      })
      expect(response.status).toBe(200)
      expect(mockedUserCreationService.registerStudent).toHaveBeenCalledTimes(1)
      expect(asyncLogin).not.toHaveBeenCalled()
      expect(response.body).toEqual({ user: student })
    })

    test('does not forward request profileId/issuer to registerStudent', async () => {
      const student = buildNewUser({ userType: 'student' })
      mockedUserCreationService.registerStudent.mockResolvedValueOnce(student)

      const response = await sendPost('/register/student', {
        email: student.email,
        firstName: student.firstName,
        lastName: getLastName(),
        password,
        profileId: 'attacker-supplied-profile-id',
        issuer: 'https://accounts.google.com',
      })
      expect(response.status).toBe(200)
      expect(mockedUserCreationService.registerStudent).toHaveBeenCalledTimes(1)
      const [data, fedCred] =
        mockedUserCreationService.registerStudent.mock.calls[0]
      // @ts-ignore
      expect(data.profileId).toBeUndefined()
      // @ts-ignore
      expect(data.issuer).toBeUndefined()
      expect(fedCred).toBeUndefined()
    })
  })

  describe('POST /auth/register/student/open', () => {
    test('registers legacy open student and logs them in', async () => {
      const student = buildNewUser({ userType: 'student' })
      mockedUserCreationService.registerStudent.mockResolvedValueOnce(student)

      const response = await sendPost('/register/student/open', {
        email: student.email,
        firstName: student.firstName,
        lastName: getLastName(),
        currentGrade: '8th',
        highSchoolId: getUuid(),
        password,
      })
      expect(response.status).toBe(200)
      expect(mockedUserCreationService.registerStudent).toHaveBeenCalledTimes(1)
      expect(asyncLogin).toHaveBeenCalledWith(student)
      expect(response.body).toEqual({ user: student })
    })
  })

  describe('POST /auth/register/student/partner', () => {
    test('registers legacy partner student and logs them in', async () => {
      const student = buildNewUser({ userType: 'student' })
      mockedUserCreationService.registerStudent.mockResolvedValueOnce(student)

      const response = await sendPost('/register/student/partner', {
        email: student.email,
        firstName: student.firstName,
        lastName: getLastName(),
        currentGrade: '8th',
        highSchoolId: getUuid(),
        studentPartnerOrg: 'partner-org',
        partnerSite: 'Site A',
        password,
      })

      expect(response.status).toBe(200)
      expect(mockedUserCreationService.registerStudent).toHaveBeenCalledTimes(1)
      expect(asyncLogin).toHaveBeenCalledWith(student)
      expect(response.body).toEqual({ user: student })
    })
  })

  describe('POST /auth/register/teacher', () => {
    test('registers teacher and logs them in', async () => {
      const teacher = buildNewUser({
        userType: 'teacher',
      })
      mockedUserCreationService.registerTeacher.mockResolvedValueOnce(teacher)

      const response = await sendPost('/register/teacher', {
        email: teacher.email,
        firstName: teacher.firstName,
        lastName: getLastName(),
        password,
      })
      expect(response.status).toBe(200)
      expect(mockedUserCreationService.registerTeacher).toHaveBeenCalledTimes(1)
      expect(asyncLogin).toHaveBeenCalledWith(teacher)
      expect(response.body).toEqual({
        user: teacher,
      })
    })

    test('does not forward request profileId/issuer to registerTeacher', async () => {
      const teacher = buildNewUser({ userType: 'teacher' })
      mockedUserCreationService.registerTeacher.mockResolvedValueOnce(teacher)

      const response = await sendPost('/register/teacher', {
        email: teacher.email,
        firstName: teacher.firstName,
        lastName: getLastName(),
        password,
        profileId: 'attacker-supplied-profile-id',
        issuer: 'https://accounts.google.com',
      })
      expect(response.status).toBe(200)
      expect(mockedUserCreationService.registerTeacher).toHaveBeenCalledTimes(1)
      const [data, fedCred] =
        mockedUserCreationService.registerTeacher.mock.calls[0]
      // @ts-ignore
      expect(data.profileId).toBeUndefined()
      // @ts-ignore
      expect(data.issuer).toBeUndefined()
      expect(fedCred).toBeUndefined()
    })
  })

  describe('POST /auth/register/volunteer/open', () => {
    test('registers volunteer, logs them in, and tracks login', async () => {
      const volunteer = buildCreatedVolunteer()
      mockedAuthService.registerVolunteer.mockResolvedValueOnce(volunteer)

      const response = await sendPost('/register/volunteer/open', {
        email: volunteer.email,
        firstName: volunteer.firstName,
        lastName: volunteer.lastName,
        phone: volunteer.phone,
        password,
        terms: true,
      })
      expect(response.status).toBe(200)
      expect(mockedAuthService.registerVolunteer).toHaveBeenCalledTimes(1)
      expect(asyncLogin).toHaveBeenCalledWith(volunteer)
      expect(mockedUserAction.createAccountAction).toHaveBeenCalledWith({
        userId: volunteer.id,
        action: ACCOUNT_USER_ACTIONS.LOGGED_IN,
        ipAddress: expect.any(String),
      })
      expect(response.body).toEqual({
        user: {
          ...volunteer,
          createdAt: volunteer.createdAt.toISOString(),
        },
      })
    })
  })

  describe('POST /auth/register/volunteer/partner', () => {
    test('registers partner volunteer, logs them in, and tracks login', async () => {
      const volunteerPartnerOrg = 'test-org'
      const volunteer = buildCreatedVolunteer({ volunteerPartnerOrg })
      mockedAuthService.registerPartnerVolunteer.mockResolvedValueOnce(
        volunteer
      )

      const response = await sendPost('/register/volunteer/partner', {
        email: volunteer.email,
        firstName: volunteer.firstName,
        lastName: volunteer.lastName,
        phone: volunteer.phone,
        password,
        volunteerPartnerOrg,
        terms: true,
      })
      expect(response.status).toBe(200)
      expect(mockedAuthService.registerPartnerVolunteer).toHaveBeenCalledTimes(
        1
      )
      expect(asyncLogin).toHaveBeenCalledWith(volunteer)
      expect(mockedUserAction.createAccountAction).toHaveBeenCalledWith({
        userId: volunteer.id,
        action: ACCOUNT_USER_ACTIONS.LOGGED_IN,
        ipAddress: expect.any(String),
      })
      expect(response.body).toEqual({
        user: {
          ...volunteer,
          createdAt: volunteer.createdAt.toISOString(),
        },
      })
    })
  })

  describe('GET /auth/partner/volunteer', () => {
    test('returns volunteer partner', async () => {
      const partner = buildVolunteerPartnerOrg()
      mockedAuthService.lookupPartnerVolunteer.mockResolvedValueOnce(partner)

      const response = await sendGetQuery('/partner/volunteer', {
        partnerId: partner.key,
      })
      expect(response.status).toBe(200)
      expect(mockedAuthService.lookupPartnerVolunteer).toHaveBeenCalledWith(
        partner.key
      )
      expect(response.body).toEqual({ volunteerPartner: partner })
    })

    test('returns 422 when partnerId is missing', async () => {
      const response = await sendGetQuery('/partner/volunteer')
      expect(response.status).toBe(422)
      expect(response.body.err).toBe('Missing volunteerPartnerId query string')
      expect(mockedAuthService.lookupPartnerVolunteer).not.toHaveBeenCalled()
    })
  })

  describe('GET /auth/partner/student', () => {
    test('returns student partner', async () => {
      const partner = buildStudentPartnerOrg()
      mockedAuthService.lookupPartnerStudent.mockResolvedValueOnce(partner)

      const response = await sendGetQuery('/partner/student', {
        partnerId: partner.key,
      })
      expect(response.status).toBe(200)
      expect(mockedAuthService.lookupPartnerStudent).toHaveBeenCalledWith(
        partner.key
      )
      expect(response.body).toEqual({
        studentPartner: { ...partner, isManuallyApproved: false },
      })
    })

    test('returns 422 when partnerId is missing', async () => {
      const response = await sendGetQuery('/partner/student')
      expect(response.status).toBe(422)
      expect(response.body.err).toBe('Missing studentPartnerId query string')
      expect(mockedAuthService.lookupPartnerStudent).not.toHaveBeenCalled()
    })
  })

  describe('GET /auth/partner/student/code', () => {
    test('returns student partner key', async () => {
      const partner = buildStudentPartnerOrg()
      mockedAuthService.lookupPartnerStudentCode.mockResolvedValueOnce(
        partner.key
      )

      const response = await sendGetQuery('/partner/student/code', {
        partnerSignupCode: partner.signupCode,
      })
      expect(response.status).toBe(200)
      expect(mockedAuthService.lookupPartnerStudentCode).toHaveBeenCalledWith(
        partner.signupCode
      )
      expect(response.body).toEqual({ studentPartnerKey: partner.key })
    })

    test('returns 422 when partnerSignupCode is missing', async () => {
      const response = await sendGetQuery('/partner/student/code')
      expect(response.status).toBe(422)
      expect(response.body.err).toBe('Missing partnerSignupCode query string')
      expect(mockedAuthService.lookupPartnerStudentCode).not.toHaveBeenCalled()
    })
  })

  describe('GET /auth/partner/student-partners', () => {
    test('returns student partners', async () => {
      const partnerOrgs = [buildStudentPartnerOrg(), buildStudentPartnerOrg()]
      mockedAuthService.lookupStudentPartners.mockResolvedValueOnce(partnerOrgs)

      const response = await sendGet('/partner/student-partners')
      expect(response.status).toBe(200)
      expect(mockedAuthService.lookupStudentPartners).toHaveBeenCalledTimes(1)
      expect(response.body).toEqual({
        partnerOrgs: partnerOrgs.map((org) => ({
          ...org,
          displayName: org.name,
        })),
      })
    })
  })

  describe('GET /auth/partner/volunteer-partners', () => {
    test('returns volunteer partners', async () => {
      const partnerOrgs = [
        buildVolunteerPartnerOrg(),
        buildVolunteerPartnerOrg(),
      ]
      mockedAuthService.lookupVolunteerPartners.mockResolvedValueOnce(
        partnerOrgs
      )

      const response = await sendGet('/partner/volunteer-partners')
      expect(response.status).toBe(200)
      expect(mockedAuthService.lookupVolunteerPartners).toHaveBeenCalledTimes(1)
      expect(response.body).toEqual({
        partnerOrgs: partnerOrgs.map((org) => ({
          ...org,
          displayName: org.name,
        })),
      })
    })
  })

  describe('GET /auth/partner/sponsor-orgs', () => {
    test('returns sponsor orgs', async () => {
      const sponsorOrgs = [
        {
          key: 'sponsor-1',
          name: 'Sponsor 1',
          schoolIds: ['school-1'],
          studentPartnerOrgKeys: ['partner-1'],
          studentPartnerOrgIds: ['partner-id-1'],
        },
      ]
      mockedAuthService.lookupSponsorOrgs.mockResolvedValueOnce(sponsorOrgs)

      const response = await sendGet('/partner/sponsor-orgs')
      expect(response.status).toBe(200)
      expect(mockedAuthService.lookupSponsorOrgs).toHaveBeenCalledTimes(1)
      expect(response.body).toEqual({ sponsorOrgs })
    })
  })

  describe('POST /auth/reset/send', () => {
    test('sends reset and logs out current session', async () => {
      const email = getEmail()
      mockedAuthService.sendReset.mockResolvedValueOnce()

      const response = await sendPost('/reset/send', {
        email,
      })
      expect(response.status).toBe(200)
      expect(mockedAuthService.sendReset).toHaveBeenCalledWith(email)
      expect(asyncLogout).toHaveBeenCalledTimes(1)
      expect(response.body).toEqual({
        msg: 'If an account with this email address exists then we will send a password reset email',
      })
    })

    test('returns 422 when email is missing', async () => {
      const response = await sendPost('/reset/send', {})
      expect(response.status).toBe(422)
      expect(mockedAuthService.sendReset).not.toHaveBeenCalled()
    })
  })

  describe('POST /auth/reset/confirm', () => {
    test('confirms reset, deletes sessions, logs user in, and redirects', async () => {
      const user = buildUser()
      const email = user.email
      const userId = user.id
      mockedAuthService.confirmReset.mockResolvedValueOnce()
      mockedUserQueries.getUserIdByEmail.mockResolvedValueOnce({
        id: userId,
        email,
      })
      mockedAuthService.deleteAllUserSessions.mockResolvedValueOnce()
      const password = 'newPassword123!'
      const payload = {
        email,
        password,
        newpassword: password,
        token: getUuid(),
      }

      const response = await sendPost('/reset/confirm', payload)
      expect(mockedAuthService.confirmReset).toHaveBeenCalledWith(payload)
      expect(mockedUserQueries.getUserIdByEmail).toHaveBeenCalledWith(email)
      expect(mockedAuthService.deleteAllUserSessions).toHaveBeenCalledWith(
        userId
      )
      expect(asyncLogin).toHaveBeenCalledWith({
        id: userId,
        isAdmin: false,
      })
      expect(response.status).toBe(302)
      expect(response.header.location).toBe('/')
    })
  })
})

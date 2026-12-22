import { Express, Router, Request, Response } from 'express'
import passport from 'passport'
import * as AuthService from '../../services/AuthService'
import * as StudentService from '../../services/StudentService'
import * as UserCreationService from '../../services/UserCreationService'
import { switchActiveRole } from '../../services/UserRolesService'
import {
  asResetConfirmData,
  authPassport,
  countSessionCookies,
  getSsoProviderFromRequest,
  getSsoRequestDiagnostics,
  hasPendingOAuthState,
  isSupportedSsoProvider,
  registerStudentValidator,
  registerTeacherValidator,
  SsoRequestDiagnostics,
  PendingSsoLink,
  SsoProvider,
  PENDING_SSO_LINK_TTL_MS,
  getValidPendingLink,
  holdPendingSsoLink,
  getSsoProviderFromIssuer,
  getSsoProviderName,
  getSsoStudentData,
} from '../../utils/auth-utils'
import { InputError, LookupError } from '../../models/Errors'
import { resError } from '../res-error'
import { getUserIdByEmail } from '../../models/User/queries'
import { asString } from '../../utils/type-utils'
import { getUuid, Ulid } from '../../models/pgUtils'
import logger from '../../logger'
import { getLegacyUserObject } from '../../models/User/legacy-user'
import { extractUser } from '../extract-user'
import config from '../../config'
import {
  ACCOUNT_USER_ACTIONS,
  GRADES,
  VERIFICATION_METHOD,
} from '../../constants'
import { createAccountAction } from '../../models/UserAction'
import { AuthRedirect } from './auth-redirect'
import { v4 as uuidv4 } from 'uuid'
import type { UserRole } from '../../types/users'
import { toLegacyUserPublic } from '../../contracts/users.mappers'
import type {
  AuthStatusResponse,
  CheckCredentialResponse,
  SsoLinkRequiredResponse,
  LoginResponse,
  LogoutResponse,
  NewUserResponse,
  NewVolunteerResponse,
  ResetPasswordResponse,
  SponsorOrgsResponse,
  StudentPartnerOrgKeyResponse,
  StudentPartnerOrgManuallyApprovedResponse,
  StudentPartnerOrgsResponse,
  VolunteerPartnerOrgResponse,
  VolunteerPartnerOrgsResponse,
  PendingSsoLinkResponse,
} from '@upchieve/api-contracts/auth'
import {
  toNewUserPublic,
  toNewVolunteerPublic,
} from '../../contracts/auth.mappers'
import {
  toSponsorOrgPublic,
  toStudentPartnerOrgPublic,
  toVolunteerPartnerOrgPublic,
} from '../../contracts/partner-orgs.mappers'
import * as SsoLinkService from '../../services/SsoLinkService'
import * as VerificationService from '../../services/VerificationService'
import {
  resConfirmVerificationError,
  resSendVerificationError,
} from '../api/verify'

async function trackLoggedIn(userId: Ulid, ipAddress?: string) {
  await createAccountAction({
    userId,
    action: ACCOUNT_USER_ACTIONS.LOGGED_IN,
    ipAddress,
  })
}

type SsoCallbackOutcome =
  | 'success'
  | 'restart'
  | 'needsEmail'
  | 'needsLink'
  | 'failed'

function logSsoCallback(
  ssoProvider: string,
  ssoCallbackOutcome: SsoCallbackOutcome,
  ssoFailureReason?: string,
  diagnostics?: SsoRequestDiagnostics
) {
  const fields = {
    ssoProvider,
    ssoCallbackOutcome,
    ssoFailureReason,
    ...diagnostics,
  }
  if (ssoCallbackOutcome === 'failed') logger.warn('SSO callback', fields)
  else logger.info('SSO callback', fields)
}

/**
 * Why an SSO callback failed, from the first of:
 * - `err`: passport errored (e.g. the token exchange failed), or logging the user in threw.
 * - `data.errorMessage`: our own verify callback refused the login.
 * - `data.message`: passport refused the callback itself (e.g. the `state` check failed).
 */
function getSsoFailureReason(
  err: unknown,
  data?: { errorMessage?: string; message?: string }
) {
  if (err instanceof Error) return err.message
  return data?.errorMessage ?? data?.message
}

export function routes(app: Express) {
  const router = Router()

  router.route('/status').get(function (
    req,
    res: Response<AuthStatusResponse>
  ) {
    if (!req.user) {
      return res.json({ authenticated: false })
    }
    if (req.user.isAdmin) {
      return res.json({
        authenticated: true,
        isAdmin: true,
        totpVerified: authPassport.isTotpSessionValid(
          req.session.totpVerifiedAt
        ),
      })
    }
    return res.json({ authenticated: true })
  })

  router.route('/logout').get(async function (
    req,
    res: Response<LogoutResponse>
  ) {
    await req.asyncLogout()

    res.json({
      msg: 'You have been logged out!',
    })

    const userId = req.user?.id
    if (userId) {
      await createAccountAction({
        userId,
        action: ACCOUNT_USER_ACTIONS.LOGGED_OUT,
        ipAddress: req.ip,
      })
    }
  })

  type LoginLocals = { pendingLink?: PendingSsoLink }

  router.route('/login').post(
    // Read any SSO hold before passport regenerates the session on login.
    function (req: Request, res: Response<unknown, LoginLocals>, next) {
      if (req.body?.linkPendingSso === true) {
        res.locals.pendingLink = getValidPendingLink(req.session)
      }
      next()
    },

    passport.authenticate('local'),
    // If successfully authed, return user object (otherwise 401 is returned from middleware).
    async function (req: Request, res: Response<LoginResponse, LoginLocals>) {
      const user = await getLegacyUserObject(extractUser(req).id)

      const linkedProvider = await SsoLinkService.linkPendingSsoForUser(
        res.locals.pendingLink,
        user.id
      )

      if (
        req.body?.forceLoginWithRole &&
        user.roleContext.hasRole(req.body.forceLoginWithRole)
      ) {
        const { newRoleContext } = await switchActiveRole(
          user.id,
          req.body.forceLoginWithRole
        )
        user.roleContext = newRoleContext
        user.userType = newRoleContext.activeRole
      }

      await trackLoggedIn(user.id, req.ip || '')
      res.json({ user: toLegacyUserPublic(user), linkedProvider })
    }
  )

  router.route('/sso').get((req, res: Response<void>) => {
    const provider = req.query.provider as string
    const isLogin = req.query.isLogin ? req.query.isLogin === 'true' : true
    const errorRedirect = req.query.errorRedirect as string
    const accountType = req.query.accountType ?? 'student'
    if (!provider || !isSupportedSsoProvider(provider)) {
      res.redirect(
        AuthRedirect.failureRedirect(isLogin, provider ?? '', errorRedirect)
      )
      return
    }

    const session = req.session
    const previousStartedAt = session.sso?.startedAt
    const startedAt = Date.now()
    logger.info('SSO start', {
      ssoProvider: provider,
      ssoSessionCookieCount: countSessionCookies(req),
      ssoFlowAlreadyPending: hasPendingOAuthState(session),
      ssoMsSincePreviousStart: previousStartedAt
        ? startedAt - previousStartedAt
        : undefined,
    })

    session.sso = {
      userData: !isLogin
        ? {
            ...req.query,
            ip: req.ip,
          }
        : undefined,
      provider,
      isLogin,
      accountType: accountType as Extract<
        UserRole,
        'student' | 'volunteer' | 'teacher'
      >,
      redirect: req.query.redirect as string,
      errorRedirect,
      startedAt,
    }

    const strategy = provider
    passport.authenticate(strategy)(req, res)
  })
  // Redirect URI for SSO providers.
  router.route('/oauth2/redirect').get((req, res: Response<void>) => {
    // Read before passport.authenticate: a failed req.asyncLogin can regenerate the session.
    const diagnostics = getSsoRequestDiagnostics(req)
    const {
      provider = getSsoProviderFromRequest(req),
      isLogin = true,
      redirect = '',
      errorRedirect = '',
      userData = {},
    } = req.session.sso ?? {}
    if (!provider || !isSupportedSsoProvider(provider)) {
      const reason = `Unknown provider: ${provider}`
      logSsoCallback(provider, 'failed', reason, diagnostics)
      res.redirect(
        AuthRedirect.failureRedirect(
          isLogin,
          provider,
          errorRedirect,
          userData,
          reason
        )
      )
      return
    }

    // Logins that come directly from the SSO provider instead of our
    // platform (e.g. Clever Instant Login) arrive without a
    // `state` parameter, so they can't be verified.
    // Restart the login through our own flow, so the `state` can
    // be added to the session.
    if (
      (provider === 'clever' || provider === 'classlink') &&
      req.query.code &&
      !req.query.state
    ) {
      logSsoCallback(provider, 'restart')
      res.redirect(`/auth/sso?${new URLSearchParams({ provider })}`)
      return
    }

    const strategy = provider
    passport.authenticate(
      strategy,
      async function (
        err: unknown,
        user?: Express.User,
        data?: {
          profileId?: string
          issuer?: string
          firstName?: string
          lastName?: string
          gradeLevel?: GRADES
          errorMessage?: string
          pendingLink?: Pick<
            PendingSsoLink,
            | 'userId'
            | 'profileId'
            | 'issuer'
            | 'studentData'
            | 'teacherRosterKey'
          >
        }
      ) {
        //The email matched an existing account
        //Hold the SSO sign-in and have user prove the account is theirs
        if (data?.pendingLink) {
          holdPendingSsoLink(req.session, {
            ...data.pendingLink,
            provider,
            redirect,
          })
          logSsoCallback(provider, 'needsLink')
          return res.redirect(AuthRedirect.linkAccountRedirect(provider))
        }

        if (data?.profileId && data?.issuer) {
          const validator = getUuid()
          req.session.sso = {
            fedCredData: {
              profileId: data.profileId,
              issuer: data.issuer,
              validator,
            },
            userData: {
              ...userData,
              firstName: data.firstName,
              lastName: data.lastName,
              // only set grade level from SSO provider if it's provided, otherwise
              // this could potentially overwrite the grade level provided in the sign up form
              // which we'd want when the SSO provider doesn't give us one.
              ...(data.gradeLevel && { gradeLevel: data.gradeLevel }),
            },
            redirect,
          }
          logSsoCallback(provider, 'needsEmail')
          return res.redirect(AuthRedirect.emailRedirect(validator))
        }

        let loginError: unknown
        if (user) {
          // Passport ignores this callback's promise, so a rejection here would hang the request.
          try {
            await req.asyncLogin(user)
            logSsoCallback(provider, 'success')
            return res.redirect(AuthRedirect.successRedirect(redirect))
          } catch (e) {
            loginError = e
          }
        }

        logSsoCallback(
          provider,
          'failed',
          getSsoFailureReason(loginError ?? err, data),
          diagnostics
        )
        return res.redirect(
          AuthRedirect.failureRedirect(
            isLogin,
            provider,
            errorRedirect,
            userData,
            data?.errorMessage
          )
        )
      }
    )(req, res)
  })

  router.route('/sso/pending-link').get(async function (
    req,
    res: Response<PendingSsoLinkResponse>
  ) {
    try {
      const pending = await SsoLinkService.getPendingLinkWithUser(req.session)
      if (!pending) return res.sendStatus(404)
      const { link, user } = pending

      const proof = await SsoLinkService.getPendingLinkProof(user)

      res.json({
        provider: link.provider,
        email: user.email,
        proof,
        redirect: link.redirect,
        expiresAt: new Date(
          link.createdAt + PENDING_SSO_LINK_TTL_MS
        ).toISOString(),
      })
    } catch (err) {
      resError(res, err)
    }
  })

  router.route('/sso/pending-link/send-code').post(async function (
    req,
    res: Response<void>
  ) {
    try {
      const pending = await SsoLinkService.getPendingLinkWithUser(req.session)
      if (!pending) {
        return res.sendStatus(404)
      }
      const { user } = pending

      if ((await SsoLinkService.getPendingLinkProof(user)) !== 'code') {
        return res.sendStatus(400)
      }

      await VerificationService.sendVerificationCode(
        user.email,
        VERIFICATION_METHOD.EMAIL,
        user.firstName,
        user.id
      )
      res.sendStatus(200)
    } catch (err) {
      resSendVerificationError(res, err)
    }
  })

  router.route('/sso/pending-link/confirm-code').post(async function (
    req,
    res: Response<LoginResponse>
  ) {
    try {
      const pending = await SsoLinkService.getPendingLinkWithUser(req.session)
      if (!pending) return res.sendStatus(404)
      const { link, user } = pending

      if ((await SsoLinkService.getPendingLinkProof(user)) !== 'code')
        return res.sendStatus(400)

      let isValid = false
      try {
        isValid = await VerificationService.checkVerificationCode(
          user.email,
          asString(req.body?.code ?? '')
        )
      } catch (err) {
        if (err instanceof InputError) return resError(res, err)
        return resConfirmVerificationError(res, err)
      }

      if (!isValid)
        return resError(
          res,
          new InputError(
            "That code didn't work. Please enter the most recent code we emailed you."
          ),
          400
        )

      await SsoLinkService.markEmailVerified(user)
      const linkedProvider = await SsoLinkService.linkPendingSsoForUser(
        link,
        user.id
      )
      await req.asyncLogin({ id: user.id, isAdmin: false })
      await trackLoggedIn(user.id, req.ip || '')

      const legacyUser = await getLegacyUserObject(user.id)
      res.json({ user: toLegacyUserPublic(legacyUser), linkedProvider })
    } catch (err) {
      resError(res, err)
    }
  })

  router.route('/register/checkcred').post(async function (
    req,
    res: Response<CheckCredentialResponse>
  ) {
    try {
      const checked = await AuthService.checkCredential(req.body as unknown)
      return res.json({ checked })
    } catch (err) {
      resError(res, err)
    }
  })

  router
    .route('/register/student')
    .post(
      authPassport.checkRecaptcha,
      async function (
        req,
        res: Response<NewUserResponse | SsoLinkRequiredResponse>
      ) {
        try {
          const sso = req.session.sso
          const fedCredData =
            sso?.fedCredData && req.body.validator === sso.fedCredData.validator
              ? {
                  profileId: sso.fedCredData.profileId,
                  issuer: sso.fedCredData.issuer,
                }
              : undefined

          if (fedCredData) {
            const existingStudent = await StudentService.getStudentByEmail(
              asString(req.body.email ?? '').toLowerCase()
            )
            const provider = getSsoProviderFromIssuer(fedCredData.issuer)
            if (existingStudent && provider) {
              holdPendingSsoLink(req.session, {
                userId: existingStudent.id,
                profileId: fedCredData.profileId,
                issuer: fedCredData.issuer,
                provider,
                redirect: sso?.redirect,
                studentData: getSsoStudentData(sso?.userData),
              })
              logSsoCallback(provider, 'needsLink')
              return res.status(409).json({
                err: `You already have an UPchieve account with this email. Sign in to connect it to ${getSsoProviderName(provider)}.`,
                linkProvider: provider,
              })
            }
            if (existingStudent) {
              throw new InputError('An account with this email already exists.')
            }
          } else {
            delete req.session.sso
          }

          const phCookie = config.posthogToken
            ? req.cookies[`ph_${config.posthogToken}_posthog`]
            : null

          const distinctId = phCookie
            ? JSON.parse(phCookie).distinct_id
            : uuidv4()

          const data = registerStudentValidator({
            ...req.body,
            ...(req.session.sso?.userData ?? {}),
            ip: req.ip,
            phId: distinctId,
          })
          const student = await UserCreationService.registerStudent(
            data,
            fedCredData
          )
          if (data.password || fedCredData) {
            await req.asyncLogin(student)
          }
          delete req.session.sso
          return res.json({ user: toNewUserPublic(student) })
        } catch (e) {
          resError(res, e)
        }
      }
    )

  // == Remove once midtown clean-up.
  router.route('/register/student/open').post(async function (
    req,
    res: Response<NewUserResponse>
  ) {
    try {
      const phCookie = config.posthogToken
        ? req.cookies[`ph_${config.posthogToken}_posthog`]
        : null

      const distinctId = phCookie ? JSON.parse(phCookie).distinct_id : uuidv4()

      const data = registerStudentValidator({
        ...req.body,
        gradeLevel: req.body.currentGrade,
        schoolId: req.body.highSchoolId,
        ip: req.ip,
        phId: distinctId,
      })
      const student = await UserCreationService.registerStudent(data)
      await req.asyncLogin(student)
      return res.json({ user: toNewUserPublic(student) })
    } catch (e) {
      resError(res, e)
    }
  })

  // == Remove once midtown clean-up.
  router.route('/register/student/partner').post(async function (
    req,
    res: Response<NewUserResponse>
  ) {
    try {
      const phCookie = config.posthogToken
        ? req.cookies[`ph_${config.posthogToken}_posthog`]
        : null

      const distinctId = phCookie ? JSON.parse(phCookie).distinct_id : uuidv4()

      const data = registerStudentValidator({
        ...req.body,
        gradeLevel: req.body.currentGrade,
        schoolId: req.body.highSchoolId,
        studentPartnerOrgKey: req.body.studentPartnerOrg,
        studentPartnerOrgSiteName: req.body.partnerSite,
        ip: req.ip,
        phId: distinctId,
      })
      const student = await UserCreationService.registerStudent(data)
      await req.asyncLogin(student)
      return res.json({ user: toNewUserPublic(student) })
    } catch (e) {
      resError(res, e)
    }
  })

  router
    .route('/register/teacher')
    .post(
      authPassport.checkRecaptcha,
      async function (req, res: Response<NewUserResponse>) {
        try {
          const data = registerTeacherValidator({
            ...req.body,
            ip: req.ip,
          })
          const teacher = await UserCreationService.registerTeacher(data)
          await req.asyncLogin(teacher)
          return res.json({ user: toNewUserPublic(teacher) })
        } catch (e) {
          resError(res, e)
        }
      }
    )

  // TODO: Replace with /register/volunteer.
  router
    .route('/register/volunteer/open')
    .post(
      authPassport.checkRecaptcha,
      async function (req, res: Response<NewVolunteerResponse>) {
        try {
          // TODO replace this with UserCreationService.regsterVolunteer.
          const volunteer = await AuthService.registerVolunteer({
            ...req.body,
            ip: req.ip,
          } as unknown)
          await req.asyncLogin(volunteer)
          await trackLoggedIn(volunteer.id, req.ip)
          res.json({ user: toNewVolunteerPublic(volunteer) })
        } catch (err) {
          resError(res, err)
        }
      }
    )

  // TODO: Replace this with /register/volunteer.
  router
    .route('/register/volunteer/partner')
    .post(
      authPassport.checkRecaptcha,
      async function (req, res: Response<NewVolunteerResponse>) {
        try {
          const volunteer = await AuthService.registerPartnerVolunteer({
            ...req.body,
            ip: req.ip,
          } as unknown)
          await req.asyncLogin(volunteer)
          await trackLoggedIn(volunteer.id, req.ip)
          res.json({ user: toNewVolunteerPublic(volunteer) })
        } catch (err) {
          resError(res, err)
        }
      }
    )

  router.route('/partner/volunteer').get(async function (
    req,
    res: Response<VolunteerPartnerOrgResponse>
  ) {
    try {
      if (!('partnerId' in req.query))
        throw new InputError('Missing volunteerPartnerId query string')
      const partner = await AuthService.lookupPartnerVolunteer(
        req.query.partnerId as unknown
      )
      res.json({ volunteerPartner: toVolunteerPartnerOrgPublic(partner) })
    } catch (err) {
      resError(res, err)
    }
  })

  router.route('/partner/student').get(async function (
    req,
    res: Response<StudentPartnerOrgManuallyApprovedResponse>
  ) {
    try {
      if (!('partnerId' in req.query))
        throw new InputError('Missing studentPartnerId query string')
      const partner = await AuthService.lookupPartnerStudent(
        req.query.partnerId as unknown
      )
      res.json({
        studentPartner: {
          ...toStudentPartnerOrgPublic(partner),
          isManuallyApproved:
            partner.key === config.customManualStudentPartnerOrg,
        },
      })
    } catch (err) {
      resError(res, err)
    }
  })

  router.route('/partner/student/code').get(async function (
    req,
    res: Response<StudentPartnerOrgKeyResponse>
  ) {
    try {
      if (!('partnerSignupCode' in req.query))
        throw new InputError('Missing partnerSignupCode query string')
      const studentPartnerKey = await AuthService.lookupPartnerStudentCode(
        req.query.partnerSignupCode as unknown
      )
      res.json({ studentPartnerKey })
    } catch (err) {
      resError(res, err)
    }
  })

  router
    .route('/partner/student-partners')
    .all(authPassport.isAdmin)
    .get(async function (req, res: Response<StudentPartnerOrgsResponse>) {
      try {
        const partnerOrgs = await AuthService.lookupStudentPartners()
        res.json({
          partnerOrgs: partnerOrgs.map((org) => ({
            ...toStudentPartnerOrgPublic(org),
            displayName: org.name,
          })),
        })
      } catch (err) {
        resError(res, err)
      }
    })

  router
    .route('/partner/volunteer-partners')
    .all(authPassport.isAdmin)
    .get(async function (req, res: Response<VolunteerPartnerOrgsResponse>) {
      try {
        const partnerOrgs = await AuthService.lookupVolunteerPartners()
        res.json({
          partnerOrgs: partnerOrgs.map((org) => ({
            ...toVolunteerPartnerOrgPublic(org),
            displayName: org.name,
          })),
        })
      } catch (err) {
        resError(res, err)
      }
    })

  router
    .route('/partner/sponsor-orgs')
    .all(authPassport.isAdmin)
    .get(async function (req, res: Response<SponsorOrgsResponse>) {
      try {
        const sponsorOrgs = await AuthService.lookupSponsorOrgs()
        res.json({ sponsorOrgs: sponsorOrgs.map(toSponsorOrgPublic) })
      } catch (err) {
        resError(res, err)
      }
    })

  router
    .route('/reset/send')
    .post(
      authPassport.checkRecaptcha,
      async function (req, res: Response<ResetPasswordResponse>) {
        try {
          const reqEmail = asString(req.body.email)
          const email = reqEmail.toLowerCase()
          try {
            await AuthService.sendReset(email as unknown)
          } catch (err) {
            // do not respond with info about no email match
            if (!(err instanceof LookupError)) return resError(res, err) // will handle sending response with status/error
            logger.info('No user found for password reset', { err }) // log expected lookup errors
          }

          if (req.user) {
            await req.asyncLogout()
          }
          res.status(200).json({
            msg: 'If an account with this email address exists then we will send a password reset email',
          })
        } catch (err) {
          resError(res, err)
        }
      }
    )

  router.post(
    '/reset/confirm',
    authPassport.checkRecaptcha,
    async function (req: Request, res: Response<void>) {
      try {
        const data = asResetConfirmData(req.body)
        await AuthService.confirmReset(data)
        const userId = (await getUserIdByEmail(req.body.email))?.id
        if (userId) {
          await AuthService.deleteAllUserSessions(userId)
          await req.asyncLogin({ id: userId, isAdmin: false })
        }
        res.redirect('/')
      } catch (err) {
        resError(res, err)
      }
    }
  )

  app.use('/auth', router)
}

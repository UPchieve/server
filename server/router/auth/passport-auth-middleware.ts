import { Request } from 'express'
import passport from 'passport'
import { Strategy as LocalStrategy } from 'passport-local'
import { Strategy as GoogleStrategy } from 'passport-google-oidc'
import ClassLinkStrategy, {
  ClassLinkPassportProfile,
} from './classlink-strategy'
import CleverStrategy, { TCleverPassportProfile } from './clever-strategy'
import * as UserRepo from '../../models/User/queries'
import * as CleverAPIService from '../../services/CleverAPIService'
import * as CleverRosterService from '../../services/CleverRosterService'
import * as FedCredService from '../../services/FederatedCredentialService'
import * as PendingRosterService from '../../services/PendingRosterService'
import * as RosterSisIdRepo from '../../models/RosterSisId'
import * as PendingRosterRepo from '../../models/PendingRoster'
import * as UserCreationService from '../../services/UserCreationService'
import {
  RegisterStudentPayload,
  getSsoStudentData,
  RegisterTeacherPayload,
  RegisterVolunteerPayload,
  SsoProviderNames,
  verifyPassword,
  holdTeacherRoster,
} from '../../utils/auth-utils'
import { isDevEnvironment } from '../../utils/environments'
import { maskEmail } from '../../utils/mask-contact'
import config from '../../config'
import logger from '../../logger'
import { Uuid } from '../../models/pgUtils'
import { GRADES, USER_ROLES_TYPE } from '../../constants'
import { getRoleContext } from '../../services/UserRolesService'

async function passportLoginUser(
  profile: passport.Profile,
  issuer: string,
  done: Function
) {
  try {
    const existingFedCred = await FedCredService.getFedCredForUser(
      profile.id,
      issuer
    )
    if (existingFedCred) {
      return done(null, { id: existingFedCred.userId })
    }

    const email = profile.emails?.[0]?.value
    const existingUser = await getUserVerificationByEmails(email)
    if (existingUser && existingUser.emailVerified) {
      await FedCredService.linkAccount(profile.id, issuer, existingUser.id)
      return done(null, { id: existingUser.id })
    }

    return done(null, false)
  } catch (error) {
    return done(error)
  }
}

// Exported for testing.
export async function passportRegisterUser(
  profile: passport.Profile,
  issuer: string,
  providerName: string,
  accountType = 'student',
  userData: Partial<
    RegisterStudentPayload | RegisterTeacherPayload | RegisterVolunteerPayload
  > = {},
  done: Function
) {
  try {
    const existingFedCred = await FedCredService.getFedCredForUser(
      profile.id,
      issuer
    )
    if (existingFedCred) {
      return done(null, { id: existingFedCred.userId })
    }

    const firstName = profile.name?.givenName
    const lastName = profile.name?.familyName
    const email = profile.emails?.[0]?.value
    if (!firstName || !lastName || !email) {
      return done(null, false, {
        errorMessage:
          'Missing necessary data to create account (first name, last name, or email)',
      })
    }

    // Match only on the provider's email. data.email comes from the browser.
    const existingUser = await getUserVerificationByEmails(email)
    if (existingUser) {
      // We will link this SSO account if the email matches an existing user
      // who has the same email and that email was verified.
      if (existingUser.verified && existingUser.emailVerified) {
        await FedCredService.linkAccount(profile.id, issuer, existingUser.id)
        return done(null, { id: existingUser.id })
      }
      return done(null, false, {
        errorMessage: `Account with ${providerName} email already exists.`,
      })
    }

    // Spread the query first so the provider's identity wins over anything the browser sent.
    const data = {
      ...userData,
      email,
      firstName,
      lastName,
    }
    const fedCred = { profileId: profile.id, issuer }
    if (accountType === 'teacher') {
      const teacher = await UserCreationService.registerTeacher(data, fedCred)
      return done(null, teacher)
    } else if (accountType === 'volunteer') {
      const volunteer = await UserCreationService.registerVolunteer(
        data,
        fedCred
      )
      return done(null, volunteer)
    } else {
      const student = await UserCreationService.registerStudent(data, fedCred)
      return done(null, student)
    }
  } catch (err) {
    logger.error('Error while registering user with SSO', { err })
    return done(err, false)
  }
}

type SSOProfile = passport.Profile & {
  issuer: string
  userType: USER_ROLES_TYPE
  schoolId?: Uuid
  // TODO: When including ClassLink rostering, normalize to a similar type
  teacher?: {
    classes: CleverAPIService.TCleverSectionData[]
    students: CleverAPIService.TCleverStudentData[]
  }
  gradeLevel?: GRADES
  // ClassLink only: the student's SIS id, the second half of profile.id.
  sourcedId?: string
}

type SSOHandlerOptions = {
  providerName: SsoProviderNames.CLEVER | SsoProviderNames.CLASSLINK
  isStudent: (userType: USER_ROLES_TYPE) => boolean
  isTeacher: (userType: USER_ROLES_TYPE) => boolean
  // TODO: When including ClassLink rostering, normalize to a similar type
  rosterTeacherFn?: (
    userId: Uuid,
    classes: CleverAPIService.TCleverSectionData[],
    students: CleverAPIService.TCleverStudentData[]
  ) => Promise<void>
}

/**
 * Whether this ClassLink sign-in is the student the Clever district sync
 * rostered into this account: its SourcedId matches the sis_id saved for them.
 */
async function isRosteredClassLinkStudent(
  profile: SSOProfile,
  userId: Uuid,
  options: SSOHandlerOptions
) {
  if (
    profile.issuer !== FedCredService.Issuer.CLASSLINK ||
    !options.isStudent(profile.userType) ||
    !profile.sourcedId
  )
    return false
  const sisId = await RosterSisIdRepo.getRosterSisIdForUser(userId)
  return !!sisId && sisId === profile.sourcedId
}

/** Roster the teacher's classes, logging any failure so it never refuses the sign-in. */
async function rosterTeacher(
  userId: Uuid,
  profile: SSOProfile,
  options: SSOHandlerOptions
) {
  if (!profile.teacher || !options.rosterTeacherFn) return
  try {
    await options.rosterTeacherFn(
      userId,
      profile.teacher.classes,
      profile.teacher.students
    )
  } catch (err) {
    logger.error(
      `Failed to roster teacher classes from ${options.providerName}.`,
      { err, userId }
    )
  }
}

// Exported for testing.
export async function handleSSOStrategy(
  req: Request,
  profile: SSOProfile,
  done: Function,
  options: SSOHandlerOptions
) {
  try {
    const { userData } = req.session.sso ?? {}
    // Check if the user already has used SSO provider.
    const existingFedCred = await FedCredService.getFedCredForUser(
      profile.id,
      profile.issuer
    )

    const signInLinkedUser = async (userId: Uuid) => {
      if (userData && options.isStudent(profile.userType)) {
        const data = {
          schoolId: (userData as RegisterStudentPayload).schoolId,
          studentPartnerOrgKey: (userData as RegisterStudentPayload)
            .studentPartnerOrgKey,
          studentPartnerOrgSiteName: (userData as RegisterStudentPayload)
            .studentPartnerOrgSiteName,
          userId,
          gradeLevel:
            profile.gradeLevel ??
            (userData as RegisterStudentPayload).gradeLevel,
        }
        // Always upsert the student if there is data.
        await UserCreationService.upsertStudent(data)
      } else if (options.isTeacher(profile.userType)) {
        // Always update the teacher's classes whenever they sign in.
        await rosterTeacher(userId, profile, options)
      }
      return done(null, { id: userId })
    }

    if (existingFedCred) {
      if (
        options.isStudent(profile.userType) &&
        profile.issuer === FedCredService.Issuer.CLEVER
      ) {
        try {
          if (
            await PendingRosterRepo.hasPendingRosterForCleverStudent(profile.id)
          ) {
            await PendingRosterService.claimPendingCleverRoster(
              profile.id,
              existingFedCred.userId
            )
          }
        } catch (err) {
          logger.error('Failed to claim pending Clever roster for student.', {
            err,
            userId: existingFedCred.userId,
          })
        }
      }
      return signInLinkedUser(existingFedCred.userId)
    }

    const firstName = profile.name?.givenName
    const lastName = profile.name?.familyName
    const email = profile.emails?.[0]?.value
    if (!firstName || !lastName) {
      return done(null, false, {
        errorMessage: 'Missing required field in passport.Profile',
      })
    }

    if (!email) {
      // Redirect to get the email from the user so we can link
      // their account if an account already exists, or create an
      // account.
      return done(null, false, {
        profileId: profile.id,
        issuer: profile.issuer,
        firstName,
        lastName,
        gradeLevel: profile.gradeLevel,
      })
    }

    // Check if the user already exists, but just hadn't used SSO before. Match only on
    // the provider's email: userData.email comes from the browser.
    const existingUser = await getUserVerificationByEmails(email)

    // A ClassLink district rostered through Clever: the sync saved this
    // student's sis_id, so a matching SourcedId proves it's the same student.
    if (
      existingUser &&
      (await isRosteredClassLinkStudent(profile, existingUser.id, options))
    ) {
      await FedCredService.linkAccount(
        profile.id,
        profile.issuer,
        existingUser.id
      )
      return signInLinkedUser(existingUser.id)
    }

    // Whether or not the user is verified, we should still have them log in to prove
    // the account belongs to them via password or emailed code
    if (existingUser) {
      let teacherRosterKey: string | undefined
      if (
        options.isTeacher(profile.userType) &&
        options.rosterTeacherFn &&
        profile.teacher
      ) {
        try {
          teacherRosterKey = await holdTeacherRoster({
            classes: profile.teacher.classes,
            students: profile.teacher.students,
          })
        } catch (err) {
          // No need to throw an error; classes will roster on their next Clever sign-in.
          logger.error('Failed to hold teacher roster for SSO link.', {
            err,
            userId: existingUser.id,
          })
        }
      }

      return done(null, false, {
        pendingLink: {
          userId: existingUser.id,
          profileId: profile.id,
          issuer: profile.issuer,
          studentData:
            userData && options.isStudent(profile.userType)
              ? getSsoStudentData({
                  ...userData,
                  gradeLevel:
                    profile.gradeLevel ??
                    ('gradeLevel' in userData
                      ? userData.gradeLevel
                      : undefined),
                })
              : undefined,
          teacherRosterKey,
        },
      })
    }

    // If the user doesn't exist, register them.
    const data = {
      ...userData,
      gradeLevel:
        profile.gradeLevel ??
        (userData as RegisterStudentPayload | undefined)?.gradeLevel,
      email,
      firstName,
      lastName,
      schoolId: profile.schoolId,
    }
    const fedCred = { profileId: profile.id, issuer: profile.issuer }
    if (options.isStudent(profile.userType)) {
      const student = await UserCreationService.registerStudent(data, fedCred)
      return done(null, student)
    } else if (options.isTeacher(profile.userType)) {
      const teacher = await UserCreationService.registerTeacher(data, fedCred)
      await rosterTeacher(teacher.id, profile, options)
      return done(null, teacher)
    }
  } catch (err) {
    logger.error(`Failed ${options.providerName} SSO.`, { err })
    return done(null, false, {
      userType: profile.userType,
      errorMessage: `Failed ${options.providerName} SSO. Please try again or contact support.`,
    })
  }
}

export function addPassportAuthMiddleware() {
  passport.use(
    new LocalStrategy(
      {
        usernameField: 'email',
        passwordField: 'password',
      },
      async function (email: string, passwordGiven: string, done: Function) {
        try {
          const user = await UserRepo.getUserForPassport(email)

          if (!user) {
            return done(null, false)
          }

          if (
            (await getRoleContext(user.id, true)).isAdmin() &&
            !isDevEnvironment() &&
            email !== config.retoolAdminEmail
          ) {
            logger.info('Admin tried to sign in with email/password.', {
              email: maskEmail(email),
            })
            return done(null, false)
          }

          if (!user.password) {
            return done(null, false)
          }

          const isValidPassword = await verifyPassword(
            passwordGiven,
            user.password
          )

          user.password = ''

          if (isValidPassword) {
            return done(null, user)
          } else {
            return done(null, false)
          }
        } catch (error) {
          return done(error)
        }
      }
    )
  )

  passport.use(
    'google',
    new GoogleStrategy(
      {
        clientID: config.googleClientId,
        clientSecret: config.googleClientSecret,
        callbackURL: getRedirectURI(),
        scope: ['profile', 'email'],
        prompt: 'select_account',
        passReqToCallback: true,
      },
      async function (
        req: Request,
        issuer: string,
        profile: passport.Profile,
        done: Function
      ) {
        const { isLogin } = req.session.sso ?? {}
        if (isLogin) {
          return passportLoginUser(profile, issuer, done)
        } else {
          const { accountType, userData } = req.session.sso ?? {}
          return passportRegisterUser(
            profile,
            issuer,
            SsoProviderNames.GOOGLE,
            accountType,
            userData,
            done
          )
        }
      }
    )
  )

  passport.use(
    'clever',
    new CleverStrategy({ callbackURL: getRedirectURI() }, async function (
      req: Request,
      _accessToken: string,
      _refreshToken: string,
      profile: TCleverPassportProfile,
      done: Function
    ) {
      return handleSSOStrategy(req, profile, done, {
        providerName: SsoProviderNames.CLEVER,
        isStudent,
        isTeacher,
        rosterTeacherFn: CleverRosterService.rosterTeacherClasses,
      })
    })
  )

  passport.use(
    'classlink',
    new ClassLinkStrategy({ callbackURL: getRedirectURI() }, async function (
      req: Request,
      _accessToken: string,
      _refreshToken: string,
      profile: ClassLinkPassportProfile,
      done: Function
    ) {
      return handleSSOStrategy(req, profile, done, {
        providerName: SsoProviderNames.CLASSLINK,
        isStudent,
        isTeacher,
      })
    })
  )
}

async function getUserVerificationByEmails(
  ...emails: Array<string | undefined>
) {
  for (const e of emails) {
    if (!e) continue

    const user = await UserRepo.getUserVerificationByEmail(e)
    if (user) return user
  }
}

function getRedirectURI() {
  const host = isDevEnvironment()
    ? `http://localhost:3000`
    : `${config.protocol}://${config.host}`
  return `${host}/auth/oauth2/redirect`
}

function isStudent(userType: USER_ROLES_TYPE): boolean {
  return userType === 'student'
}

function isTeacher(userType: USER_ROLES_TYPE): boolean {
  return userType === 'teacher'
}

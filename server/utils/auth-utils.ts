import { randomBytes, randomUUID } from 'crypto'
import bcrypt from 'bcrypt'
import passport from 'passport'
import { Ulid } from '../models/pgUtils'
import { Request, Response, NextFunction } from 'express'
import config from '../config'
import { getUserForAuth } from '../services/UserService'
import { getUserIdByPhone } from '../models/User/queries'
import { GRADES } from '../constants'

import {
  CaughtError,
  InputError,
  LookupError,
  NotAllowedError,
} from '../models/Errors'
import isValidInternationalPhoneNumber from './is-valid-international-phone-number'
import {
  asString,
  asBoolean,
  asFactory,
  asOptional,
  asEnum,
  asNumber,
} from './type-utils'
import validator from 'validator'
import session from 'express-session'
import { validateRequestRecaptcha } from '../services/RecaptchaService'
import { getEmailDomain, isBlockedEmailDomain } from './emailDomain-utils'
import type { UserRole } from '../types/users'
import {
  getVolunteerPartnerOrgForRegistrationByKey,
  VolunteerPartnerOrgForRegistration,
} from '../models/VolunteerPartnerOrg'
import logger from '../logger'
import * as FedCredService from '../services/FederatedCredentialService'
import { hoursInMs, minutesInMs, minutesInSeconds } from './time-utils'
import { extractUser } from '../router/extract-user'
import { isE2eEnvironment } from './environments'
import type {
  TCleverSectionData,
  TCleverStudentData,
  TCleverRosterClass,
  TCleverRosterStudent,
} from '../services/CleverAPIService'
import * as cache from '../cache'
// Custom errors
export class RegistrationError extends CaughtError {
  readonly httpStatus = 422
  readonly defaultClientMessage =
    "We couldn't create your account. Please check your details and try again."
  constructor(message: string) {
    super({ message, clientMessage: message })
  }
}

export class ResetError extends CaughtError {
  readonly httpStatus = 422
  readonly defaultClientMessage =
    "We couldn't reset your password. Please try again."
  constructor(message: string) {
    super({ message, clientMessage: message })
  }
}

// Function signature interfaces
export interface CredentialData {
  email: string
  password: string
}
export const asCredentialData = asFactory<CredentialData>({
  email: asString,
  password: asString,
})

export interface SsoSessionData {
  isLogin?: boolean
  provider?: string
  redirect?: string
  errorRedirect?: string
  accountType?: Extract<UserRole, 'student' | 'volunteer' | 'teacher'>
  userData?: Partial<
    RegisterStudentPayload | RegisterVolunteerPayload | RegisterTeacherPayload
  >
  fedCredData?: {
    profileId: string
    issuer: string
    validator: string
  }
  startedAt?: number
  pendingLink?: PendingSsoLink
}

export type SessionWithSsoData = session.Session & Partial<session.SessionData>

// Use Federated Credentials to identify a user via an external provider (i.e. SSO).
// These values should only ever come _from_ those providers, never the client
// directly.
export interface FedCred {
  profileId: string
  issuer: string
}

export interface RegisterStudentPayload {
  classCode?: string
  email: string
  firstName: string
  gradeLevel?: string
  ip?: string
  lastName: string
  otherSignupSource?: string
  password?: string
  parentGuardianEmail?: string
  referredByCode?: string
  signupSourceId?: number
  schoolId?: string
  studentPartnerOrgKey?: string
  studentPartnerOrgSiteName?: string
  zipCode?: string
  phId?: string
}
export const registerStudentValidator = asFactory<RegisterStudentPayload>({
  classCode: asOptional(asString),
  email: asString,
  firstName: asString,
  gradeLevel: asOptional(asEnum(GRADES)),
  ip: asOptional(asString),
  lastName: asString,
  otherSignupSource: asOptional(asString),
  password: asOptional(asString),
  parentGuardianEmail: asOptional(asString),
  referredByCode: asOptional(asString),
  schoolId: asOptional(asString),
  signupSourceId: asOptional(asNumber),
  studentPartnerOrgKey: asOptional(asString),
  studentPartnerOrgSiteName: asOptional(asString),
  zipCode: asOptional(asString),
  phId: asOptional(asString),
})
export interface RegisterStudentWithPasswordPayload
  extends Omit<RegisterStudentPayload, 'parentGuardianEmail'> {
  password: string
}
export interface RegisterStudentWithPGPayload
  extends Omit<RegisterStudentPayload, 'password'> {
  parentGuardianEmail: string
}

interface UserRegData {
  ip: string
  email: string
  password: string
  terms: boolean
  referredByCode?: string
  firstName: string
  lastName: string
  signupSourceId?: number
  otherSignupSource?: string
}
const userRegDataValidators = {
  ip: asString,
  email: asString,
  password: asString,
  terms: asBoolean,
  referredByCode: asOptional(asString),
  firstName: asString,
  lastName: asString,
  signupSourceId: asOptional(asNumber),
  otherSignupSource: asOptional(asString),
}

export interface StudentRegData extends UserRegData {
  highSchoolId?: string
  zipCode?: string
}

export interface OpenStudentRegData extends StudentRegData {
  currentGrade: GRADES
  signupSourceId?: number
  otherSignupSource?: string
}
export const asOpenStudentRegData = asFactory<OpenStudentRegData>({
  ...userRegDataValidators,
  highSchoolId: asOptional(asString),
  zipCode: asOptional(asString),
  currentGrade: asEnum(GRADES),
})

export interface PartnerStudentRegData extends StudentRegData {
  studentPartnerOrg: string
  partnerUserId?: string
  partnerSite?: string
  college?: string
  currentGrade?: GRADES
}
export const asPartnerStudentRegData = asFactory<PartnerStudentRegData>({
  ...userRegDataValidators,
  highSchoolId: asOptional(asString),
  zipCode: asOptional(asString),
  studentPartnerOrg: asString,
  partnerUserId: asOptional(asString),
  partnerSite: asOptional(asString),
  college: asOptional(asString),
  currentGrade: asOptional(asEnum(GRADES)),
})

export interface VolunteerRegData extends UserRegData {
  phone: string
  timezone?: string
  inviteCode?: string
}
export const asVolunteerRegData = asFactory<VolunteerRegData>({
  ...userRegDataValidators,
  phone: asString,
  timezone: asOptional(asString),
  inviteCode: asOptional(asString),
})

export interface PartnerVolunteerRegData extends VolunteerRegData {
  volunteerPartnerOrg: string
  timezone?: string
}
export const asPartnerVolunteerRegData = asFactory<PartnerVolunteerRegData>({
  ...userRegDataValidators,
  phone: asString,
  volunteerPartnerOrg: asString,
  timezone: asOptional(asString),
  inviteCode: asOptional(asString),
})

export interface RegisterTeacherPayload {
  email: string
  firstName: string
  ip?: string
  lastName: string
  password?: string
  schoolId?: string
  signupSource?: string
}
export const registerTeacherValidator = asFactory<RegisterTeacherPayload>({
  email: asString,
  firstName: asString,
  ip: asString,
  lastName: asString,
  password: asString,
  schoolId: asOptional(asString),
  signupSource: asOptional(asString),
})

export interface RegisterVolunteerPayload {
  email: string
  firstName: string
  ip?: string
  lastName: string
  password?: string
  signupSourceId?: number
  otherSignupSource?: string
  referredByCode?: string
  volunteerPartnerOrgKey?: string
  timezone?: string
  inviteCode?: string
}

export const registerVolunteerValidator = asFactory<RegisterVolunteerPayload>({
  email: asString,
  firstName: asString,
  ip: asOptional(asString),
  lastName: asString,
  password: asString,
  signupSourceId: asOptional(asNumber),
  otherSignupSource: asOptional(asString),
  referredByCode: asOptional(asString),
  volunteerPartnerOrgKey: asOptional(asString),
  timezone: asOptional(asString),
  inviteCode: asOptional(asString),
})

export interface ResetConfirmData {
  email: string
  password: string
  newpassword: string
  token: string
}
export const asResetConfirmData = asFactory<ResetConfirmData>({
  email: asString,
  password: asString,
  newpassword: asString,
  token: asString,
})

const MIN_PASSWORD_LENGTH = 8
const MAX_PASSWORD_LENGTH_IN_BYTES = 72
function checkPasswordLength(password: string): void {
  if (password.length < MIN_PASSWORD_LENGTH) {
    throw new InputError(
      `Password must be min ${MIN_PASSWORD_LENGTH} characters long`,
      {
        clientMessage: `Whoops! That password is too short. Please use at minimum ${MIN_PASSWORD_LENGTH} letters, numbers, or symbols.`,
      }
    )
  }
  if (Buffer.byteLength(password, 'utf8') > MAX_PASSWORD_LENGTH_IN_BYTES) {
    throw new InputError(
      `Password must be at most ${MAX_PASSWORD_LENGTH_IN_BYTES} bytes long`,
      {
        clientMessage: `Whoops! That password is too long. Please use at most ${MAX_PASSWORD_LENGTH_IN_BYTES} letters, numbers, or symbols.`,
      }
    )
  }
}

export function checkPassword(password: string): boolean {
  checkPasswordLength(password)

  const numberRegex = /[0-9]/
  if (!password.match(numberRegex))
    throw new RegistrationError('Password must contain at least one number')

  const uppercaseRegex = /[A-Z]/
  if (!password.match(uppercaseRegex))
    throw new RegistrationError(
      'Password must contain at least one uppercase letter'
    )

  const lowercaseRegex = /[a-z]/
  if (!password.match(lowercaseRegex))
    throw new RegistrationError(
      'Password must contain at least one lowercase letter'
    )

  return true
}

export function createResetToken() {
  const buffer: Buffer = randomBytes(16)
  return buffer.toString('hex')
}

export async function checkPhone(phone: string): Promise<boolean> {
  if (!isValidInternationalPhoneNumber(phone))
    throw new RegistrationError('Must supply a valid phone number')

  const existingUser = await getUserIdByPhone(phone)
  if (existingUser)
    throw new LookupError('The phone number you entered is already in use')

  return true
}

export function checkNames(first: string, last: string) {
  // https://stackoverflow.com/questions/10570286/check-if-string-contains-url-anywhere-in-string-using-javascript
  const internalUrlRegExp = new RegExp(
    '([a-zA-Z0-9]+://)?([a-zA-Z0-9_]+:[a-zA-Z0-9_]+@)?([a-zA-Z0-9.-]+\\.[A-Za-z]{2,4})(:[0-9]+)?(/.*)?'
  )
  if (internalUrlRegExp.test(first) || internalUrlRegExp.test(last))
    throw new InputError('Names can only contain letters, spaces and hyphens')
}

export async function checkEmail(email: string) {
  if (!validator.isEmail(email)) {
    throw new InputError('Email is not a valid email format')
  }

  if (await isBlockedEmailDomain(email)) {
    throw new NotAllowedError('Something went wrong - please try again later', {
      code: 'BLOCKED_EMAIL_DOMAIN',
      context: { blockedEmailDomain: getEmailDomain(email) },
    })
  }
}

export async function checkValidPartnerEmailAddress(
  email: string,
  volunteerPartnerOrgKey: string
) {
  let volunteerPartnerManifest: VolunteerPartnerOrgForRegistration
  try {
    volunteerPartnerManifest = await getVolunteerPartnerOrgForRegistrationByKey(
      volunteerPartnerOrgKey
    )
  } catch (err) {
    throw new RegistrationError('Invalid volunteer partner organization')
  }

  const volunteerPartnerDomains = volunteerPartnerManifest.domains

  // Confirm email has one of volunteer partner's required domains
  if (volunteerPartnerDomains && volunteerPartnerDomains.length) {
    const userEmailDomain = email.split('@')[1]
    if (volunteerPartnerDomains.indexOf(userEmailDomain) === -1)
      throw new RegistrationError(
        'Invalid email domain for volunteer partner organization'
      )
  }
}

export async function hashPassword(password: string): Promise<string> {
  checkPasswordLength(password)
  const salt = await bcrypt.genSalt(config.saltRounds)
  const hash = await bcrypt.hash(password, salt)
  return hash
}

export function verifyPassword(
  candidatePassword: string,
  userPassword: string
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, userPassword)
}

export function getApiKeyFromHeader(req: Request) {
  const apiKey = req.headers['x-api-key'] ?? null
  return apiKey
}

export type SsoProvider = 'google' | 'clever' | 'classlink'
export enum SsoProviderNames {
  GOOGLE = 'GOOGLE',
  CLEVER = 'Clever',
  CLASSLINK = 'ClassLink',
}

const supportedSsoProviders = new Set<SsoProvider>([
  'google',
  'clever',
  'classlink',
])

export function isSupportedSsoProvider(
  provider?: string
): provider is SsoProvider {
  if (!provider) return false
  return supportedSsoProviders.has(provider as SsoProvider)
}

export function getSsoProviderFromIssuer(
  issuer: string
): SsoProvider | undefined {
  const ssoProviderByIssuer: Record<string, SsoProvider> = {
    [FedCredService.Issuer.CLEVER]: 'clever',
    [FedCredService.Issuer.CLASSLINK]: 'classlink',
    [FedCredService.Issuer.GOOGLE]: 'google',
  }
  return ssoProviderByIssuer[issuer]
}

const ssoProviderNames: Record<SsoProvider, SsoProviderNames> = {
  clever: SsoProviderNames.CLEVER,
  classlink: SsoProviderNames.CLASSLINK,
  google: SsoProviderNames.GOOGLE,
}

export function getSsoProviderName(provider: SsoProvider): SsoProviderNames {
  return ssoProviderNames[provider]
}

export function getSsoProviderFromRequest(req: Request): SsoProvider | '' {
  const referer = req.headers.referer
  const queryProvider = req.query.provider ? asString(req.query.provider) : ''

  if (referer?.includes('clever')) return 'clever'
  if (referer?.includes('classlink')) return 'classlink'
  if (isSupportedSsoProvider(queryProvider)) return queryProvider
  return ''
}

export type SsoRequestDiagnostics = ReturnType<typeof getSsoRequestDiagnostics>

export function countSessionCookies(req: Request) {
  return (req.headers.cookie ?? '')
    .split(';')
    .filter((pair) => pair.trim().startsWith(`${config.sessionCookieName}=`))
    .length
}

export function getSsoRequestDiagnostics(req: Request) {
  const signedCookie: unknown = req.signedCookies?.[config.sessionCookieName]
  return {
    ssoSessionCookieCount: countSessionCookies(req),
    ssoSessionFound:
      typeof signedCookie === 'string' && signedCookie === req.sessionID,
    ssoSessionAuthenticated: req.isAuthenticated(),
    ssoSessionHasSsoData: !!req.session.sso,
  }
}

// passport-oauth2 (Clever, ClassLink) and passport-openidconnect (Google) keep a flow's state at
// session['<oauth2|openidconnect>:<authorize host>'].state until a callback verifies it.
export function hasPendingOAuthState(session: session.Session) {
  return Object.entries(session).some(
    ([key, value]) =>
      (key.startsWith('oauth2:') || key.startsWith('openidconnect:')) &&
      !!value?.state
  )
}

// Passport functions
function setupPassport() {
  passport.serializeUser(function (user: Express.User, done: Function) {
    done(null, user.id)
  })

  passport.deserializeUser(async function (id: Ulid, done: Function) {
    try {
      const user = await getUserForAuth(id)
      if (!user)
        throw new Error(
          `User with id ${id} not found for authenticated session.`
        )
      return done(null, user)
    } catch (error) {
      return done(error)
    }
  })
}

// Login Required middleware
function isAuthenticated(req: Request, res: Response, next: NextFunction) {
  if (req.isAuthenticated()) {
    return next()
  }
  return res.status(401).json({ err: 'Not authenticated' })
}

function isTeacher(req: Request, res: Response, next: NextFunction) {
  const user = extractUser(req)
  if (user.roleContext.isActiveRole('teacher')) {
    return next()
  }
  return res.status(403).json({ err: 'Unauthorized' })
}

function isAdminOnly(req: Request, res: Response, next: NextFunction) {
  if (req.user && req.user.isAdmin) {
    return next()
  }
  return res.status(403).json({ err: 'Unauthorized' })
}

function isAdmin(req: Request, res: Response, next: NextFunction) {
  if (req.user && req.user.isAdmin) {
    return hasSecondFactor(req, res, next)
  }
  return res.status(403).json({ err: 'Unauthorized' })
}

/**
 * Passes the request along if the user is actively in volunteer mode now.
 * Note that this is different from checking that they have the
 * volunteer role.
 */
function isVolunteer(req: Request, res: Response, next: NextFunction) {
  const user = extractUser(req)
  if (user.roleContext.isActiveRole('volunteer')) {
    return next()
  }
  return res.status(403).json({ err: 'Unauthorized' })
}

function hasSecondFactor(req: Request, res: Response, next: NextFunction) {
  const verifiedAt = req.session.totpVerifiedAt
  if (isTotpSessionValid(verifiedAt)) {
    return next()
  } else if (req.user && req.user.isAdmin) {
    return res.status(403).json({ redirect: '/totp' })
  }
  return res.status(403).json({ err: 'Unauthorized' })
}

const TOTP_SESSION_DURATION_MS = hoursInMs(24)
function isTotpSessionValid(totpVerifiedAt?: number): boolean {
  return (
    !!totpVerifiedAt && Date.now() - totpVerifiedAt < TOTP_SESSION_DURATION_MS
  )
}

async function checkRecaptcha(req: Request, res: Response, next: NextFunction) {
  if (isE2eEnvironment()) return next()
  const passes = await validateRequestRecaptcha(req)
  if (passes) {
    return next()
  }

  res.status(500).json({
    err: 'Something went wrong. Please contact the UPchieve team at support@upchieve.org for help.',
  })
}

export const PENDING_SSO_LINK_TTL_MS = minutesInMs(5)

export type SsoStudentData = Pick<
  RegisterStudentPayload,
  | 'schoolId'
  | 'studentPartnerOrgKey'
  | 'studentPartnerOrgSiteName'
  | 'gradeLevel'
>

export function getSsoStudentData(
  userData?: Partial<RegisterStudentPayload>
): SsoStudentData | undefined {
  if (!userData) return undefined
  const {
    schoolId,
    studentPartnerOrgKey,
    studentPartnerOrgSiteName,
    gradeLevel,
  } = userData
  if (
    !schoolId &&
    !studentPartnerOrgKey &&
    !studentPartnerOrgSiteName &&
    !gradeLevel
  )
    return undefined
  return {
    schoolId,
    studentPartnerOrgKey,
    studentPartnerOrgSiteName,
    gradeLevel,
  }
}

export interface PendingSsoLink {
  userId: string
  profileId: string
  issuer: string
  provider: SsoProvider
  redirect?: string
  createdAt: number
  // School/partner data from an SSO sign-up, applied once the account is linked.
  studentData?: SsoStudentData
  teacherRosterKey?: string
}

export function holdPendingSsoLink(
  session: SessionWithSsoData,
  link: Omit<PendingSsoLink, 'createdAt'>
) {
  session.sso = { pendingLink: { ...link, createdAt: Date.now() } }
}

export async function holdTeacherRoster(roster: {
  classes: TCleverSectionData[]
  students: TCleverStudentData[]
}): Promise<string> {
  const held: {
    classes: TCleverRosterClass[]
    students: TCleverRosterStudent[]
  } = {
    classes: roster.classes.map(({ id, name, subject, students }) => ({
      id,
      name,
      subject,
      students,
    })),
    students: roster.students.map(({ id, email, name, roles }) => ({
      id,
      email,
      name: { first: name.first, last: name.last },
      roles: { student: { grade: roles.student.grade } },
    })),
  }
  const key = `sso-pending-teacher-roster:${randomUUID()}`
  await cache.saveWithExpiration(key, JSON.stringify(held), minutesInSeconds(5))
  return key
}

export async function readAndDeleteTeacherRoster(
  key: string
): Promise<
  | { classes: TCleverRosterClass[]; students: TCleverRosterStudent[] }
  | undefined
> {
  const value = await cache.getIfExists(key)
  if (!value) return undefined
  await cache.remove(key)
  return JSON.parse(value)
}

export function getValidPendingLink(session: SessionWithSsoData) {
  if (!session.sso?.pendingLink) return undefined
  const link = session.sso.pendingLink
  if (Date.now() - link.createdAt > PENDING_SSO_LINK_TTL_MS) {
    delete session.sso.pendingLink
    return undefined
  }
  return link
}

export async function linkPendingSso(
  pending: PendingSsoLink | undefined,
  userId: Ulid
): Promise<SsoProvider | undefined> {
  if (!pending) return undefined

  if (pending.userId !== userId) {
    logger.warn('Pending SSO link belongs to a different user; not linking.', {
      pendingUserId: pending.userId,
      userId,
      provider: pending.provider,
    })
    return undefined
  }

  try {
    await FedCredService.linkAccount(pending.profileId, pending.issuer, userId)
    return pending.provider
  } catch (err) {
    logger.error('Failed to link SSO account after proving ownership.', {
      err,
      userId,
      provider: pending.provider,
    })
    return undefined
  }
}

export const authPassport = {
  setupPassport,
  isAuthenticated,
  isTeacher,
  isAdmin,
  isVolunteer,
  isAdminOnly,
  isTotpSessionValid,
  checkRecaptcha,
}

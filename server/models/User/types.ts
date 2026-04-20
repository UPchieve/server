import { GRADES, USER_BAN_TYPES } from '../../constants'
import { Pgid, Ulid } from '../pgUtils'
import { RoleContext } from '../../services/UserRolesService'
import { VolunteerPublicInfo } from '../Volunteer/types'

import type { UserRole } from '../../types/users'

export type User = {
  id: Ulid
  banType?: USER_BAN_TYPES
  banReasonId?: Pgid
  deactivated: boolean
  firstName: string
  email: string
  emailVerified: boolean
  lastActivityAt?: Date
  lastName: string
  password?: string
  passwordResetToken?: string
  phone?: string
  smsConsent: boolean
  phoneVerified: boolean
  proxyEmail?: string
  referralCode: string
  signupSourceId?: Pgid
  testUser: boolean
  verified: boolean
  preferredLanguage: string
  tutoringLanguages?: string[]
  experience?: Record<string, string>
  createdAt: Date
  updatedAt: Date
  // Volunteer-only
  timeTutored?: number
  mutedSubjectAlerts?: string[]
}

export type CreateUserPayload = {
  email: string
  firstName: string
  lastName: string
  emailVerified?: boolean
  otherSignupSource?: string
  password?: string
  passwordResetToken?: string
  phone?: string
  phoneVerified?: boolean
  proxyEmail?: string
  referredByCode?: string
  signupSourceId?: number
  verified?: boolean
  smsConsent?: boolean
}

export type CreateUserResult = Required<
  Pick<User, 'id' | 'firstName' | 'email'>
> &
  Pick<User, 'proxyEmail'>

export type UpsertUserResult = CreateUserResult & {
  isCreated: boolean
}

export type UserContactInfo = Pick<
  User,
  | 'id'
  | 'banType'
  | 'deactivated'
  | 'email'
  | 'firstName'
  | 'lastActivityAt'
  | 'phone'
  | 'phoneVerified'
  | 'smsConsent'
  | 'proxyEmail'
  | 'verified'
> & {
  approved?: boolean
  /** @deprecated */
  isAdmin: boolean
  referralCode: string
  /** @deprecated Use {@link roleContext} */
  roles: UserRole[]
  roleContext: RoleContext
  studentPartnerOrg?: string
  volunteerPartnerOrg?: string
}

export type UserForCreateSendGridContact = Omit<
  UserContactInfo,
  | 'isAdmin'
  | 'deactivated'
  | 'roles'
  | 'roleContext'
  | 'referralCode'
  | 'verified'
> & {
  createdAt: Date
  lastName: string
  studentGradeLevel?: string
  studentPartnerOrgDisplay?: string
  testUser: boolean
  volunteerPartnerOrgDisplay?: string
}

export type UserForAdmin = {
  id: Ulid
  firstName: string
  lastName?: string
  email: string
  roles: UserRole[]
  createdAt: Date
}

export type ReportedUser = Pick<
  User,
  'id' | 'firstName' | 'lastName' | 'email' | 'createdAt' | 'banType'
> & {
  isDeactivated: boolean
  isTestUser: boolean
  isVolunteer: boolean
  studentPartnerOrg?: string
  volunteerPartnerOrg?: string
}

export type EditUserProfilePayload = {
  deactivated?: boolean
  smsConsent?: boolean
  mutedSubjectAlerts?: string[]
  phone?: string
  preferredLanguage?: string
  schoolId?: string | null
  signupSourceId?: number
  otherSignupSource?: string
  gradeLevel?: GRADES
  company?: string
  college?: string
  occupation?: string[]
  publicProfileKeys?: VolunteerPublicInfo[]
  isSharingOnlineStatus?: boolean
  country?: string
  city?: string
  state?: string
}

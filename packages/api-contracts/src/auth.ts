import type {
  SponsorOrgPublic,
  StudentPartnerOrgPublic,
  VolunteerPartnerOrgPublic,
} from './partner-orgs.js'
import type {
  LegacyUserPublic,
  NewUserPublic,
  NewVolunteerPublic,
} from './users.js'

export type SsoProvider = 'google' | 'clever' | 'classlink'

export type AuthStatusResponse = {
  authenticated: boolean
  isAdmin?: boolean
  totpVerified?: boolean
}

export type LogoutResponse = {
  msg: 'You have been logged out!'
}

export type LoginResponse = {
  user: LegacyUserPublic
  linkedProvider?: SsoProvider
}

export type CheckCredentialResponse = {
  checked: boolean
}

export type NewUserResponse = {
  user: NewUserPublic
}

export type SsoLinkRequiredResponse = {
  err: string
  linkProvider: SsoProvider
}

export type NewVolunteerResponse = {
  user: NewVolunteerPublic
}

export type VolunteerPartnerOrgResponse = {
  volunteerPartner: VolunteerPartnerOrgPublic
}

export type StudentPartnerOrgManuallyApprovedResponse = {
  studentPartner: StudentPartnerOrgPublic & {
    isManuallyApproved: boolean
  }
}

export type StudentPartnerOrgKeyResponse = {
  studentPartnerKey: string
}

export type StudentPartnerOrgsResponse = {
  partnerOrgs: (StudentPartnerOrgPublic & { displayName: string })[]
}

export type VolunteerPartnerOrgsResponse = {
  partnerOrgs: (VolunteerPartnerOrgPublic & { displayName: string })[]
}

export type SponsorOrgsResponse = {
  sponsorOrgs: SponsorOrgPublic[]
}

export type ResetPasswordResponse = {
  msg: 'If an account with this email address exists then we will send a password reset email'
}

export type PendingSsoLinkResponse = {
  provider: SsoProvider
  email: string
  redirect?: string
  expiresAt: string
  proof: 'password' | 'code' | 'none'
}

import 'express-session'
import type { SsoSessionData } from '../utils/auth-utils'

declare module 'express-session' {
  interface SessionData {
    totpVerifiedAt?: number
    sso?: SsoSessionData
  }
}

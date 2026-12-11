import { vi } from 'vitest'
import type { authPassport } from '../../utils/auth-utils'

type AuthPassport = typeof authPassport

function notMocked<K extends keyof AuthPassport>(name: K) {
  return vi.fn<AuthPassport[K]>(() => {
    throw new Error(`authPassport.${name} is not mocked`)
  })
}

// Members a spec leaves out throw when called, so a route reaching an unmocked middleware fails fast instead of hanging.
export function mockAuthPassport(
  implementations: Partial<AuthPassport> = {}
): AuthPassport {
  return {
    setupPassport: notMocked('setupPassport'),
    isAuthenticated: notMocked('isAuthenticated'),
    isTeacher: notMocked('isTeacher'),
    isAdmin: notMocked('isAdmin'),
    isVolunteer: notMocked('isVolunteer'),
    isAdminOnly: notMocked('isAdminOnly'),
    isTotpSessionValid: notMocked('isTotpSessionValid'),
    checkRecaptcha: notMocked('checkRecaptcha'),
    ...implementations,
  }
}

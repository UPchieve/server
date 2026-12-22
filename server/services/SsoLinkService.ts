import logger from '../logger'
import { Ulid } from '../models/pgUtils'
import {
  getUserById,
  getUserForPassport,
  getUserVerificationByEmail,
  updateUserVerifiedInfoById,
} from '../models/User/queries'
import {
  PendingSsoLink,
  SessionWithSsoData,
  getValidPendingLink,
  linkPendingSso,
  readAndDeleteTeacherRoster,
} from '../utils/auth-utils'
import * as CleverRosterService from './CleverRosterService'
import * as UserCreationService from './UserCreationService'

export type SsoLinkProof = 'password' | 'code' | 'none'

/**
 * Link a held SSO sign-in to the user who just proved they own the account,
 * then apply any sign-up data or Clever roster that was held alongside it.
 */
export async function linkPendingSsoForUser(
  pending: PendingSsoLink | undefined,
  userId: Ulid
) {
  const linkedProvider = await linkPendingSso(pending, userId)
  if (linkedProvider && pending?.studentData) {
    try {
      await UserCreationService.upsertStudent({
        ...pending.studentData,
        userId,
      })
    } catch (err) {
      logger.error('Failed to apply SSO sign-up data after linking.', {
        err,
        userId,
        provider: linkedProvider,
      })
    }
  }

  if (linkedProvider === 'clever' && pending?.teacherRosterKey) {
    try {
      const roster = await readAndDeleteTeacherRoster(pending.teacherRosterKey)
      if (roster) {
        await CleverRosterService.rosterTeacherClasses(
          userId,
          roster.classes,
          roster.students
        )
      }
    } catch (err) {
      logger.error('Failed to roster teacher classes after linking.', {
        err,
        userId,
        provider: linkedProvider,
      })
    }
  }
  return linkedProvider
}

export async function getPendingLinkWithUser(session: SessionWithSsoData) {
  const link = getValidPendingLink(session)
  if (!link) return undefined
  // A deactivated account can still sign in, so it can confirm a link too.
  const user = await getUserById(link.userId, { includeDeactivated: true })
  if (!user) return undefined
  return { link, user }
}

/**
 * How the user can prove they own the held account: with their password if
 * they have one, otherwise with a code sent to their email. Receiving the code
 * proves they own the email, so it doesn't need to be verified already.
 */
export async function getPendingLinkProof(user: {
  id: Ulid
  email: string
}): Promise<SsoLinkProof> {
  const [passportUser, verification] = await Promise.all([
    getUserForPassport(user.email),
    getUserVerificationByEmail(user.email),
  ])
  if (passportUser?.id === user.id && passportUser.password) return 'password'
  if (verification?.id === user.id) return 'code'
  return 'none'
}

/**
 * A correct emailed code proves the user owns their email, so mark it verified.
 */
export async function markEmailVerified(user: { id: Ulid; email: string }) {
  await updateUserVerifiedInfoById(user.id, user.email, false)
}

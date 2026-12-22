import { describe, test, expect, beforeEach, vi } from 'vitest'
import * as SsoLinkService from '../../services/SsoLinkService'
import * as UserQueries from '../../models/User/queries'
import * as UserCreationService from '../../services/UserCreationService'
import * as CleverRosterService from '../../services/CleverRosterService'
import * as AuthUtils from '../../utils/auth-utils'
import logger from '../../logger'

vi.mock(import('../../models/User/queries'))
vi.mock(import('../../services/UserCreationService'))
vi.mock(import('../../services/CleverRosterService'))
vi.mock(import('../../logger'))
vi.mock(import('../../utils/auth-utils'), () => ({
  getValidPendingLink: vi.fn(),
  linkPendingSso: vi.fn(),
  readAndDeleteTeacherRoster: vi.fn(),
}))

const mockedUserQueries = vi.mocked(UserQueries)
const mockedUserCreationService = vi.mocked(UserCreationService)
const mockedCleverRosterService = vi.mocked(CleverRosterService)
const mockedAuthUtils = vi.mocked(AuthUtils)
const mockedLogger = vi.mocked(logger)

const USER_ID = 'held-user-id'
const EMAIL = 'held@example.org'
const USER = { id: USER_ID, email: EMAIL }

function verification(emailVerified: boolean) {
  return {
    id: USER_ID,
    email: EMAIL,
    emailVerified,
    phoneVerified: false,
    verified: emailVerified,
  }
}

function heldLink(
  overrides: Partial<AuthUtils.PendingSsoLink> = {}
): AuthUtils.PendingSsoLink {
  return {
    userId: USER_ID,
    profileId: 'clever-teacher-1',
    issuer: 'https://clever.com',
    provider: 'clever',
    createdAt: Date.now(),
    ...overrides,
  }
}

beforeEach(() => {
  vi.resetAllMocks()
})

describe('getPendingLinkProof', () => {
  test('uses the password when the account has one', async () => {
    mockedUserQueries.getUserForPassport.mockResolvedValue({
      id: USER_ID,
      email: EMAIL,
      password: 'hashed',
    })
    mockedUserQueries.getUserVerificationByEmail.mockResolvedValue(
      verification(true)
    )

    expect(await SsoLinkService.getPendingLinkProof(USER)).toBe('password')
  })

  test('uses an emailed code when the account has no password and a verified email', async () => {
    mockedUserQueries.getUserForPassport.mockResolvedValue({
      id: USER_ID,
      email: EMAIL,
    })
    mockedUserQueries.getUserVerificationByEmail.mockResolvedValue(
      verification(true)
    )

    expect(await SsoLinkService.getPendingLinkProof(USER)).toBe('code')
  })

  test('uses an emailed code when the account has no password and an unverified email', async () => {
    mockedUserQueries.getUserForPassport.mockResolvedValue({
      id: USER_ID,
      email: EMAIL,
    })
    mockedUserQueries.getUserVerificationByEmail.mockResolvedValue(
      verification(false)
    )

    expect(await SsoLinkService.getPendingLinkProof(USER)).toBe('code')
  })

  test('has no proof when the email belongs to a different account', async () => {
    mockedUserQueries.getUserForPassport.mockResolvedValue(undefined)
    mockedUserQueries.getUserVerificationByEmail.mockResolvedValue({
      ...verification(true),
      id: 'someone-else',
    })

    expect(await SsoLinkService.getPendingLinkProof(USER)).toBe('none')
  })
})

describe('getPendingLinkWithUser', () => {
  test('returns undefined when there is no valid hold', async () => {
    mockedAuthUtils.getValidPendingLink.mockReturnValue(undefined)

    expect(
      await SsoLinkService.getPendingLinkWithUser(
        {} as AuthUtils.SessionWithSsoData
      )
    ).toBeUndefined()
    expect(mockedUserQueries.getUserById).not.toHaveBeenCalled()
  })

  test('returns undefined when the held user no longer exists', async () => {
    mockedAuthUtils.getValidPendingLink.mockReturnValue(heldLink())
    mockedUserQueries.getUserById.mockResolvedValue(undefined)

    expect(
      await SsoLinkService.getPendingLinkWithUser(
        {} as AuthUtils.SessionWithSsoData
      )
    ).toBeUndefined()
  })
})

describe('linkPendingSsoForUser', () => {
  const ROSTER = {
    classes: [{ id: 'cc-1' }],
    students: [{ id: 'cs-1' }],
  } as unknown as Awaited<
    ReturnType<typeof AuthUtils.readAndDeleteTeacherRoster>
  >

  test('rosters the held Clever classes once a teacher is linked', async () => {
    const link = heldLink({ teacherRosterKey: 'roster-key' })
    mockedAuthUtils.linkPendingSso.mockResolvedValue('clever')
    mockedAuthUtils.readAndDeleteTeacherRoster.mockResolvedValue(ROSTER)

    const result = await SsoLinkService.linkPendingSsoForUser(link, USER_ID)

    expect(result).toBe('clever')
    expect(mockedAuthUtils.readAndDeleteTeacherRoster).toHaveBeenCalledWith(
      'roster-key'
    )
    expect(mockedCleverRosterService.rosterTeacherClasses).toHaveBeenCalledWith(
      USER_ID,
      ROSTER!.classes,
      ROSTER!.students
    )
  })

  test('still links when rostering the held classes fails', async () => {
    const link = heldLink({ teacherRosterKey: 'roster-key' })
    mockedAuthUtils.linkPendingSso.mockResolvedValue('clever')
    mockedAuthUtils.readAndDeleteTeacherRoster.mockResolvedValue(ROSTER)
    mockedCleverRosterService.rosterTeacherClasses.mockRejectedValue(
      new Error('roster failed')
    )

    const result = await SsoLinkService.linkPendingSsoForUser(link, USER_ID)

    expect(result).toBe('clever')
    expect(mockedLogger.error).toHaveBeenCalledWith(
      'Failed to roster teacher classes after linking.',
      expect.objectContaining({ userId: USER_ID, provider: 'clever' })
    )
  })

  test('does not roster or apply sign-up data when linking fails', async () => {
    const link = heldLink({
      teacherRosterKey: 'roster-key',
      studentData: { schoolId: 'school-1' },
    })
    mockedAuthUtils.linkPendingSso.mockResolvedValue(undefined)

    const result = await SsoLinkService.linkPendingSsoForUser(link, USER_ID)

    expect(result).toBeUndefined()
    expect(mockedAuthUtils.readAndDeleteTeacherRoster).not.toHaveBeenCalled()
    expect(
      mockedCleverRosterService.rosterTeacherClasses
    ).not.toHaveBeenCalled()
    expect(mockedUserCreationService.upsertStudent).not.toHaveBeenCalled()
  })
})

describe('markEmailVerified', () => {
  test("marks the user's email as verified", async () => {
    await SsoLinkService.markEmailVerified(USER)

    expect(mockedUserQueries.updateUserVerifiedInfoById).toHaveBeenCalledWith(
      USER_ID,
      EMAIL,
      false
    )
  })
})

import { describe, test, expect, beforeEach, vi } from 'vitest'
import { Request } from 'express'
import type { Profile } from 'passport'
import type { TCleverPassportProfile } from '../../../router/auth/clever-strategy'
import {
  handleSSOStrategy,
  passportRegisterUser,
} from '../../../router/auth/passport-auth-middleware'
import * as FedCredService from '../../../services/FederatedCredentialService'
import * as PendingRosterService from '../../../services/PendingRosterService'
import * as UserCreationService from '../../../services/UserCreationService'
import * as UserRepo from '../../../models/User/queries'
import * as RosterSisIdRepo from '../../../models/RosterSisId'
import * as PendingRosterRepo from '../../../models/PendingRoster'
import type { ClassLinkPassportProfile } from '../../../router/auth/classlink-strategy'
import { SsoProviderNames } from '../../../utils/auth-utils'
import * as cache from '../../../cache'
import logger from '../../../logger'
import { GRADES } from '../../../constants'
import { buildNewUser } from '../../mocks/generate'

vi.mock(import('../../../models/User/queries'))
vi.mock(import('../../../models/RosterSisId'))
vi.mock(import('../../../models/PendingRoster'))
vi.mock(import('../../../services/FederatedCredentialService'))
vi.mock(import('../../../services/UserCreationService'))
vi.mock(import('../../../services/PendingRosterService'))
vi.mock(import('../../../logger'))
// A factory so the real module (and its Redis connection) is never loaded.
vi.mock(import('../../../cache'), () => ({
  saveWithExpiration: vi.fn(),
  getIfExists: vi.fn(),
  remove: vi.fn(),
}))

const mockedFedCredService = vi.mocked(FedCredService)
const mockedPendingRosterService = vi.mocked(PendingRosterService)
const mockedUserCreationService = vi.mocked(UserCreationService)
const mockedUserRepo = vi.mocked(UserRepo)
const mockedRosterSisIdRepo = vi.mocked(RosterSisIdRepo)
const mockedPendingRosterRepo = vi.mocked(PendingRosterRepo)
const mockedCache = vi.mocked(cache)
const mockedLogger = vi.mocked(logger)

const rosterTeacherFn = vi.fn()

const TEACHER_ID = 'teacher-user-id'
const CLEVER_TEACHER_PROFILE = {
  id: 'clever-teacher-1',
  issuer: 'https://clever.com',
  name: { givenName: 'A', familyName: 'Teacher' },
  emails: [{ value: 'teacher@example.edu' }],
  provider: 'Clever',
  userType: 'teacher',
  schoolId: 'school-uuid',
  teacher: {
    classes: [
      {
        id: 'cc-1',
        name: 'CleverClass1',
        subject: 'math',
        students: ['cs-1'],
        sis_id: 'section-sis-1',
      },
    ],
    students: [
      {
        id: 'cs-1',
        email: 'student@district.example.org',
        name: { first: 'Nova', last: 'Rostered', middle: 'M' },
        roles: {
          student: {
            grade: '9',
            dob: '04/17/2011',
            location: { address: '121 Example Ave', zip: '11201' },
          },
        },
      },
    ],
  },
} as unknown as TCleverPassportProfile

async function signInWithClever() {
  const done = vi.fn()
  await handleSSOStrategy(
    { session: {} } as Request,
    CLEVER_TEACHER_PROFILE,
    done,
    {
      providerName: SsoProviderNames.CLEVER,
      isStudent: () => false,
      isTeacher: () => true,
      rosterTeacherFn,
    }
  )
  return done
}

describe('SSO sign-in for a student whose email matches an existing account', () => {
  const STUDENT_ID = 'student-user-id'
  const STUDENT_PROFILE = {
    ...CLEVER_TEACHER_PROFILE,
    id: 'clever-student-1',
    userType: 'student',
    teacher: undefined,
  } as unknown as TCleverPassportProfile

  beforeEach(() => {
    vi.resetAllMocks()
    mockedFedCredService.getFedCredForUser.mockResolvedValue(undefined)
    mockedUserRepo.getUserVerificationByEmail.mockResolvedValue({
      id: STUDENT_ID,
      email: 'teacher@example.edu',
      emailVerified: false,
      phoneVerified: false,
      verified: false,
    })
  })

  async function signInAsStudent(
    userData?: Record<string, unknown>,
    profile = STUDENT_PROFILE
  ) {
    const done = vi.fn()
    await handleSSOStrategy(
      { session: { sso: { userData } } } as unknown as Request,
      profile,
      done,
      {
        providerName: SsoProviderNames.CLEVER,
        isStudent: () => true,
        isTeacher: () => false,
      }
    )
    return done
  }

  test('keeps school and partner data from the sign-up on the hold', async () => {
    const done = await signInAsStudent({
      email: 'typed@example.org',
      schoolId: 'school-1',
      studentPartnerOrgKey: 'partner-x',
      studentPartnerOrgSiteName: 'Site A',
    })

    expect(done).toHaveBeenCalledWith(null, false, {
      pendingLink: {
        userId: STUDENT_ID,
        profileId: STUDENT_PROFILE.id,
        issuer: STUDENT_PROFILE.issuer,
        studentData: {
          schoolId: 'school-1',
          studentPartnerOrgKey: 'partner-x',
          studentPartnerOrgSiteName: 'Site A',
        },
      },
    })
    expect(mockedUserCreationService.upsertStudent).not.toHaveBeenCalled()
    expect(mockedFedCredService.linkAccount).not.toHaveBeenCalled()
  })

  test('holds without student data when the sign-in had none', async () => {
    const done = await signInAsStudent(undefined, {
      ...STUDENT_PROFILE,
      gradeLevel: CLEVER_GRADE,
    })

    expect(done).toHaveBeenCalledWith(null, false, {
      pendingLink: {
        userId: STUDENT_ID,
        profileId: STUDENT_PROFILE.id,
        issuer: STUDENT_PROFILE.issuer,
        studentData: undefined,
      },
    })
  })
})

describe('ClassLink sign-in for a student rostered through Clever', () => {
  const STUDENT_ID = 'rostered-student-id'
  const CLASSLINK_STUDENT_PROFILE = {
    id: '1355:sourced-id-1',
    sourcedId: 'sourced-id-1',
    issuer: 'https://launchpad.classlink.com',
    name: { givenName: 'A', familyName: 'Student' },
    emails: [{ value: 'student@district.org' }],
    provider: 'ClassLink',
    userType: 'student',
  } as unknown as ClassLinkPassportProfile

  beforeEach(() => {
    vi.resetAllMocks()
    mockedFedCredService.getFedCredForUser.mockResolvedValue(undefined)
    mockedUserRepo.getUserVerificationByEmail.mockResolvedValue({
      id: STUDENT_ID,
      email: 'student@district.org',
      emailVerified: true,
      phoneVerified: false,
      verified: true,
    })
  })

  async function signInWithClassLink() {
    const done = vi.fn()
    await handleSSOStrategy(
      { session: {} } as Request,
      CLASSLINK_STUDENT_PROFILE,
      done,
      {
        providerName: SsoProviderNames.CLASSLINK,
        isStudent: () => true,
        isTeacher: () => false,
      }
    )
    return done
  }

  test('links and signs in when the SourcedId matches the saved sis_id', async () => {
    mockedRosterSisIdRepo.getRosterSisIdForUser.mockResolvedValue(
      'sourced-id-1'
    )

    const done = await signInWithClassLink()

    expect(mockedFedCredService.linkAccount).toHaveBeenCalledWith(
      CLASSLINK_STUDENT_PROFILE.id,
      CLASSLINK_STUDENT_PROFILE.issuer,
      STUDENT_ID
    )
    expect(done).toHaveBeenCalledWith(null, { id: STUDENT_ID })
  })

  test('holds the sign-in when the SourcedId does not match', async () => {
    mockedRosterSisIdRepo.getRosterSisIdForUser.mockResolvedValue(
      'someone-else'
    )

    const done = await signInWithClassLink()

    expect(mockedFedCredService.linkAccount).not.toHaveBeenCalled()
    expect(done).toHaveBeenCalledWith(
      null,
      false,
      expect.objectContaining({
        pendingLink: expect.objectContaining({ userId: STUDENT_ID }),
      })
    )
  })
})

describe('Clever SSO teacher sign-in when rostering fails', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    // Rostering is a side effect of signing in; a teacher whose roster we
    // cannot process still owns their account.
    rosterTeacherFn.mockRejectedValue(
      new Error('Could not roster a student in the class.')
    )
  })

  test('signs in a teacher who has signed in with Clever before', async () => {
    mockedFedCredService.getFedCredForUser.mockResolvedValue({
      userId: TEACHER_ID,
      id: CLEVER_TEACHER_PROFILE.id,
      issuer: CLEVER_TEACHER_PROFILE.issuer,
    })

    const done = await signInWithClever()

    expect(rosterTeacherFn).toHaveBeenCalledWith(
      TEACHER_ID,
      CLEVER_TEACHER_PROFILE.teacher?.classes,
      CLEVER_TEACHER_PROFILE.teacher?.students
    )
    expect(done).toHaveBeenCalledWith(null, { id: TEACHER_ID })
    expect(
      mockedPendingRosterService.claimPendingCleverRoster
    ).not.toHaveBeenCalled()
  })

  test('registers and signs in a brand new teacher', async () => {
    mockedFedCredService.getFedCredForUser.mockResolvedValue(undefined)
    mockedUserRepo.getUserVerificationByEmail.mockResolvedValue(undefined)
    mockedUserCreationService.registerTeacher.mockResolvedValue({
      id: TEACHER_ID,
      isAdmin: false,
      userType: 'teacher',
      firstName: 'A',
      proxyEmail: undefined,
      email: 'teacher@example.edu',
    })

    const done = await signInWithClever()

    expect(rosterTeacherFn).toHaveBeenCalled()
    expect(mockedCache.saveWithExpiration).not.toHaveBeenCalled()
    expect(done).toHaveBeenCalledWith(
      null,
      expect.objectContaining({ id: TEACHER_ID })
    )
  })
})

describe('Clever teacher roster while the sign-in is held', () => {
  const EXISTING_TEACHER = {
    id: TEACHER_ID,
    email: 'teacher@example.edu',
    emailVerified: true,
    phoneVerified: false,
    verified: true,
  }

  beforeEach(() => {
    vi.resetAllMocks()
    mockedFedCredService.getFedCredForUser.mockResolvedValue(undefined)
    mockedUserRepo.getUserVerificationByEmail.mockResolvedValue(
      EXISTING_TEACHER
    )
  })

  test('keeps the Clever classes and students in Redis for the length of the hold', async () => {
    const done = await signInWithClever()

    expect(mockedCache.saveWithExpiration).toHaveBeenCalledWith(
      expect.stringMatching(/^sso-pending-teacher-roster:/),
      JSON.stringify({
        classes: [
          {
            id: 'cc-1',
            name: 'CleverClass1',
            subject: 'math',
            students: ['cs-1'],
          },
        ],
        students: [
          {
            id: 'cs-1',
            email: 'student@district.example.org',
            name: { first: 'Nova', last: 'Rostered' },
            roles: { student: { grade: '9' } },
          },
        ],
      }),
      5 * 60
    )
    const [rosterKey] = mockedCache.saveWithExpiration.mock.calls[0]
    expect(done).toHaveBeenCalledWith(null, false, {
      pendingLink: expect.objectContaining({
        userId: TEACHER_ID,
        teacherRosterKey: rosterKey,
      }),
    })
    expect(rosterTeacherFn).not.toHaveBeenCalled()
  })

  test('does not hold a roster for a Clever teacher with no class data', async () => {
    const done = vi.fn()
    await handleSSOStrategy(
      { session: {} } as Request,
      {
        ...CLEVER_TEACHER_PROFILE,
        teacher: undefined,
      } as TCleverPassportProfile,
      done,
      {
        providerName: SsoProviderNames.CLEVER,
        isStudent: () => false,
        isTeacher: () => true,
        rosterTeacherFn,
      }
    )

    expect(mockedCache.saveWithExpiration).not.toHaveBeenCalled()
    expect(done).toHaveBeenCalledWith(null, false, {
      pendingLink: expect.objectContaining({ teacherRosterKey: undefined }),
    })
  })
})

describe('SSO sign-in with a provider account that is already linked', () => {
  const STUDENT_ID = 'linked-student-id'
  const LINKED_STUDENT_PROFILE = {
    ...CLEVER_TEACHER_PROFILE,
    id: 'clever-student-linked',
    userType: 'student',
    teacher: undefined,
  } as unknown as TCleverPassportProfile

  beforeEach(() => {
    vi.resetAllMocks()
    mockedFedCredService.getFedCredForUser.mockResolvedValue({
      userId: STUDENT_ID,
      id: LINKED_STUDENT_PROFILE.id,
      issuer: LINKED_STUDENT_PROFILE.issuer,
    })
    mockedPendingRosterRepo.hasPendingRosterForCleverStudent.mockResolvedValue(
      true
    )
  })

  async function signInLinkedStudent(userData?: Record<string, unknown>) {
    const done = vi.fn()
    await handleSSOStrategy(
      { session: { sso: { userData } } } as unknown as Request,
      LINKED_STUDENT_PROFILE,
      done,
      {
        providerName: SsoProviderNames.CLEVER,
        isStudent: () => true,
        isTeacher: () => false,
      }
    )
    return done
  }

  test('claims any classes the student was rostered into while pending', async () => {
    await signInLinkedStudent()

    expect(
      mockedPendingRosterService.claimPendingCleverRoster
    ).toHaveBeenCalledWith(LINKED_STUDENT_PROFILE.id, STUDENT_ID)
  })

  test('skips the claim when the student has nothing pending', async () => {
    mockedPendingRosterRepo.hasPendingRosterForCleverStudent.mockResolvedValue(
      false
    )

    const done = await signInLinkedStudent()

    expect(
      mockedPendingRosterService.claimPendingCleverRoster
    ).not.toHaveBeenCalled()
    expect(done).toHaveBeenCalledWith(null, { id: STUDENT_ID })
  })

  test('still signs the student in when the claim fails', async () => {
    mockedPendingRosterService.claimPendingCleverRoster.mockRejectedValue(
      new Error('db down')
    )

    const done = await signInLinkedStudent()

    expect(done).toHaveBeenCalledWith(null, { id: STUDENT_ID })
    expect(mockedLogger.error).toHaveBeenCalledWith(
      'Failed to claim pending Clever roster for student.',
      expect.objectContaining({ userId: STUDENT_ID })
    )
  })
})

const PROVIDER_EMAIL = 'provider-owned@example.org'
const VICTIM_EMAIL = 'victim@example.org'
const NEW_STUDENT = buildNewUser()
const GOOGLE_ISSUER = 'https://accounts.google.com'
const GOOGLE_PROFILE: Profile = {
  provider: 'google',
  id: 'google-sub',
  displayName: 'Ada Lovelace',
  name: { givenName: 'Ada', familyName: 'Lovelace' },
  emails: [{ value: PROVIDER_EMAIL }],
}
const CLEVER_STUDENT_PROFILE = {
  id: 'clever-sub',
  issuer: 'https://clever.com',
  userType: 'student',
  name: { givenName: 'Ada', familyName: 'Lovelace' },
  emails: [{ value: PROVIDER_EMAIL }],
} as unknown as TCleverPassportProfile

// What the browser can put on the /auth/sso query: identity keys it must not control, and
// signup context the provider knows nothing about.
const SIGNUP_QUERY = {
  email: VICTIM_EMAIL,
  firstName: 'Mallory',
  lastName: 'Forged',
  issuer: 'https://forged.example',
  profileId: 'forged-sub',
  gradeLevel: '10th',
  studentPartnerOrgKey: 'partner-org',
}

async function signUpWithClever(profile: TCleverPassportProfile) {
  const done = vi.fn()
  await handleSSOStrategy(
    { session: { sso: { userData: SIGNUP_QUERY } } } as unknown as Request,
    profile,
    done,
    {
      providerName: SsoProviderNames.CLEVER,
      isStudent: () => true,
      isTeacher: () => false,
    }
  )
  return done
}

describe('SSO signup takes the account identity from the provider', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    mockedFedCredService.getFedCredForUser.mockResolvedValue(undefined)
    mockedUserCreationService.registerStudent.mockResolvedValue(NEW_STUDENT)
    // Only the query's email has an account, so a lookup by it would find and link that account.
    mockedUserRepo.getUserVerificationByEmail.mockImplementation(
      async (email: string) =>
        email === VICTIM_EMAIL
          ? {
              id: 'victim',
              email: VICTIM_EMAIL,
              emailVerified: true,
              phoneVerified: false,
              verified: true,
            }
          : undefined
    )
  })

  test('Clever: the provider owns the identity, the query only adds context', async () => {
    const done = await signUpWithClever(CLEVER_STUDENT_PROFILE)

    expect(mockedUserRepo.getUserVerificationByEmail.mock.calls).toEqual([
      [PROVIDER_EMAIL],
    ])
    expect(mockedUserCreationService.registerStudent).toHaveBeenCalledWith(
      expect.objectContaining({
        email: PROVIDER_EMAIL,
        firstName: 'Ada',
        lastName: 'Lovelace',
        gradeLevel: '10th',
        studentPartnerOrgKey: 'partner-org',
      }),
      {
        issuer: CLEVER_STUDENT_PROFILE.issuer,
        profileId: CLEVER_STUDENT_PROFILE.id,
      }
    )
    expect(done).toHaveBeenCalledWith(null, NEW_STUDENT)
  })

  test('Clever: with no provider email, collects one instead of using the query email', async () => {
    const done = await signUpWithClever({
      ...CLEVER_STUDENT_PROFILE,
      emails: [],
    } as unknown as TCleverPassportProfile)

    expect(mockedUserRepo.getUserVerificationByEmail).not.toHaveBeenCalled()
    expect(done).toHaveBeenCalledWith(null, false, {
      profileId: CLEVER_STUDENT_PROFILE.id,
      issuer: CLEVER_STUDENT_PROFILE.issuer,
      firstName: 'Ada',
      lastName: 'Lovelace',
    })
  })

  test('Google: the provider owns the identity, the query only adds context', async () => {
    const done = vi.fn()

    await passportRegisterUser(
      GOOGLE_PROFILE,
      GOOGLE_ISSUER,
      SsoProviderNames.GOOGLE,
      'student',
      SIGNUP_QUERY,
      done
    )

    expect(mockedUserRepo.getUserVerificationByEmail.mock.calls).toEqual([
      [PROVIDER_EMAIL],
    ])
    expect(mockedUserCreationService.registerStudent).toHaveBeenCalledWith(
      expect.objectContaining({
        email: PROVIDER_EMAIL,
        firstName: 'Ada',
        lastName: 'Lovelace',
        gradeLevel: '10th',
        studentPartnerOrgKey: 'partner-org',
      }),
      { issuer: GOOGLE_ISSUER, profileId: GOOGLE_PROFILE.id }
    )
    expect(done).toHaveBeenCalledWith(null, NEW_STUDENT)
  })
})

const CLEVER_GRADE = GRADES.TWELVETH
const FORM_GRADE = GRADES.EIGHTH
const STUDENT_ID = 'student-user-id'

const CLEVER_STUDENT_PROFILE_WITH_GRADE = {
  ...CLEVER_STUDENT_PROFILE,
  gradeLevel: CLEVER_GRADE,
} as TCleverPassportProfile

// ClassLink profiles never have a grade level.
const CLASSLINK_STUDENT_PROFILE = {
  ...CLEVER_STUDENT_PROFILE,
  issuer: 'https://launchpad.classlink.com',
} as TCleverPassportProfile

type SsoProviderName = SsoProviderNames.CLEVER | SsoProviderNames.CLASSLINK

// [which grade wins, provider, profile, sign-up form grade, expected grade]
const GRADE_SOURCES: [
  string, // which grade should be committed
  SsoProviderName,
  any,
  GRADES | undefined, // sign-up form grade
  GRADES | undefined, // expected grade
][] = [
  [
    "Clever's grade over the form's",
    SsoProviderNames.CLEVER,
    CLEVER_STUDENT_PROFILE_WITH_GRADE,
    FORM_GRADE,
    CLEVER_GRADE,
  ],
  [
    "Clever's grade when the form has none",
    SsoProviderNames.CLEVER,
    CLEVER_STUDENT_PROFILE_WITH_GRADE,
    undefined,
    CLEVER_GRADE,
  ],
  [
    "the form's grade when Clever has none",
    SsoProviderNames.CLEVER,
    CLEVER_STUDENT_PROFILE,
    FORM_GRADE,
    FORM_GRADE,
  ],
  [
    "the form's grade for ClassLink",
    SsoProviderNames.CLASSLINK,
    CLASSLINK_STUDENT_PROFILE,
    FORM_GRADE,
    FORM_GRADE,
  ],
  [
    'no grade when neither has one',
    SsoProviderNames.CLASSLINK,
    CLASSLINK_STUDENT_PROFILE,
    undefined,
    undefined,
  ],
]

async function studentSignInWithSso(
  providerName: SsoProviderName,
  profile: TCleverPassportProfile,
  userData?: { gradeLevel?: GRADES }
) {
  const done = vi.fn()
  await handleSSOStrategy(
    { session: { sso: { userData } } } as unknown as Request,
    profile,
    done,
    {
      providerName,
      isStudent: () => true,
      isTeacher: () => false,
    }
  )
  return done
}

describe('SSO student grade level', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  describe('registering a new student', () => {
    beforeEach(() => {
      mockedFedCredService.getFedCredForUser.mockResolvedValue(undefined)
      mockedUserRepo.getUserVerificationByEmail.mockResolvedValue(undefined)
      mockedUserCreationService.registerStudent.mockResolvedValue(NEW_STUDENT)
    })

    test.each(GRADE_SOURCES)(
      'uses %s',
      async (_description, providerName, profile, formGrade, expectedGrade) => {
        await studentSignInWithSso(providerName, profile, {
          gradeLevel: formGrade,
        })

        expect(mockedUserCreationService.registerStudent).toHaveBeenCalledTimes(
          1
        )
        expect(
          mockedUserCreationService.registerStudent.mock.calls[0][0].gradeLevel
        ).toBe(expectedGrade)
      }
    )

    test("passes Clever's grade along when collecting an email", async () => {
      const done = await studentSignInWithSso(
        SsoProviderNames.CLEVER,
        {
          ...CLEVER_STUDENT_PROFILE_WITH_GRADE,
          emails: [],
        } as TCleverPassportProfile,
        { gradeLevel: FORM_GRADE }
      )

      expect(mockedUserCreationService.registerStudent).not.toHaveBeenCalled()
      expect(done).toHaveBeenCalledWith(
        null,
        false,
        expect.objectContaining({ gradeLevel: CLEVER_GRADE })
      )
    })
  })

  describe('returning student', () => {
    beforeEach(() => {
      mockedFedCredService.getFedCredForUser.mockResolvedValue({
        userId: STUDENT_ID,
        id: CLEVER_STUDENT_PROFILE.id,
        issuer: CLEVER_STUDENT_PROFILE.issuer,
      })
      mockedPendingRosterRepo.hasPendingRosterForCleverStudent.mockResolvedValue(
        true
      )
    })

    test.each(GRADE_SOURCES)(
      'holds %s',
      async (_description, providerName, profile, formGrade, expectedGrade) => {
        const done = await studentSignInWithSso(providerName, profile, {
          gradeLevel: formGrade,
        })

        expect(mockedUserCreationService.registerStudent).not.toHaveBeenCalled()
        expect(mockedUserCreationService.upsertStudent).toHaveBeenCalledTimes(1)
        expect(
          mockedUserCreationService.upsertStudent.mock.calls[0][0]
        ).toEqual(expect.objectContaining({ userId: STUDENT_ID }))
        expect(
          mockedUserCreationService.upsertStudent.mock.calls[0][0].gradeLevel
        ).toBe(expectedGrade)
        expect(done).toHaveBeenCalledWith(null, { id: STUDENT_ID })
        // Only a Clever sign-in claims pending Clever classes.
        expect(
          mockedPendingRosterService.claimPendingCleverRoster
        ).toHaveBeenCalledTimes(
          providerName === SsoProviderNames.CLEVER ? 1 : 0
        )
      }
    )

    test('leaves the grade alone on a login with no sign-up data', async () => {
      const done = await studentSignInWithSso(
        SsoProviderNames.CLEVER,
        CLEVER_STUDENT_PROFILE_WITH_GRADE
      )

      expect(mockedUserCreationService.upsertStudent).not.toHaveBeenCalled()
      expect(done).toHaveBeenCalledWith(null, { id: STUDENT_ID })
    })
  })

  describe('student whose email matches an existing account', () => {
    beforeEach(() => {
      mockedFedCredService.getFedCredForUser.mockResolvedValue(undefined)
      mockedUserRepo.getUserVerificationByEmail.mockResolvedValue({
        id: STUDENT_ID,
        email: PROVIDER_EMAIL,
        emailVerified: true,
        phoneVerified: false,
        verified: true,
      })
    })

    test.each(GRADE_SOURCES)(
      'holds %s',
      async (_description, providerName, profile, formGrade, expectedGrade) => {
        const done = await studentSignInWithSso(providerName, profile, {
          gradeLevel: formGrade,
        })

        // Linking waits for the user to prove the account is theirs, so the
        // grade is kept on the hold and applied once they link.
        expect(mockedFedCredService.linkAccount).not.toHaveBeenCalled()
        expect(mockedUserCreationService.registerStudent).not.toHaveBeenCalled()
        expect(mockedUserCreationService.upsertStudent).not.toHaveBeenCalled()
        const [, user, info] = done.mock.calls[0]
        expect(user).toBe(false)
        expect(info.pendingLink.userId).toBe(STUDENT_ID)
        expect(info.pendingLink.studentData?.gradeLevel).toBe(expectedGrade)
      }
    )
  })
})

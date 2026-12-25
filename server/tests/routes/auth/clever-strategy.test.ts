import {
  describe,
  test,
  expect,
  beforeAll,
  afterAll,
  beforeEach,
  vi,
} from 'vitest'
import config from '../../../config'
import { overrideConfig } from '../../mocks/config'
import { GRADES } from '../../../constants'
import CleverStrategy, {
  TCleverPassportProfile,
} from '../../../router/auth/clever-strategy'
import * as CleverAPIService from '../../../services/CleverAPIService'

vi.mock(import('../../../services/CleverAPIService'), async () => ({
  ...(await vi.importActual('../../../services/CleverAPIService')),
  getUserProfile: vi.fn(),
  getTeacherClasses: vi.fn(),
  getTeacherStudents: vi.fn(),
}))
const mockedCleverAPIService = vi.mocked(CleverAPIService)

type CleverUserProfile = Awaited<
  ReturnType<typeof CleverAPIService.getUserProfile>
>

function buildCleverUser(roles: CleverUserProfile['roles']): CleverUserProfile {
  return {
    id: 'clever-user-id',
    created: new Date(),
    district: 'clever-district-id',
    last_modified: new Date(),
    name: { first: 'Happy', last: 'Halloween', middle: 'Boo' },
    roles,
  }
}

async function getProfile(
  user: CleverUserProfile
): Promise<TCleverPassportProfile | undefined> {
  mockedCleverAPIService.getUserProfile.mockResolvedValue(user)
  const strategy = new CleverStrategy({ callbackURL: 'callback' }, vi.fn())
  return new Promise((resolve, reject) => {
    strategy.userProfile('access-token', (err: unknown, profile: unknown) =>
      err
        ? reject(new Error('Clever profile failed', { cause: err }))
        : resolve(profile as TCleverPassportProfile)
    )
  })
}

beforeEach(() => {
  vi.resetAllMocks()
})

describe('CleverStrategy.userProfile', () => {
  let restoreConfig: () => void
  beforeAll(() => {
    restoreConfig = overrideConfig(config, {
      cleverClientId: 'clever-client-id',
      cleverClientSecret: 'clever-client-secret',
    })
  })
  afterAll(() => {
    restoreConfig()
  })

  test('sets the student grade level from Clever', async () => {
    const profile = await getProfile(
      buildCleverUser({ student: { grade: '9', school: '', schools: [] } })
    )
    expect(profile?.userType).toBe('student')
    expect(profile?.gradeLevel).toBe(GRADES.NINTH)
  })

  test('leaves the grade level unset when Clever has no usable grade', async () => {
    const profile = await getProfile(
      buildCleverUser({
        student: { grade: 'Kindergarten', school: '', schools: [] },
      })
    )

    expect(profile?.userType).toBe('student')
    expect(profile?.gradeLevel).toBeUndefined()
  })

  test('leaves the grade level unset for teachers', async () => {
    const profile = await getProfile(
      buildCleverUser({
        teacher: {
          credentials: { district_username: 'teacher' },
          school: '',
          schools: [],
          sis_id: 'sis-id',
          state_id: 'state-id',
          teacher_number: 'teacher-number',
          title: 'Teacher',
        },
      })
    )

    expect(profile?.userType).toBe('teacher')
    expect(profile?.gradeLevel).toBeUndefined()
  })
})

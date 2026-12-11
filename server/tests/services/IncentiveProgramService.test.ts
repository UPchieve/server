import { describe, test, expect, beforeEach, vi } from 'vitest'
import * as SessionRepo from '../../models/Session'
import * as UserService from '../../services/UserService'
import * as UserProductFlagsRepo from '../../models/UserProductFlags'
import QueueService from '../../services/QueueService'
import {
  isUserInIncentiveProgram,
  queueIncentiveProgramEnrollmentWelcomeJob,
  queueIncentiveInvitedToEnrollReminderJob,
  queueFallIncentiveSessionQualificationJob,
  getUserFallIncentiveData,
} from '../../services/IncentiveProgramService'
import {
  buildSession,
  buildUser,
  buildUserProductFlags,
} from '../mocks/generate'
import { getDbUlid } from '../../models/pgUtils'
import * as FeatureFlagsService from '../../services/FeatureFlagService'
import { hoursInMs } from '../../utils/time-utils'

vi.mock(import('../../services/UserService'))
vi.mock(import('../../models/Session'))
vi.mock(import('../../models/UserProductFlags'))
vi.mock(import('../../services/QueueService'))

const mockedUserService = vi.mocked(UserService)
const mockedUserProductFlagsRepo = vi.mocked(UserProductFlagsRepo)
const mockedFeatureFlagsService = vi.mocked(FeatureFlagsService)
const mockedSessionRepo = vi.mocked(SessionRepo)
const mockedQueueService = vi.mocked(QueueService)

describe('isUserInIncentiveProgram', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  test('Should return true if user is already enrolled in the incentive program', async () => {
    const userId = getDbUlid()
    mockedUserProductFlagsRepo.getUPFByUserId.mockResolvedValue(
      buildUserProductFlags({
        fallIncentiveEnrollmentAt: new Date(),
      })
    )

    const result = await isUserInIncentiveProgram(userId)
    expect(result).toEqual(true)
    expect(mockedUserProductFlagsRepo.getUPFByUserId).toHaveBeenCalledWith(
      userId
    )
  })

  test('Should return false if user is not enrolled in the incentive program', async () => {
    const userId = getDbUlid()
    mockedUserProductFlagsRepo.getUPFByUserId.mockResolvedValue(
      buildUserProductFlags({
        fallIncentiveEnrollmentAt: undefined,
      })
    )

    const result = await isUserInIncentiveProgram(userId)
    expect(result).toEqual(false)
    expect(mockedUserProductFlagsRepo.getUPFByUserId).toHaveBeenCalledWith(
      userId
    )
  })
})

describe('queueIncentiveProgramEnrollmentWelcomeJob', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  test('Should queue the EmailFallIncentiveEnrollmentWelcome job', async () => {
    const userId = getDbUlid()

    await queueIncentiveProgramEnrollmentWelcomeJob(userId)
    expect(mockedQueueService.add).toHaveBeenCalledWith(
      'EmailFallIncentiveEnrollmentWelcome',
      { delay: 0 },
      { userId }
    )
  })
})

describe('queueIncentiveInvitedToEnrollReminderJob', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  test('Should queue the EmailFallIncentiveInvitedToEnrollmentReminder job', async () => {
    const userId = getDbUlid()

    await queueIncentiveInvitedToEnrollReminderJob(userId)
    expect(mockedQueueService.add).toHaveBeenCalledWith(
      'EmailFallIncentiveInvitedToEnrollReminder',
      { delay: hoursInMs(12) },
      { userId }
    )
  })
})

describe('queueFallIncentiveSessionQualificationJob', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  test('Should not queue the EmailFallIncentiveSessionQualification job if not a matched session', async () => {
    const sessionId = getDbUlid()
    const studentId = getDbUlid()
    mockedSessionRepo.getSessionById.mockResolvedValue(
      buildSession({ studentId })
    )

    await queueFallIncentiveSessionQualificationJob(sessionId)
    expect(mockedSessionRepo.getSessionById).toHaveBeenCalledWith(sessionId)
    expect(mockedQueueService.add).not.toHaveBeenCalled()
  })

  test('Should queue the EmailFallIncentiveSessionQualification job with studentId', async () => {
    const sessionId = getDbUlid()
    const studentId = getDbUlid()
    mockedSessionRepo.getSessionById.mockResolvedValue(
      buildSession({ studentId, volunteerId: getDbUlid() })
    )

    await queueFallIncentiveSessionQualificationJob(sessionId)
    expect(mockedSessionRepo.getSessionById).toHaveBeenCalledWith(sessionId)
    expect(mockedQueueService.add).toHaveBeenCalledWith(
      'EmailFallIncentiveSessionQualification',
      { delay: 0 },
      { userId: studentId, sessionId }
    )
  })
})

describe('getUserFallIncentiveData', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  test('Should return undefined if no user is found', async () => {
    const user = buildUser()
    mockedUserService.getUserContactInfo.mockResolvedValueOnce(undefined)
    const result = await getUserFallIncentiveData(user.id, true)
    expect(result).toBeUndefined()
  })

  test('Should return undefined if no product flags are found', async () => {
    const user = buildUser()
    mockedUserService.getUserContactInfo.mockResolvedValueOnce(user)
    mockedUserProductFlagsRepo.getUPFByUserId.mockResolvedValueOnce(undefined)

    const result = await getUserFallIncentiveData(user.id, true)
    expect(result).toBeUndefined()
  })

  test('Should return undefined if no payload is found for the incentive feature flag', async () => {
    const user = buildUser()
    const productFlags = buildUserProductFlags()
    mockedUserService.getUserContactInfo.mockResolvedValueOnce(user)
    mockedUserProductFlagsRepo.getUPFByUserId.mockResolvedValueOnce(
      productFlags
    )
    mockedFeatureFlagsService.getFallIncentiveProgramPayload.mockResolvedValueOnce(
      null
    )

    const result = await getUserFallIncentiveData(user.id, true)
    expect(result).toBeUndefined()
  })

  test(`Should return undefined if enrollment flag does not match user's enrollment status`, async () => {
    const user = buildUser()
    const productFlags = buildUserProductFlags({
      fallIncentiveEnrollmentAt: undefined,
    })
    mockedUserService.getUserContactInfo.mockResolvedValueOnce(user)
    mockedUserProductFlagsRepo.getUPFByUserId.mockResolvedValueOnce(
      productFlags
    )
    mockedFeatureFlagsService.getFallIncentiveProgramPayload.mockResolvedValueOnce(
      {
        incentiveStartDate: new Date(),
        maxQualifiedSessionsPerWeek: 1,
        maxQualifiedSessionsPerUser: 10,
      }
    )

    const result = await getUserFallIncentiveData(user.id, true)
    expect(result).toBeUndefined()
  })

  test('Should return user, product flags, and incentive program data if everything matches', async () => {
    const user = buildUser()
    const productFlags = buildUserProductFlags({
      fallIncentiveEnrollmentAt: new Date(),
    })
    const incentivePayload = {
      incentiveStartDate: new Date(),
      maxQualifiedSessionsPerWeek: 1,
      maxQualifiedSessionsPerUser: 10,
    }

    mockedUserService.getUserContactInfo.mockResolvedValueOnce(user)
    mockedUserProductFlagsRepo.getUPFByUserId.mockResolvedValueOnce(
      productFlags
    )
    mockedFeatureFlagsService.getFallIncentiveProgramPayload.mockResolvedValueOnce(
      incentivePayload
    )

    const result = await getUserFallIncentiveData(user.id, true)
    expect(result).toEqual({
      user,
      productFlags,
      incentivePayload,
    })
  })
})

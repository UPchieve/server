import { describe, test, expect, beforeEach, vi } from 'vitest'
import emailFallIncentiveEnrollmentWelcome, {
  EmailFallIncentiveEnrollmentWelcomeJobData,
} from '../../../worker/jobs/student-emails/emailFallIncentiveEnrollmentWelcome'
import * as MailService from '../../../services/MailService'
import * as UserService from '../../../services/UserService'
import { Job } from 'bull'
import { getDbUlid } from '../../../models/pgUtils'
import { buildUser } from '../../mocks/generate'
import logger from '../../../logger'

vi.mock(import('../../../services/MailService'))
vi.mock(import('../../../logger'))
vi.mock(import('../../../services/UserService'))

const mockedUserService = vi.mocked(UserService)
const mockedMailService = vi.mocked(MailService)

describe('EmailFallIncentiveEnrollmentWelcome', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  test('Should do nothing if there is no user', async () => {
    mockedUserService.getUserContactInfo.mockResolvedValueOnce(undefined)
    const jobData: Job<EmailFallIncentiveEnrollmentWelcomeJobData> = {
      name: 'EmailFallIncentiveEnrollmentWelcome',
      data: {
        userId: getDbUlid(),
      },
    } as Job<EmailFallIncentiveEnrollmentWelcomeJobData>

    await emailFallIncentiveEnrollmentWelcome(jobData)
    expect(
      MailService.sendFallIncentiveEnrollmentWelcomeEmail
    ).not.toHaveBeenCalled()
  })

  test('Should send email', async () => {
    const user = buildUser()
    mockedUserService.getUserContactInfo.mockResolvedValueOnce(user)
    mockedMailService.sendFallIncentiveEnrollmentWelcomeEmail.mockResolvedValueOnce(
      undefined
    )
    const jobData: Job<EmailFallIncentiveEnrollmentWelcomeJobData> = {
      name: 'EmailFallIncentiveEnrollmentWelcome',
      data: {
        userId: user.id,
      },
    } as Job<EmailFallIncentiveEnrollmentWelcomeJobData>

    await emailFallIncentiveEnrollmentWelcome(jobData)
    expect(
      MailService.sendFallIncentiveEnrollmentWelcomeEmail
    ).toHaveBeenCalledWith(user.email, user.firstName)
    expect(logger.info).toHaveBeenCalledWith(
      `Sent EmailFallIncentiveEnrollmentWelcome to student ${user.id}`
    )
  })

  test('Should catch error when sending email', async () => {
    const user = buildUser()
    mockedUserService.getUserContactInfo.mockResolvedValueOnce(user)
    const error = 'Failed to send email'
    mockedMailService.sendFallIncentiveEnrollmentWelcomeEmail.mockRejectedValueOnce(
      error
    )
    const jobData: Job<EmailFallIncentiveEnrollmentWelcomeJobData> = {
      name: 'EmailFallIncentiveEnrollmentWelcome',
      data: {
        userId: user.id,
      },
    } as Job<EmailFallIncentiveEnrollmentWelcomeJobData>

    await expect(async () => {
      await emailFallIncentiveEnrollmentWelcome(jobData)
    }).rejects.toThrow(
      `Failed to send EmailFallIncentiveEnrollmentWelcome to student ${user.id}: ${error}`
    )

    expect(
      MailService.sendFallIncentiveEnrollmentWelcomeEmail
    ).toHaveBeenCalled()
  })
})

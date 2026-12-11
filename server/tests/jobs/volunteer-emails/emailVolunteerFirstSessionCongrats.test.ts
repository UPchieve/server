import { describe, test, expect, beforeEach, vi } from 'vitest'
import { Job } from 'bull'
import { buildVolunteer } from '../../mocks/generate'
import config from '../../../config'
import { getUuid, Uuid } from '../../../models/pgUtils'
import { getVolunteerForEmailFirstSession } from '../../../models/Session'
import * as MailService from '../../../services/MailService'
import { createEmailNotification } from '../../../services/NotificationService'
import { hasUserBeenSentEmail } from '../../../services/NotificationService'
import logger from '../../../logger'
import emailVolunteerFirstSessionCongrats from '../../../worker/jobs/volunteer-emails/emailVolunteerFirstSessionCongrats'
import { asString } from '../../../utils/type-utils'

vi.mock(import('../../../models/Session'))
vi.mock(import('../../../services/NotificationService'))
vi.mock(import('../../../services/MailService'))
vi.mock(import('../../../logger'))

const mockedGetVolunteerForEmailFirstSession = vi.mocked(
  getVolunteerForEmailFirstSession
)
const mockedHasUserBeenSentEmail = vi.mocked(hasUserBeenSentEmail)
const mockedCreateEmailNotification = vi.mocked(createEmailNotification)
const mockedSendVolunteerFirstSessionCongrats = vi.mocked(
  MailService.sendVolunteerFirstSessionCongrats
)

describe(`EmailVolunteerFirstSessionCongrats`, () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  test('Should exit early if no volunteer is found', async () => {
    const sessionId = getUuid()
    mockedGetVolunteerForEmailFirstSession.mockResolvedValueOnce(undefined)

    const job = {
      data: { sessionId },
      name: 'EmailVolunteerFirstSessionCongrats',
    } as Job<{ sessionId: string }>
    await emailVolunteerFirstSessionCongrats(job)

    expect(mockedGetVolunteerForEmailFirstSession).toHaveBeenCalledWith(
      asString(sessionId)
    )
    expect(mockedSendVolunteerFirstSessionCongrats).not.toHaveBeenCalled()
    expect(mockedCreateEmailNotification).not.toHaveBeenCalled()
  })

  test('Should exit if volunteer has already received email', async () => {
    const volunteer = buildVolunteer()
    const sessionId = getUuid()
    mockedGetVolunteerForEmailFirstSession.mockResolvedValueOnce(volunteer)
    mockedHasUserBeenSentEmail.mockResolvedValueOnce(true)

    const job = {
      data: { sessionId },
      name: 'EmailVolunteerFirstSessionCongrats',
    } as Job<{ sessionId: string }>
    await emailVolunteerFirstSessionCongrats(job)

    expect(mockedHasUserBeenSentEmail).toHaveBeenCalledWith({
      userId: volunteer.id,
      emailTemplateId: config.sendgrid.volunteerFirstSessionCongratsTemplate,
    })
    expect(logger.info).toHaveBeenCalledWith(
      `Volunteer ${volunteer.id} has already received EmailVolunteerFirstSessionCongrats`
    )
    expect(mockedSendVolunteerFirstSessionCongrats).not.toHaveBeenCalled()
    expect(mockedCreateEmailNotification).not.toHaveBeenCalled()
  })

  test(`Should send EmailVolunteerFirstSessionCongrats`, async () => {
    const volunteer = buildVolunteer()
    const sessionId = getUuid()
    mockedGetVolunteerForEmailFirstSession.mockResolvedValueOnce(volunteer)
    mockedHasUserBeenSentEmail.mockResolvedValueOnce(false)
    mockedSendVolunteerFirstSessionCongrats.mockResolvedValueOnce(undefined)
    mockedCreateEmailNotification.mockResolvedValueOnce(undefined)

    const job = {
      data: { sessionId },
      name: 'EmailVolunteerFirstSessionCongrats',
    } as Job<{ sessionId: string }>
    await emailVolunteerFirstSessionCongrats(job)

    expect(mockedSendVolunteerFirstSessionCongrats).toHaveBeenCalledWith(
      volunteer.email,
      volunteer.firstName
    )
    expect(mockedCreateEmailNotification).toHaveBeenCalledWith({
      userId: volunteer.id,
      emailTemplateId: config.sendgrid.volunteerFirstSessionCongratsTemplate,
    })
    expect(logger.info).toHaveBeenCalledWith(
      `Sent EmailVolunteerFirstSessionCongrats to volunteer ${volunteer.id}`
    )
  })

  test('Should throw error if email sending fails', async () => {
    const volunteer = buildVolunteer()
    const sessionId = getUuid()
    mockedGetVolunteerForEmailFirstSession.mockResolvedValueOnce(volunteer)
    mockedHasUserBeenSentEmail.mockResolvedValueOnce(false)
    const errorMessage = 'Send failed'
    mockedSendVolunteerFirstSessionCongrats.mockRejectedValueOnce(
      new Error(errorMessage)
    )

    const job = {
      data: { sessionId },
      name: 'EmailVolunteerFirstSessionCongrats',
    } as Job<{ sessionId: string }>
    await expect(emailVolunteerFirstSessionCongrats(job)).rejects.toThrow(
      `Failed to send EmailVolunteerFirstSessionCongrats to volunteer ${volunteer.id}: Error: ${errorMessage}`
    )
  })
})

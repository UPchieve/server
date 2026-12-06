import { describe, test, expect, beforeEach, vi } from 'vitest'
import { Job } from 'bull'
import { buildStudent } from '../../mocks/generate'
import config from '../../../config'
import { getUuid, Uuid } from '../../../models/pgUtils'
import { getStudentForEmailFirstSession } from '../../../models/Session'
import * as MailService from '../../../services/MailService'
import { createEmailNotification } from '../../../models/Notification'
import { hasUserBeenSentEmail } from '../../../services/NotificationService'
import logger from '../../../logger'
import emailStudentFirstSessionCongrats from '../../../worker/jobs/student-emails/emailStudentFirstSessionCongrats'

vi.mock(import('../../../models/Session'))
vi.mock(import('../../../models/Notification'))
vi.mock(import('../../../services/NotificationService'))
vi.mock(import('../../../services/MailService'))
vi.mock(import('../../../logger'))

const mockedGetStudentForEmailFirstSession = vi.mocked(
  getStudentForEmailFirstSession
)
const mockedHasUserBeenSentEmail = vi.mocked(hasUserBeenSentEmail)
const mockedCreateEmailNotification = vi.mocked(createEmailNotification)
const mockedSendStudentFirstSessionCongrats = vi.mocked(
  MailService.sendStudentFirstSessionCongrats
)

describe(`EmailStudentFirstSessionCongrats`, () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  test('Should exit early if no student is found', async () => {
    const sessionId = getUuid()
    mockedGetStudentForEmailFirstSession.mockResolvedValueOnce(undefined)

    const job = {
      data: { sessionId },
      name: 'EmailStudentFirstSessionCongrats',
    } as Job<{ sessionId: string }>
    await emailStudentFirstSessionCongrats(job)

    expect(mockedGetStudentForEmailFirstSession).toHaveBeenCalledWith(sessionId)
    expect(mockedSendStudentFirstSessionCongrats).not.toHaveBeenCalled()
    expect(mockedCreateEmailNotification).not.toHaveBeenCalled()
  })

  test('Should exit if student has already received email', async () => {
    const student = buildStudent()
    const sessionId = getUuid()
    mockedGetStudentForEmailFirstSession.mockResolvedValueOnce(student)
    mockedHasUserBeenSentEmail.mockResolvedValueOnce(true)

    const job = {
      data: { sessionId },
      name: 'EmailStudentFirstSessionCongrats',
    } as Job<{ sessionId: string }>
    await emailStudentFirstSessionCongrats(job)

    expect(mockedHasUserBeenSentEmail).toHaveBeenCalledWith({
      userId: student.id,
      emailTemplateId: config.sendgrid.studentFirstSessionCongratsTemplate,
    })
    expect(logger.info).toHaveBeenCalledWith(
      `Student ${student.id} has already received ${job.name}`
    )
    expect(mockedSendStudentFirstSessionCongrats).not.toHaveBeenCalled()
    expect(mockedCreateEmailNotification).not.toHaveBeenCalled()
  })

  test(`Should send EmailStudentFirstSessionCongrats`, async () => {
    const student = buildStudent()
    const sessionId = getUuid()
    mockedGetStudentForEmailFirstSession.mockResolvedValueOnce(student)
    mockedHasUserBeenSentEmail.mockResolvedValueOnce(false)
    mockedSendStudentFirstSessionCongrats.mockResolvedValueOnce(undefined)
    mockedCreateEmailNotification.mockResolvedValueOnce(undefined)

    const job = {
      data: { sessionId },
      name: 'EmailStudentFirstSessionCongrats',
    } as Job<{ sessionId: string }>
    await emailStudentFirstSessionCongrats(job)

    expect(mockedSendStudentFirstSessionCongrats).toHaveBeenCalledWith(
      student.email,
      student.firstName
    )
    expect(mockedCreateEmailNotification).toHaveBeenCalledWith({
      userId: student.id,
      emailTemplateId: config.sendgrid.studentFirstSessionCongratsTemplate,
    })
    expect(logger.info).toHaveBeenCalledWith(
      `Sent ${job.name} to student ${student.id}`
    )
  })

  test('Should throw error if email sending fails', async () => {
    const student = buildStudent()
    const sessionId = getUuid()
    mockedGetStudentForEmailFirstSession.mockResolvedValueOnce(student)
    mockedHasUserBeenSentEmail.mockResolvedValueOnce(false)
    const errorMessage = 'Send failed'
    mockedSendStudentFirstSessionCongrats.mockRejectedValueOnce(
      new Error(errorMessage)
    )

    const job = {
      data: { sessionId },
      name: 'EmailStudentFirstSessionCongrats',
    } as Job<{ sessionId: string }>

    await expect(emailStudentFirstSessionCongrats(job)).rejects.toThrow(
      `Failed to send ${job.name} to student ${student.id}: Error: ${errorMessage}`
    )
  })
})

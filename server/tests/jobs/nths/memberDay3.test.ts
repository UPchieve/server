import { beforeEach, describe, expect, test, vi } from 'vitest'
import config from '../../../config'
import * as groups from '../../../models/NTHSGroups'
import * as mail from '../../../services/MailService'
import * as notifications from '../../../services/NotificationService'
import memberDay3 from '../../../worker/jobs/nths/memberDay3'

vi.mock(import('../../../models/NTHSGroups'))
vi.mock(import('../../../services/MailService'))
vi.mock(import('../../../services/NotificationService'))

beforeEach(() => {
  vi.resetAllMocks()
  vi.mocked(groups.getNthsChapterImpact).mockResolvedValue({
    hasOfficialStatus: false,
    schoolYearToDate: { membersTutoring: 2 },
  } as Awaited<ReturnType<typeof groups.getNthsChapterImpact>>)
})

describe('NTHS member day 3', () => {
  test('sends each recipient their chapter name and records the template', async () => {
    vi.mocked(groups.getMemberDay3Recipients).mockResolvedValue([
      {
        userId: '00000000-0000-0000-0000-000000000001',
        email: 'member@example.com',
        chapterName: 'Example Chapter',
        groupId: '00000000-0000-0000-0000-000000000003',
        firstName: 'Taylor',
        onboarded: true,
      },
    ])
    await memberDay3()
    expect(mail.sendNthsMemberDay3Email).toHaveBeenCalledWith(
      'member@example.com',
      {
        chapter_name: 'Example Chapter',
        firstName: 'Taylor',
        onboarded: true,
        tutorsNeeded: 1,
      }
    )
    expect(notifications.createEmailNotification).toHaveBeenCalledWith({
      userId: '00000000-0000-0000-0000-000000000001',
      emailTemplateId: config.sendgrid.nthsMemberDay3,
    })
  })

  test('continues after a send failure without recording it', async () => {
    vi.mocked(groups.getMemberDay3Recipients).mockResolvedValue([
      {
        userId: '00000000-0000-0000-0000-000000000001',
        email: 'first@example.com',
        chapterName: 'Chapter',
        groupId: '00000000-0000-0000-0000-000000000003',
        firstName: undefined,
        onboarded: false,
      },
      {
        userId: '00000000-0000-0000-0000-000000000002',
        email: 'second@example.com',
        chapterName: 'Chapter',
        groupId: '00000000-0000-0000-0000-000000000003',
        firstName: undefined,
        onboarded: false,
      },
    ])
    vi.mocked(mail.sendNthsMemberDay3Email).mockRejectedValueOnce(
      new Error('failed')
    )
    await expect(memberDay3()).rejects.toThrow('1 members')
    expect(notifications.createEmailNotification).toHaveBeenCalledTimes(1)
    expect(mail.sendNthsMemberDay3Email).toHaveBeenLastCalledWith(
      'second@example.com',
      {
        chapter_name: 'Chapter',
        firstName: 'there',
        onboarded: false,
        tutorsNeeded: 1,
      }
    )
    expect(groups.getNthsChapterImpact).toHaveBeenCalledTimes(1)
    expect(notifications.createEmailNotification).toHaveBeenCalledWith({
      userId: '00000000-0000-0000-0000-000000000002',
      emailTemplateId: config.sendgrid.nthsMemberDay3,
    })
  })
})

import { describe, test, expect, beforeEach, vi } from 'vitest'
import sgMail from '@sendgrid/mail'
import config from '../../config'
import {
  sendNTHSCampaignEmail,
  sendNTHSCandidateApplicationApproved,
  sendNTHSChapterImpactPathOfficialStatusNotification,
  NTHSCampaignEmailRecipient,
} from '../../services/MailService'
import {
  NTHS_CAMPAIGN_EMAILS,
  NTHSCampaignEmail,
} from '../../constants/nths-campaign'

vi.mock<{
  default: Pick<typeof sgMail, 'setApiKey' | 'send'>
}>(import('@sendgrid/mail'), () => ({
  __esModule: true,
  default: {
    setApiKey: vi.fn(),
    send: vi.fn(),
  },
}))

vi.mock(import('../../utils/emailDomain-utils'), async () => ({
  ...(await vi.importActual('../../utils/emailDomain-utils')),
  isBlockedEmailDomain: vi.fn().mockResolvedValue(false),
}))

vi.mock(import('../../utils/environments'), async () => ({
  ...(await vi.importActual('../../utils/environments')),
  isDevEnvironment: () => false,
  isE2eEnvironment: () => false,
}))

const mockedSend = vi.mocked(sgMail.send)
const unsubscribeSettings = {
  asm: { groupId: 35636 },
  trackingSettings: { subscriptionTracking: { enable: false } },
}

beforeEach(() => {
  mockedSend.mockReset()
})

describe('sendNTHSCampaignEmail', () => {
  test.each(NTHS_CAMPAIGN_EMAILS)(
    'uses the configured template for %s',
    async (email) => {
      const recipient = {
        to: 'president@example.com',
        dynamicData: { firstName: 'Taylor' },
      } as NTHSCampaignEmailRecipient<NTHSCampaignEmail>

      await sendNTHSCampaignEmail(email, [recipient])

      expect(mockedSend).toHaveBeenCalledWith(
        [
          expect.objectContaining({
            to: recipient.to,
            templateId: config.sendgrid.nthsCandidateEngagment[email],
            dynamic_template_data: recipient.dynamicData,
            ...unsubscribeSettings,
          }),
        ],
        true
      )
    }
  )
})

test('application approval uses the NTHS Admin unsubscribe group', async () => {
  await sendNTHSCandidateApplicationApproved([
    {
      email: 'president@example.com',
      firstName: 'Taylor',
      launchDate: 'June 1',
    },
  ])

  expect(mockedSend).toHaveBeenCalledWith(
    [expect.objectContaining(unsubscribeSettings)],
    true
  )
})

test('impact path official notification uses the NTHS Admin unsubscribe group', async () => {
  await sendNTHSChapterImpactPathOfficialStatusNotification(
    [{ email: 'president@example.com', firstName: 'Taylor' }],
    'Chapter',
    3
  )

  expect(mockedSend).toHaveBeenCalledWith(
    expect.objectContaining(unsubscribeSettings)
  )
})

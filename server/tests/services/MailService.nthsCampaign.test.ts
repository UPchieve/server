import { describe, test, expect, beforeEach, vi } from 'vitest'
import sgMail from '@sendgrid/mail'
import config from '../../config'
import {
  sendNTHSCampaignEmail,
  NTHSCampaignEmailRecipient,
} from '../../services/MailService'
import {
  NTHS_CAMPAIGN_EMAILS,
  NTHSCampaignEmail,
} from '../../constants/nths-campaign'

vi.mock(import('@sendgrid/mail'), () => ({
  default: {
    setApiKey: vi.fn(),
    send: vi.fn(),
  },
}))

vi.mock(import('../../utils/emailDomain-utils'), async (importOriginal) => ({
  ...(await importOriginal()),
  isBlockedEmailDomain: vi.fn().mockResolvedValue(false),
}))

vi.mock(import('../../utils/environments'), async (importOriginal) => ({
  ...(await importOriginal()),
  isDevEnvironment: () => false,
  isE2eEnvironment: () => false,
}))

const mockedSend = vi.mocked(sgMail.send)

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
          }),
        ],
        true
      )
    }
  )
})

import { expect, test, vi } from 'vitest'
import sgMail from '@sendgrid/mail'
import config from '../../config'
import { sendNTHSMemberWelcomeEmail } from '../../services/MailService'

vi.mock<{ default: Pick<typeof sgMail, 'setApiKey' | 'send'> }>(
  import('@sendgrid/mail'),
  () => ({
    default: { setApiKey: vi.fn(), send: vi.fn() },
  })
)
vi.mock(import('../../utils/emailDomain-utils'), async () => ({
  ...(await vi.importActual('../../utils/emailDomain-utils')),
  isBlockedEmailDomain: vi.fn().mockResolvedValue(false),
}))
vi.mock(import('../../utils/environments'), async () => ({
  ...(await vi.importActual('../../utils/environments')),
  isDevEnvironment: () => false,
  isE2eEnvironment: () => false,
}))

test('sends the NTHS welcome template with its personalized fields', async () => {
  await sendNTHSMemberWelcomeEmail(
    'member@example.com',
    'Alex',
    'Maple Chapter',
    'Jordan'
  )

  expect(sgMail.send).toHaveBeenCalledWith(
    expect.objectContaining({
      to: 'member@example.com',
      from: { email: config.mail.senders.nths, name: 'UPchieve' },
      templateId: config.sendgrid.nthsMemberWelcomeTemplate,
      dynamic_template_data: {
        firstName: 'Alex',
        chapter_name: 'Maple Chapter',
        president_first_name: 'Jordan',
      },
    })
  )
})

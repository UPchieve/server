import {
  describe,
  test,
  expect,
  beforeAll,
  beforeEach,
  afterAll,
  vi,
} from 'vitest'
import { Job } from 'bull'
import moment from 'moment'
import { getDbUlid } from '../../../models/pgUtils'
import { updateVolunteerSentInactive30DayEmail } from '../../../models/Volunteer'
import {
  getInactiveVolunteers,
  VolunteerContactInfo,
} from '../../../models/Volunteer/queries'
import * as MailService from '../../../services/MailService'
import emailVolunteerInactive from '../../../worker/jobs/volunteer-emails/emailVolunteerInactive'

vi.mock(import('../../../models/Volunteer'))
vi.mock(import('../../../models/Volunteer/queries'))
vi.mock(import('../../../models/Availability'))
vi.mock(import('../../../services/MailService'))
vi.mock(import('../../../logger'))

const mockedGetInactiveVolunteers = vi.mocked(getInactiveVolunteers)
const mockedMailService = vi.mocked(MailService)

const job = { name: 'EmailVolunteerInactive' } as Job<undefined>

function buildContact(): VolunteerContactInfo {
  const id = getDbUlid()
  return { id, email: `${id}@example.com`, firstName: 'Ada', lastName: 'L' }
}

beforeAll(() => {
  vi.useFakeTimers({
    now: moment().utc().month('December').date(1).toDate(),
    toFake: [
      'Date',
      'hrtime',
      'performance',
      'clearImmediate',
      'setInterval',
      'clearInterval',
      'clearTimeout',
    ],
  })
})

afterAll(() => {
  vi.useRealTimers()
})

beforeEach(() => {
  vi.clearAllMocks()
})

describe('emailVolunteerInactive', () => {
  test('sends each group its email by address and first name', async () => {
    const [thirty, sixty, ninety] = [
      buildContact(),
      buildContact(),
      buildContact(),
    ]
    mockedGetInactiveVolunteers.mockResolvedValueOnce({
      inactiveThirtyDays: [thirty],
      inactiveSixtyDays: [sixty],
      inactiveNinetyDays: [ninety],
    })

    await emailVolunteerInactive(job)

    expect(
      mockedMailService.sendVolunteerInactiveThirtyDays
    ).toHaveBeenCalledWith(thirty.email, thirty.firstName)
    expect(
      mockedMailService.sendVolunteerInactiveSixtyDays
    ).toHaveBeenCalledWith(sixty.email, sixty.firstName)
    expect(
      mockedMailService.sendVolunteerInactiveNinetyDays
    ).toHaveBeenCalledWith(ninety.email, ninety.firstName)
  })

  test('still emails the rest of a group when one send fails', async () => {
    const failing = buildContact()
    const next = buildContact()
    mockedGetInactiveVolunteers.mockResolvedValueOnce({
      inactiveThirtyDays: [failing, next],
      inactiveSixtyDays: [],
      inactiveNinetyDays: [],
    })
    mockedMailService.sendVolunteerInactiveThirtyDays.mockRejectedValueOnce(
      new Error('send failed')
    )

    await expect(emailVolunteerInactive(job)).rejects.toThrow(failing.id)

    expect(
      mockedMailService.sendVolunteerInactiveThirtyDays
    ).toHaveBeenCalledWith(next.email, next.firstName)
    expect(updateVolunteerSentInactive30DayEmail).toHaveBeenCalledTimes(1)
    expect(updateVolunteerSentInactive30DayEmail).toHaveBeenCalledWith(next.id)
  })

  test('names the failed volunteers of every group in one error', async () => {
    const [thirty, sixty, ninety] = [
      buildContact(),
      buildContact(),
      buildContact(),
    ]
    mockedGetInactiveVolunteers.mockResolvedValueOnce({
      inactiveThirtyDays: [thirty],
      inactiveSixtyDays: [sixty],
      inactiveNinetyDays: [ninety],
    })
    mockedMailService.sendVolunteerInactiveThirtyDays.mockRejectedValueOnce(
      new Error('first')
    )
    mockedMailService.sendVolunteerInactiveSixtyDays.mockRejectedValueOnce(
      new Error('second')
    )
    mockedMailService.sendVolunteerInactiveNinetyDays.mockRejectedValueOnce(
      new Error('third')
    )

    await expect(emailVolunteerInactive(job)).rejects.toThrow(
      new Error(
        'Failed to send inactivity emails: ' +
          `EmailVolunteerInactiveThirtyDays to volunteer ${thirty.id}: Error: first,` +
          `EmailVolunteerInactiveSixtyDays to volunteer ${sixty.id}: Error: second,` +
          `EmailVolunteerInactiveNinetyDays to volunteer ${ninety.id}: Error: third`
      )
    )
  })
})

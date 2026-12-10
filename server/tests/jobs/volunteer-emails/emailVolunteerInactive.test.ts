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

jest.mock('../../../models/Volunteer')
jest.mock('../../../models/Volunteer/queries')
jest.mock('../../../models/Availability')
jest.mock('../../../services/MailService')
jest.mock('../../../logger')

const mockedGetInactiveVolunteers = jest.mocked(getInactiveVolunteers)
const mockedMailService = jest.mocked(MailService)

const job = { name: 'EmailVolunteerInactive' } as Job<undefined>

function buildContact(): VolunteerContactInfo {
  const id = getDbUlid()
  return { id, email: `${id}@example.com`, firstName: 'Ada', lastName: 'L' }
}

beforeAll(() => {
  jest.useFakeTimers({
    now: moment().utc().month('December').date(1).toDate(),
    doNotFake: ['nextTick', 'queueMicrotask', 'setImmediate', 'setTimeout'],
  })
})

afterAll(() => {
  jest.useRealTimers()
})

beforeEach(() => {
  jest.clearAllMocks()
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
})

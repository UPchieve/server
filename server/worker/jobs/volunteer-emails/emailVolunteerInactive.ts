import { Job } from 'bull'
import moment from 'moment'
import 'moment-timezone'
import logger from '../../../logger'
import {
  VolunteerContactInfo,
  updateVolunteerSentInactive30DayEmail,
  updateVolunteerSentInactive60DayEmail,
  updateVolunteerSentInactive90DayEmail,
} from '../../../models/Volunteer'
import {
  clearAvailabilityForVolunteer,
  saveCurrentAvailabilityAsHistory,
} from '../../../models/Availability'
import * as MailService from '../../../services/MailService'
import { getInactiveVolunteers } from '../../../models/Volunteer/queries'
import { BLACKOUT_PERIOD_START, BLACKOUT_PERIOD_END } from '../../../constants'

enum InactiveGroup {
  inactiveThirtyDays = 'inactiveThirtyDays',
  inactiveSixtyDays = 'inactiveSixtyDays',
  inactiveNinetyDays = 'inactiveNinetyDays',
}

async function sendEmailToInactiveVolunteers(
  volunteers: VolunteerContactInfo[],
  currentJob: string,
  mailHandler: (email: string, firstName: string) => Promise<void>,
  group: InactiveGroup
) {
  const errors: string[] = []
  for (const volunteer of volunteers) {
    const { email, firstName, id } = volunteer
    try {
      await mailHandler(email, firstName)
      if (group === InactiveGroup.inactiveThirtyDays)
        await updateVolunteerSentInactive30DayEmail(id)
      if (group === InactiveGroup.inactiveSixtyDays)
        await updateVolunteerSentInactive60DayEmail(id)
      if (group === InactiveGroup.inactiveNinetyDays) {
        await updateVolunteerSentInactive90DayEmail(id)
        await saveCurrentAvailabilityAsHistory(id)
        await clearAvailabilityForVolunteer(id)
      }
      logger.info(`Sent ${currentJob} to volunteer ${id}`)
    } catch (error) {
      errors.push(`${currentJob} to volunteer ${id}: ${error}`)
    }
  }
  if (errors.length) {
    throw errors
  }
}

function getStartOfDayFromDaysAgo(asOf: Date, daysAgo: number): Date {
  return moment(asOf).utc().subtract(daysAgo, 'days').startOf('day').toDate()
}

function getEndOfDayFromDaysAgo(asOf: Date, daysAgo: number): Date {
  return moment(asOf).utc().subtract(daysAgo, 'days').endOf('day').toDate()
}

export async function sendInactivityEmails(
  asOf: Date,
  jobName: string
): Promise<void> {
  const blackoutPeriodStart = BLACKOUT_PERIOD_START.getTime()
  const blackoutPeriodEnd = BLACKOUT_PERIOD_END.getTime()

  const todaysDate = asOf.getTime()
  if (todaysDate >= blackoutPeriodStart && todaysDate <= blackoutPeriodEnd) {
    logger.info(
      `Skipping ${jobName} because today's date, ${new Date(
        todaysDate
      ).toISOString()}, is within the blackout period: ${new Date(
        blackoutPeriodStart
      ).toISOString()} - ${new Date(blackoutPeriodEnd).toISOString()}`
    )
    return
  }

  const thirtyDaysAgoStartOfDay = getStartOfDayFromDaysAgo(asOf, 30)
  const thirtyDaysAgoEndOfDay = getEndOfDayFromDaysAgo(asOf, 30)
  const sixtyDaysAgoStartOfDay = getStartOfDayFromDaysAgo(asOf, 60)
  const sixtyDaysAgoEndOfDay = getEndOfDayFromDaysAgo(asOf, 60)
  const ninetyDaysAgoStartOfDay = getStartOfDayFromDaysAgo(asOf, 90)
  const ninetyDaysAgoEndOfDay = getEndOfDayFromDaysAgo(asOf, 90)

  const volunteers = await getInactiveVolunteers(
    thirtyDaysAgoStartOfDay,
    thirtyDaysAgoEndOfDay,
    sixtyDaysAgoStartOfDay,
    sixtyDaysAgoEndOfDay,
    ninetyDaysAgoStartOfDay,
    ninetyDaysAgoEndOfDay
  )

  if (volunteers) {
    const { inactiveThirtyDays, inactiveSixtyDays, inactiveNinetyDays } =
      volunteers
    const errors = []
    try {
      await sendEmailToInactiveVolunteers(
        inactiveThirtyDays,
        'EmailVolunteerInactiveThirtyDays',
        MailService.sendVolunteerInactiveThirtyDays,
        InactiveGroup.inactiveThirtyDays
      )
    } catch (error) {
      if (Array.isArray(error)) errors.push(...error)
    }
    try {
      await sendEmailToInactiveVolunteers(
        inactiveSixtyDays,
        'EmailVolunteerInactiveSixtyDays',
        MailService.sendVolunteerInactiveSixtyDays,
        InactiveGroup.inactiveSixtyDays
      )
    } catch (error) {
      if (Array.isArray(error)) errors.push(...error)
    }
    try {
      await sendEmailToInactiveVolunteers(
        inactiveNinetyDays,
        'EmailVolunteerInactiveNinetyDays',
        MailService.sendVolunteerInactiveNinetyDays,
        InactiveGroup.inactiveNinetyDays
      )
    } catch (error) {
      if (Array.isArray(error)) errors.push(...error)
    }
    if (errors.length) {
      throw new Error(`Failed to send inactivity emails: ${errors}`)
    }
  }
}

export default async (job: Job<undefined>): Promise<void> => {
  await sendInactivityEmails(new Date(), job.name)
}

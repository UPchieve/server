import _ from 'lodash'
import moment from 'moment-timezone'
import type { AvailabilitySharingDecision } from '@upchieve/api-contracts/vocabulary/calendar'
import * as cache from '../cache'
import { DAYS, HOURS } from '../constants'
import type { Uuid } from '../types/shared'
import {
  type Availability,
  AvailabilityDay,
  AvailabilityHistory,
  getAvailabilityDay,
  getAvailabilityForVolunteer,
  getAvailabilityHistoryForDatesByVolunteerId,
  getLegacyAvailabilityHistoryForDatesByVolunteerId,
} from '../models/Availability'
import { Ulid } from '../models/pgUtils'
import { InputError } from '../models/Errors'
import { getVolunteerContactInfoById } from '../models/Volunteer'
import countAvailabilitySelected from '../utils/count-availability-selected'
import {
  isCoachAvailabilityStudentEnabled,
  isDirectMessagesEnabled,
  isStudentRequestSpecificVolunteerSessionsEnabled,
} from './FeatureFlagService'

export type PastCoachAvailability = {
  windows: { start: string; end: string }[]
}

export function getElapsedAvailabilityForDay(day: AvailabilityDay): number {
  let elapsedAvailability = 0
  const availableTimes = Object.values(day)
  for (const time of availableTimes) {
    if (time) elapsedAvailability++
  }
  return elapsedAvailability
}

export async function getElapsedAvailabilityForTelecomReport(
  volunteerId: Ulid,
  fromDate: Date,
  toDate: Date
): Promise<AvailabilityHistory[]> {
  const startShifted = moment(fromDate)
    .utc()
    .add(1, 'day')
    .startOf('day')
    .toDate()
  const endShifted = moment(toDate).utc().add(1, 'day').endOf('day').toDate()
  const historyDocs = await getAvailabilityHistoryForDatesByVolunteerId(
    volunteerId,
    startShifted,
    endShifted
  )
  const legacyDocs = await getLegacyAvailabilityHistoryForDatesByVolunteerId(
    volunteerId,
    startShifted,
    endShifted
  )

  return historyDocs.concat(legacyDocs)
}

/**
 *
 *
 * Why the +1 day shift on `fromDate` and `toDate`:
 *
 * Our daily cron job, updateElapsedAvailability, writes a snapshot with `recorded_at` = "today"
 * that represents yesterday's availability. For a Monday to Sunday date range that means:
 *   - Tuesday's earliest snapshot is Monday's availability
 *   - Wednesday's earliest snapshot is Tuesday's availability
 *   - ...
 *   - The Monday after the range holds Sunday’s availability
 *
 * Easiest way to line that up:
 *   1. query snapshots in [fromDate + 1 day .. toDate + 1 day]
 *   2. for each UTC day, take the earliest snapshot and credit it to the previous weekday
 *
 * That keeps this weekly calculation consistent with what the daily cron job does
 * and makes sure Sunday is included. Without the +1 shift, a Monday through Sunday input
 * would actually capture Sunday through Saturday
 *
 * TODO: Make this calculation simpler. A couple of options to consider:
 * - Add a small rollup table where we write daily elapsed availability hours earned and for which date
 * - Add a calculated_for date column to the availabilities_histories table
 *
 * That way we can just sum weekly totals without worrying about day shifts
 *
 *
 */
export async function getTotalElapsedAvailabilityForDateRange(
  volunteerId: Ulid,
  fromDate: Date,
  toDate: Date
): Promise<number> {
  const startShifted = moment(fromDate)
    .utc()
    .add(1, 'day')
    .startOf('day')
    .toDate()
  const endShifted = moment(toDate).utc().add(1, 'day').endOf('day').toDate()

  const historyDocs = await getAvailabilityHistoryForDatesByVolunteerId(
    volunteerId,
    startShifted,
    endShifted
  )
  const legacyDocs = await getLegacyAvailabilityHistoryForDatesByVolunteerId(
    volunteerId,
    startShifted,
    endShifted
  )

  const allDocs = historyDocs.concat(legacyDocs)
  const bySnapshotDate = _.groupBy(allDocs, (doc) =>
    moment(doc.recordedAt).utc().startOf('day').format('YYYY-MM-DD')
  )
  let totalElapsedAvailability = 0

  for (const date in bySnapshotDate) {
    // earliest snapshot of that day
    const doc = bySnapshotDate[date].sort((a, b) =>
      a.recordedAt > b.recordedAt ? 1 : -1
    )[0]
    const prevDayOfWeek = getAvailabilityDay(
      moment(doc.recordedAt).utc().subtract(1, 'day').day()
    )
    totalElapsedAvailability += getElapsedAvailabilityForDay(
      doc.availability[prevDayOfWeek]
    )
  }

  return totalElapsedAvailability
}

const AVAILABILITY_SHARING_COACHES =
  'COACH_AVAILABILITY_EXPERIMENT_SHARING_COACHES'
const AVAILABILITY_SHARING_PROMPT_PREFIX =
  'COACH_AVAILABILITY_EXPERIMENT_PROMPT_HANDLED:'

function isSharingAvailability(
  coachId: Uuid,
  sharingCoaches: string[],
  hasHandledSharingPrompt: boolean
) {
  return sharingCoaches.includes(coachId) || !hasHandledSharingPrompt
}

export async function getAvailabilitySharingPreference(coachId: Uuid) {
  const [hours, sharingCoaches, hasHandledSharingPrompt] = await Promise.all([
    getAvailabilityForVolunteer(coachId),
    cache.smembers(AVAILABILITY_SHARING_COACHES),
    cache.exists(AVAILABILITY_SHARING_PROMPT_PREFIX + coachId),
  ])
  return {
    hasHours: countAvailabilitySelected(hours) > 0,
    sharing: isSharingAvailability(
      coachId,
      sharingCoaches,
      hasHandledSharingPrompt
    ),
    hasHandledSharingPrompt,
  }
}

export async function updateAvailabilitySharingPreference(
  coachId: Uuid,
  decision: AvailabilitySharingDecision
) {
  if (decision === 'share') {
    const hours = await getAvailabilityForVolunteer(coachId)
    if (!countAvailabilitySelected(hours)) {
      throw new InputError('Save availability hours before sharing them.')
    }
    await cache.sadd(AVAILABILITY_SHARING_COACHES, coachId)
  } else if (decision === 'keep_private') {
    await cache.removeFromSet(AVAILABILITY_SHARING_COACHES, coachId)
  }

  await cache.save(AVAILABILITY_SHARING_PROMPT_PREFIX + coachId, 'true')
}

// Only pass coaches from the student’s session history
export async function getSharedAvailabilityForPastCoaches(
  studentId: Uuid,
  pastCoachIds: Uuid[]
): Promise<Map<Uuid, PastCoachAvailability>> {
  const availability = new Map<Uuid, PastCoachAvailability>()
  if (!pastCoachIds.length) {
    return availability
  }

  const sharingCoaches = await cache.smembers(AVAILABILITY_SHARING_COACHES)
  const isSharing = await Promise.all(
    pastCoachIds.map(async (id) =>
      isSharingAvailability(
        id,
        sharingCoaches,
        await cache.exists(AVAILABILITY_SHARING_PROMPT_PREFIX + id)
      )
    )
  )
  const sharingCoachIds = pastCoachIds.filter((_, i) => isSharing[i])
  if (!sharingCoachIds.length) {
    return availability
  }

  const isAvailabilitySharingEnabled =
    await isCoachAvailabilityStudentEnabled(studentId)
  if (!isAvailabilitySharingEnabled) {
    return availability
  }

  const [canMessage, canRequestCoach] = await Promise.all([
    isDirectMessagesEnabled(studentId),
    isStudentRequestSpecificVolunteerSessionsEnabled(studentId),
  ])
  if (!canMessage && !canRequestCoach) {
    return availability
  }

  const now = new Date()
  await Promise.all(
    sharingCoachIds.map(async (userId) => {
      const coach = await getVolunteerContactInfoById(userId, {
        banned: false,
        deactivated: false,
      })
      if (!coach) return

      const hours = await getAvailabilityForVolunteer(userId)
      const windows = getUpcomingAvailabilityWindows(hours, now)
      if (windows.length) {
        availability.set(userId, { windows })
      }
    })
  )
  return availability
}

function getUpcomingAvailabilityWindows(hours: Availability, from: Date) {
  const now = moment(from).tz('America/New_York')
  const windows: { start: string; end: string }[] = []
  // Saved hours are in Eastern time
  const today = now.clone().startOf('day')
  const weekFromNow = now.clone().add(7, 'days')
  for (let offset = 0; offset <= 7; offset++) {
    const day = today.clone().add(offset, 'days')
    const schedule = hours[DAYS[day.day()]]
    let startHour: number | undefined
    // Include midnight so we can close a slot that ends there
    for (let hour = 0; hour <= HOURS.length; hour++) {
      if (hour < HOURS.length && schedule[HOURS[hour]]) {
        startHour ??= hour
        continue
      }
      if (startHour === undefined) {
        continue
      }

      const start = day.clone().hour(startHour)
      const end = day.clone().hour(hour)
      startHour = undefined
      if (
        end.isAfter(now) &&
        end.isAfter(start) &&
        start.isBefore(weekFromNow)
      ) {
        windows.push({ start: start.toISOString(), end: end.toISOString() })
      }
    }
  }
  return windows
}

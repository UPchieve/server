import { updateSchedule } from '../../controllers/CalendarCtrl'
import { resError } from '../res-error'
import { resSuccess } from '../res-success'
import { InputError } from '../../models/Errors'
import type { Router, Response } from 'express'
import { extractUser } from '../extract-user'
import type {
  AvailabilitySharingDecision,
  SaveCalendarResponse,
} from '@upchieve/api-contracts/calendar'
import {
  getAvailabilitySharingPreference,
  updateAvailabilitySharingPreference,
} from '../../services/AvailabilityService'
import { isCoachAvailabilitySharingPromptEnabled } from '../../services/FeatureFlagService'
import { asEnum } from '../../utils/type-utils'

const asAvailabilitySharingDecision = asEnum<AvailabilitySharingDecision>([
  'share',
  'keep_private',
  'dismissed',
] satisfies AvailabilitySharingDecision[])

export function routeCalendar(router: Router): void {
  router.post(
    '/calendar/save',
    async function (req, res: Response<SaveCalendarResponse>) {
      try {
        const user = extractUser(req)
        if (!req.body.hasOwnProperty('availability'))
          throw new InputError('No availability object specified')
        await updateSchedule({
          ...req.body,
          user: user,
          ip: req.ip,
        })
        res.json({
          msg: 'Schedule saved',
        })
      } catch (err) {
        resError(res, err)
      }
    }
  )

  router.get('/calendar/availability-sharing', async (req, res) => {
    try {
      const user = extractUser(req)
      const preference = await getAvailabilitySharingPreference(user.id)
      const isSharingPromptEnabled =
        await isCoachAvailabilitySharingPromptEnabled(user.id)
      const canOptIn = preference.hasHours && isSharingPromptEnabled
      resSuccess(res, { ...preference, canOptIn })
    } catch (error) {
      return resError(res, error)
    }
  })

  router.post('/calendar/availability-sharing', async (req, res) => {
    try {
      const user = extractUser(req)
      const decision = asAvailabilitySharingDecision(req.body?.decision)
      await updateAvailabilitySharingPreference(user.id, decision)
      resSuccess(res, {})
    } catch (error) {
      return resError(res, error)
    }
  })
}

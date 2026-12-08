import { Router, Response } from 'express'
import * as SessionService from '../../services/SessionService'
import { resError } from '../res-error'
import { extractUser } from '../extract-user'
import type {
  VolunteerStatsResponse,
  WaitTimeHeatMapResponse,
} from '@upchieve/api-contracts/stats'
import * as RealtimeStatsService from '../../services/RealtimeStatsService'
import { authPassport } from '../../utils/auth-utils'

export function routes(router: Router) {
  router.get(
    '/stats/volunteer/heatmap',
    authPassport.isVolunteer,
    async function (req, res: Response<WaitTimeHeatMapResponse>) {
      try {
        const user = extractUser(req)
        const heatMap = await SessionService.getWaitTimeHeatMap(user)
        res.json({ heatMap })
      } catch (error) {
        resError(res, error as Error)
      }
    }
  )

  router.get(
    '/stats/volunteer',
    authPassport.isVolunteer,
    async function (req, res: Response<VolunteerStatsResponse>) {
      try {
        const stats = await RealtimeStatsService.getVolunteerFacingStats()
        res.json({ ...stats })
      } catch (error) {
        resError(res, error)
      }
    }
  )
}

import type { Router, Response } from 'express'
import * as UserProductFlagsRepo from '../../models/UserProductFlags/queries'
import { extractUser } from '../extract-user'
import { resError } from '../res-error'
import * as UserProductFlagsService from '../../services/UserProductFlagsService'
import * as IncentiveProgramService from '../../services/IncentiveProgramService'
import { asOptional, asString } from '../../utils/type-utils'
import { toUserProductFlagsPublic } from '../../contracts/product-flags.mappers'
import type {
  FallIncentiveEnrollmentResponse,
  ImpactStudyEnrollmentResponse,
  ShareInfoModalDismissedResponse,
  UserProductFlagsResponse,
} from '@upchieve/api-contracts/product-flags'

export interface TwilioError extends Error {
  message: string
  status: number
}
export function routeProductFlags(router: Router) {
  router.route('/product-flags').get(async function (
    req,
    res: Response<UserProductFlagsResponse>
  ) {
    try {
      const user = extractUser(req)
      const flags = await UserProductFlagsRepo.getUPFByUserId(user.id)
      res.json({ flags: flags ? toUserProductFlagsPublic(flags) : undefined })
    } catch (err) {
      resError(res, err)
    }
  })

  router
    .route('/product-flags/fall-incentive-enrollment/enroll')
    .post(async function (req, res: Response<FallIncentiveEnrollmentResponse>) {
      const user = extractUser(req)
      const proxyEmail = asOptional(asString)(req.body.proxyEmail)
      try {
        const fallIncentiveEnrollmentAt =
          await UserProductFlagsService.incentiveProgramEnrollmentEnroll(
            user.id,
            proxyEmail
          )
        res.json({
          fallIncentiveEnrollmentAt: fallIncentiveEnrollmentAt.toISOString(),
        })
      } catch (err) {
        resError(res, err)
      }
    })

  router
    .route('/product-flags/fall-incentive-enrollment/denied')
    .post(async function (req, res: Response<void>) {
      const user = extractUser(req)
      try {
        await IncentiveProgramService.queueIncentiveInvitedToEnrollReminderJob(
          user.id
        )
        res.sendStatus(200)
      } catch (err) {
        resError(res, err)
      }
    })

  router
    .route('/product-flags/share-info-modal-dismissed')
    .post(async function (req, res: Response<ShareInfoModalDismissedResponse>) {
      try {
        const user = extractUser(req)
        const dismissedAt =
          await UserProductFlagsRepo.setShareInfoModalDismissedAt(user.id)
        res.json({ shareInfoModalDismissedAt: dismissedAt.toISOString() })
      } catch (err) {
        resError(res, err)
      }
    })

  router.route('/product-flags/impact-study-campaigns').post(async function (
    req,
    res: Response<ImpactStudyEnrollmentResponse>
  ) {
    try {
      const user = extractUser(req)
      const impactStudyEnrollmentAt =
        await UserProductFlagsService.saveImpactStudyCampaign(
          user.id,
          UserProductFlagsService.asImpactStudyCampaignData(req.body.campaign)
        )
      res.json({
        impactStudyEnrollmentAt: impactStudyEnrollmentAt?.toISOString(),
      })
    } catch (err) {
      resError(res, err)
    }
  })
}

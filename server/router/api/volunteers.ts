import moment from 'moment'
import config from '../../config'
import * as VolunteersCtrl from '../../controllers/VolunteersCtrl'
import * as VolunteerService from '../../services/VolunteerService'
import * as PresenceService from '../../services/PresenceService'
import * as SessionOfferService from '../../services/SessionOfferService'
import { authPassport } from '../../utils/auth-utils'
import * as cache from '../../cache'
import type { Response, Router } from 'express'
import { asNumber, asOptional, asString, asUuid } from '../../utils/type-utils'
import { resError } from '../res-error'
import {
  toCheckInPublic,
  toJoinQueuePublic,
  toPastStudentPublic,
  toVolunteerToReviewPublic,
} from '../../contracts/volunteers.mappers'
import type {
  AggregateAvailabitiesResponse,
  CheckInToQueueResponse,
  GetQueueStatusResponse,
  JoinQueueResultPublic,
  LastHoursUpdatedResponse,
  PastStudentsResponse,
  VolunteerPresenceResponse,
  VolunteersToReviewResponse,
} from '@upchieve/api-contracts/volunteers'
import type { ErrorResponse } from '@upchieve/api-contracts/shared'
import { extractUser } from '../extract-user'

export function routeVolunteers(router: Router): void {
  router.get(
    '/volunteers/availability/:certifiedSubject',
    authPassport.isAdmin,
    async function (req, res: Response<AggregateAvailabitiesResponse>) {
      try {
        const certifiedSubject = asString(req.params.certifiedSubject)
        const aggAvailabilities =
          await VolunteersCtrl.getVolunteersAvailability(certifiedSubject)
        res.json({
          msg: 'Users retreived from database',
          aggAvailabilities: aggAvailabilities,
        })
      } catch (err) {
        resError(res, err)
      }
    }
  )

  router.get(
    '/volunteers/review',
    authPassport.isAdmin,
    async function (
      req,
      res: Response<VolunteersToReviewResponse | ErrorResponse>
    ) {
      try {
        const { page } = req.query
        const pageNum = page ? asNumber(page) : 1
        const { volunteers, isLastPage } =
          await VolunteerService.getVolunteersToReview(pageNum)
        res.json({
          volunteers: volunteers.map(toVolunteerToReviewPublic),
          isLastPage,
        })
      } catch (error) {
        res.status(500).json({
          err: 'There was an error retrieving the pending volunteers.',
        })
      }
    }
  )

  router.post(
    '/volunteers/review/:id',
    authPassport.isAdmin,
    async function (req, res: Response<void | ErrorResponse>) {
      try {
        const volunteerId = asString(req.params.id)
        const { photoIdStatus } = req.body
        await VolunteerService.updatePendingVolunteerStatus(
          volunteerId,
          asString(photoIdStatus).toLowerCase()
        )
        res.sendStatus(200)
      } catch (error) {
        res.status(500).json({ err: (error as Error).message })
      }
    }
  )

  router.get(
    '/volunteers/hours-last-updated',
    async function (
      req,
      res: Response<LastHoursUpdatedResponse | ErrorResponse>
    ) {
      try {
        const cacheValue = await cache.get(
          config.cacheKeys.updateTotalVolunteerHoursLastRun
        )
        const lastUpdated = moment(cacheValue).format('M/DD/YYYY')
        res.json({ lastUpdated })
      } catch (error) {
        if (error instanceof cache.KeyNotFoundError) {
          res.status(409)
        } else {
          res.status(500)
        }
        res.json({ err: (error as Error).message })
      }
    }
  )

  // TODO: Looks like this ff is turned off - remove?
  router.get(
    '/volunteers/presence',
    async function (req, res: Response<VolunteerPresenceResponse>) {
      try {
        const presenceBySubject = await VolunteerService.getSubjectPresence()
        res.json({ presenceBySubject })
      } catch (err) {
        resError(res, err)
      }
    }
  )

  router.get(
    '/volunteers/past-students',
    async function (req, res: Response<PastStudentsResponse>) {
      try {
        const user = extractUser(req)
        const pastStudents =
          await VolunteerService.getPastStudentsByVolunteerId(user.id)
        res.json({ pastStudents: pastStudents.map(toPastStudentPublic) })
      } catch (error) {
        resError(res, error)
      }
    }
  )

  router.post(
    '/volunteers/queue/join',
    authPassport.isVolunteer,
    async function (req, res: Response<JoinQueueResultPublic>) {
      try {
        const { id: userId, roleContext } = extractUser(req)
        const clientUUID = asOptional(asUuid)(req.body?.clientUUID)
        if (clientUUID) {
          await PresenceService.trackActivity({
            userId,
            clientUUID,
            ipAddress: req.ip,
            role: roleContext.activeRole,
          })
        }
        const joinedAt = await SessionOfferService.joinQueue(userId)
        res.json(toJoinQueuePublic({ joinedAt }))
      } catch (err) {
        resError(res, err)
      }
    }
  )

  router.post('/volunteers/queue/leave', async function (req, res) {
    try {
      const userId = extractUser(req).id
      await SessionOfferService.leaveQueue(userId, 'manually exited queue')
      res.status(201).send()
    } catch (err) {
      resError(res, err)
    }
  })

  router.post(
    '/volunteers/queue/check-in',
    async function (req, res: Response<CheckInToQueueResponse>) {
      try {
        const userId = extractUser(req).id
        const checkedIn = await SessionOfferService.checkIn(userId)
        res.json({ checkedIn })
      } catch (err) {
        resError(res, err)
      }
    }
  )

  router.get(
    '/volunteers/queue',
    async function (req, res: Response<GetQueueStatusResponse>) {
      try {
        const userId = extractUser(req).id
        const [inQueueSince, checkIn] = await Promise.all([
          SessionOfferService.getInQueueSince(userId),
          SessionOfferService.getCheckIn(userId),
        ])
        res.json({
          isInQueue: inQueueSince !== null,
          inQueueSince: inQueueSince?.toISOString() ?? null,
          checkIn: toCheckInPublic(checkIn),
        })
      } catch (err) {
        resError(res, err)
      }
    }
  )
}

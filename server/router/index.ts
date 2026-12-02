import { Express, Response } from 'express'
import config from '../config'
import logger from '../logger'
import * as ContactFormRouter from './contact'
import * as AuthRouter from './auth'
import * as ApiRouter from './api'
import * as ApiPublicRouter from './api-public'
import * as EligibilityRouter from './eligibility'
import * as WhiteboardRouter from './whiteboard'
import * as MobileRouter from './mobile'
import * as ReferenceRouter from './reference'
import * as ReferralRouter from './referral'
import * as SubjectsRouter from './subjects'
import * as TwimlRouter from './twiml'
import { Server } from 'socket.io'
import { v4 as uuidv4 } from 'uuid'
import { getAllFlagsForId } from '../services/FeatureFlagService'
import { extractUserIfExists } from './extract-user'
import { getPersonPropertiesForAnalytics } from '../services/AnalyticsService'
import { toAnalyticPersonPropertiesPublic } from '../contracts/analytics.mappers'
import type { FeatureFlagResponse } from '@upchieve/api-contracts/api-public'

export default function (app: Express, io: Server) {
  logger.info('initializing server routing')

  WhiteboardRouter.routes(app)
  AuthRouter.routes(app)
  ApiRouter.routes(app, io)
  ApiPublicRouter.routes(app)
  EligibilityRouter.routes(app)
  TwimlRouter.routes(app)
  ContactFormRouter.routes(app)
  MobileRouter.routes(app)
  ReferenceRouter.routes(app)
  ReferralRouter.routes(app)
  SubjectsRouter.routes(app)

  app.get('/healthz', function (_req, res) {
    res.status(200).json({ version: config.version })
  })

  app.get(
    '/api-public/feature-flags',
    async function (req, res: Response<FeatureFlagResponse>) {
      const user = extractUserIfExists(req)
      const phCookie = req.cookies[`ph_${config.posthogToken}_posthog`]
      const distinctId =
        user?.id ?? (phCookie ? JSON.parse(phCookie).distinct_id : uuidv4())
      const isIdentifiedID = !!user?.id
      try {
        const analyticsProperties = await getPersonPropertiesForAnalytics(
          user?.id
        )
        const personProperties =
          toAnalyticPersonPropertiesPublic(analyticsProperties)
        const flags: {
          featureFlags: Record<string, boolean | string>
          featureFlagPayloads: Record<string, unknown>
        } = await getAllFlagsForId(distinctId, personProperties)
        res
          .status(200)
          .json({ id: distinctId, ...flags, personProperties, isIdentifiedID })
      } catch (e) {
        logger.error('Failed to bootstrap feature flags', {
          err: e,
          userId: distinctId,
        })
        res.status(200).json({ id: distinctId, isIdentifiedID })
      }
    }
  )
}

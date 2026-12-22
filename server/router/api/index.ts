import { Express, Response, Router } from 'express'
import expressWs from 'express-ws'
import { Server } from 'socket.io'
import { authPassport } from '../../utils/auth-utils'
import { addLastActivity } from '../../middleware/add-last-activity'
import { addUserAction } from '../../middleware/add-user-action'
import { routeVolunteers } from './volunteers'
import { routeVerify } from './verify'
import { routeSession } from './session'
import { routeSessionTranslations } from './session-translations'
import { routeCalendar } from './calendar'
import { routeSockets } from './sockets'
import { routeModeration } from './moderate'
import { routePushToken } from './push-token'
import { routeReports } from './reports'
import { routeSurvey } from './survey'
import { routes as routeStats } from './stats'
import { routeTraining } from './training'
import { routeUser } from './user'
import { routeProductFlags } from './product-flags'
import { routeStudents } from './students'
import { routeDirectMessages } from './direct-messages'
import { routeSubjects } from './subjects'
import { routeProgressReports } from './progress-reports'
import { routeTeachers } from './teachers'
import { routeAdmin } from './admin'
import { sendReferralProgramEmail } from '../../services/MailService'
import { getUserReferralLink } from '../../models/User'
import config from '../../config'
import { routeVoiceMessages } from './voice-messages'
import { routeTutorBot } from './tutor-bot'
import { routeAssignments } from './assignments'
import { routeRewards } from './rewards'
import { sendTextMessage } from '../../clients/twilio'
import { asString } from '../../utils/type-utils'
import { routeNTHSGroups } from './nths-groups'
import { routeNTHSApplication } from './nths-application'
import { routeTotp } from './totp'
import { routeEssayReviews } from './essay-reviews'
import type { SendReferralLinkResponse } from '@upchieve/api-contracts/referral'

export function routes(app: Express, io: Server): void {
  const router: expressWs.Router = Router()

  routeVolunteers(router)
  routeTeachers(router)
  routeUser(router)
  routeVerify(router)
  routeSession(router)
  routeSessionTranslations(router)
  routeVoiceMessages(router)
  routeCalendar(router)
  routeTraining(router)
  routeSockets(io)
  routeModeration(router)
  routePushToken(router)
  routeReports(router)
  routeSurvey(router)
  routeStats(router)
  routeProductFlags(router)
  routeStudents(router)
  routeDirectMessages(router)
  routeSubjects(router)
  routeProgressReports(router)
  routeAdmin(router)
  routeTutorBot(router)
  routeAssignments(router)
  routeRewards(router)
  routeNTHSGroups(router)
  routeNTHSApplication(router)
  routeTotp(router)
  routeEssayReviews(router)

  router.post(
    '/send-referral-email',
    async function (req, res: Response<SendReferralLinkResponse>) {
      try {
        if (!req.user) {
          res.json({ success: false })
          return
        }
        const user = await getUserReferralLink(req.user.id)
        if (!user) {
          res.json({ success: false })
          return
        }

        const referralLink = `https://${config.client.host}/referral/${user.referralCode}`
        await sendReferralProgramEmail(user.email, user.firstName, referralLink)

        res.json({ success: true })
      } catch {
        res.json({ success: false })
      }
    }
  )

  router.post(
    '/send-referral-text',
    async function (req, res: Response<SendReferralLinkResponse>) {
      try {
        if (!req.user) {
          res.json({ success: false })
          return
        }

        const user = await getUserReferralLink(req.user.id)
        if (!user) {
          res.json({ success: false })
          return
        }

        const referralLink = `https://${config.client.host}/referral/${user.referralCode}`
        const phoneNumber = asString(req.body.phoneNumber)
        const message = `Hey! Want to change lives in your spare time? ✨
        ${user.firstName} is volunteering online at UPchieve to tutor students at low-income schools and thought you'd enjoy it, too! 🍎
        💬 It's all chat & audio based and you can tutor as little or as much as you want. (Plus earn volunteer hours!)
        Sign up today to start making an impact! ${referralLink}`

        await sendTextMessage(phoneNumber, message)
        res.json({ success: true })
      } catch {
        res.json({ success: false })
      }
    }
  )

  app.use(addLastActivity)
  app.use(addUserAction)
  app.use('/api', authPassport.isAuthenticated, router)
}

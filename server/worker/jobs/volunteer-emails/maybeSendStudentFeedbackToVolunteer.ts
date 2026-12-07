import { Job } from 'bull'
import {
  classifyFeedback,
  getStudentFeedbackForSession,
} from '../../../services/SurveyService'
import { asUlid } from '../../../utils/type-utils'
import { Uuid } from '../../../models/pgUtils'
import { getUserReferralLink } from '../../../models/User/index'
import { getSessionById } from '../../../models/Session/index'
import config from '../../../config'
import { sendPositiveStudentFeedbackEmailToVolunteer } from '../../../services/MailService'

type JobData = {
  sessionId: Uuid
}

export default async (job: Job<JobData>): Promise<void> => {
  const { data, name } = job
  const sessionId = asUlid(data.sessionId)
  try {
    const studentFeedbackForVolunteer =
      await getStudentFeedbackForSession(sessionId)

    const classifiedFeedback = classifyFeedback(studentFeedbackForVolunteer)
    const goalAchieved = studentFeedbackForVolunteer?.goalScore === 5

    if (classifiedFeedback.isPositive || goalAchieved) {
      const session = await getSessionById(sessionId)

      const volunteer = await getUserReferralLink(asUlid(session.volunteerId))

      if (!session.volunteerId || !volunteer)
        throw Error(`no volunteer found for session: ${sessionId}`)

      const student = await getUserReferralLink(asUlid(session.studentId))
      const referralLink = `https://${config.client.host}/referral/${volunteer?.referralCode}`

      if (!student) throw Error(`no student found for session: ${sessionId}`)

      const emailArgs = {
        email: volunteer.email,
        firstName: volunteer.firstName,
        referralLink,
        studentFirstName: student.firstName,
        subject: session.subjectDisplayName,
        ...classifiedFeedback.feedback,
        goalAchieved,
      }

      await sendPositiveStudentFeedbackEmailToVolunteer(emailArgs)
    }
  } catch (error) {
    throw new Error(
      `JOB: ${name} - Failed to email volunteer for session id ${sessionId}: ${error}`
    )
  }
}

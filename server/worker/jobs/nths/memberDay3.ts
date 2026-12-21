import config from '../../../config'
import logger from '../../../logger'
import { getMemberDay3Recipients } from '../../../models/NTHSGroups'
import { sendNthsMemberDay3Email } from '../../../services/MailService'
import { createEmailNotification } from '../../../services/NotificationService'
import { getNthsChapterImpact } from '../../../models/NTHSGroups'
import { CHAPTER_GOALS } from '../../../services/NTHSGroupsService'
import { schoolYearFor } from '../../../utils/school-year'

export default async function memberDay3(): Promise<void> {
  const recipients = await getMemberDay3Recipients()
  const failures: string[] = []
  const schoolYear = schoolYearFor(new Date())
  const impactByGroup = new Map<
    string,
    Awaited<ReturnType<typeof getNthsChapterImpact>>
  >()
  for (const recipient of recipients) {
    try {
      let impact = impactByGroup.get(recipient.groupId)
      if (!impact) {
        impact = await getNthsChapterImpact(
          recipient.groupId,
          schoolYear.startsAt,
          schoolYear.endsAt
        )
        impactByGroup.set(recipient.groupId, impact)
      }
      await sendNthsMemberDay3Email(recipient.email, {
        chapter_name: recipient.chapterName,
        firstName: recipient.firstName || 'there',
        onboarded: recipient.onboarded,
        tutorsNeeded: impact.hasOfficialStatus
          ? 0
          : Math.max(
              0,
              CHAPTER_GOALS.membersTutoring -
                impact.schoolYearToDate.membersTutoring
            ),
      })
      await createEmailNotification({
        userId: recipient.userId,
        emailTemplateId: config.sendgrid.nthsMemberDay3,
      })
    } catch (err) {
      logger.error('NTHS member day 3 email failed', {
        userId: recipient.userId,
        err,
      })
      failures.push(recipient.userId)
    }
  }
  if (failures.length)
    throw new Error(
      `NTHS member day 3 email failed for ${failures.length} members`
    )
}

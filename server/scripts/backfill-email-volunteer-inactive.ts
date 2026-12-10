import { Job } from 'bull'
import { asString } from '../utils/type-utils'
import { sendInactivityEmails } from '../worker/jobs/volunteer-emails/emailVolunteerInactive'

type BackfillEmailVolunteersInactiveData = {
  startDate: string
}

export default async function BackfillEmailVolunteerInactive(
  job: Job<BackfillEmailVolunteersInactiveData>
): Promise<void> {
  await sendInactivityEmails(new Date(asString(job.data.startDate)), job.name)
}

import config from '../config'
import { Ulid } from '../models/pgUtils'
import sgMail from '@sendgrid/mail'
import axios from 'axios'
import { capitalize } from 'lodash'
import formatMultiWordSubject from '../utils/format-multi-word-subject'
import {
  SESSION_REPORT_REASON,
  USER_BAN_REASONS,
  TRAINING,
  USER_BAN_TYPES,
} from '../constants'
import * as UserRolesService from '../services/UserRolesService'
import { getUserToCreateSendGridContact } from '../models/User'
import { VolunteerContactInfo, UnsentReference } from '../models/Volunteer'
import { getFullVolunteerPartnerOrgByKey } from '../models/VolunteerPartnerOrg'
import { getFullStudentPartnerOrgByKey } from '../models/StudentPartnerOrg'
import { getUPFByUserId } from '../models/UserProductFlags'
import { buildAppLink } from '../utils/link-builders'
import { isDevEnvironment, isE2eEnvironment } from '../utils/environments'
import {
  getEmailDomain,
  isBlockedEmailDomain,
} from '../utils/emailDomain-utils'
import logger from '../logger'
import { getNthsUserAttributes } from './NTHSUserAttributesService'
import {
  NTHSCampaignEmail,
  NTHSCampaignMergeFieldsByEmail,
} from '../constants/nths-campaign'
import type { Uuid } from '../types/shared'

sgMail.setApiKey(config.sendgrid.apiKey)

const options = {
  headers: {
    Authorization: `Bearer ${config.sendgrid.apiKey}`,
    'content-type': 'application/json',
  },
}

// TODO: properly type the sendgrid responses https://sendgrid.api-docs.io/v3.0/contacts/search-contacts
async function putContact(data: any): Promise<any> {
  if (isDevEnvironment() || isE2eEnvironment()) {
    logger.debug('Skipping putContact')
    return
  }
  return await axios.put(
    'https://api.sendgrid.com/v3/marketing/contacts',
    data,
    options
  )
}

async function getContact(email: string): Promise<{ data: { result: any[] } }> {
  return await axios.post(
    'https://api.sendgrid.com/v3/marketing/contacts/search',
    { query: `email = '${email}'` },
    options
  )
}

async function sgDeleteContact(contactId: string): Promise<any> {
  return await axios.delete(
    `https://api.sendgrid.com/v3/marketing/contacts?ids=${contactId}`,
    options
  )
}

const SG_CUSTOM_FIELDS = {
  isBanned: 'e3_T',
  banType: 'e22_T',
  isTestUser: 'e4_T',
  isVolunteer: 'e6_T',
  isTeacher: 'e35_T',
  isStudent: 'e36_T',
  isAdmin: 'e7_T',
  isFakeUser: 'e8_T',
  isDeactivated: 'e9_T',
  joined: 'e10_D',
  studentPartnerOrg: 'e11_T',
  studentPartnerOrgDisplay: 'e12_T',
  volunteerPartnerOrg: 'e13_T',
  volunteerPartnerOrgDisplay: 'e14_T',
  studentGradeLevel: 'w20_T',
  fallIncentiveEnrollmentAt: 'e34_D',
  isNthsMember: 'e66_T',
  isNthsAdmin: 'e67_T',
  isNthsPresident: 'e68_T',
}

// TODO: refactor sendEmail to better handle overrides with custom unsubscribe groups
//        and preferences and bypassing those unsubscribe groups
async function sendEmail(
  toEmail: string,
  fromEmail: string,
  fromName: string,
  templateId: string,
  dynamicData: any,
  overrides: any = {}
): Promise<void> {
  if (isDevEnvironment() || isE2eEnvironment()) {
    logger.debug('sendEmail: skipping email send', {
      toEmail,
      fromEmail,
      fromName,
      templateId,
      dynamicData,
      overrides,
    })
    return
  }

  if (await isBlockedEmailDomain(toEmail)) {
    logger.info('sendEmail: skipping blocked email domain', {
      domain: getEmailDomain(toEmail),
      templateId,
    })
    return
  }

  const msg = {
    to: toEmail,
    from: {
      email: fromEmail,
      name: fromName,
    },
    reply_to: {
      email: config.mail.receivers.support,
    },
    templateId: templateId,
    dynamic_template_data: dynamicData,
    ipPoolName: 'Transactional',
    ...overrides,
  }

  await sgMail.send(msg)
}

type MailDataRequired = Exclude<Parameters<typeof sgMail.send>[0], unknown[]>

type BulkEmail = {
  to: string
  dynamicData: any
  overrides?: Partial<MailDataRequired>
}

async function sendBulkEmail(
  emails: BulkEmail[],
  fromEmail: string,
  fromName: string,
  templateId: string
): Promise<void> {
  if (isDevEnvironment() || isE2eEnvironment()) {
    logger.debug('sendBulkEmail: skipping email send', {
      emails,
      fromEmail,
      fromName,
      templateId,
    })
    return
  }

  const blockedDomains = new Map<string, boolean>()
  const allowedEmails: BulkEmail[] = []
  for (const email of emails) {
    const domain = getEmailDomain(email.to)
    if (!blockedDomains.has(domain)) {
      blockedDomains.set(domain, await isBlockedEmailDomain(email.to))
    }
    if (!blockedDomains.get(domain)) {
      allowedEmails.push(email)
    }
  }

  if (allowedEmails.length < emails.length) {
    logger.info('sendBulkEmail: skipping blocked email domains', {
      blockedCount: emails.length - allowedEmails.length,
      templateId,
    })
  }
  if (!allowedEmails.length) return

  const emailData: MailDataRequired[] = allowedEmails.map(
    ({ to, dynamicData, overrides }) => ({
      to,
      from: {
        email: fromEmail,
        name: fromName,
      },
      reply_to: {
        email: config.mail.receivers.support,
      },
      templateId,
      dynamic_template_data: dynamicData,
      ipPoolName: 'Transactional',
      ...overrides,
    })
  )

  await sgMail.send(emailData, true)
}

function getFormattedHourSummaryTime(time: number): string {
  const hour = Math.floor(Math.abs(time))
  const minute = Math.floor((Math.abs(time) * 60) % 60)
  let format = ''
  if (hour > 1) format += `${hour} hours`
  if (hour === 1) format += `${hour} hour`
  if (hour && minute) format += ' and '
  if (minute > 1) format += `${minute} minutes`
  if (minute === 1) format += `${minute} minute`
  if (hour === 0 && minute === 0) format += '0'

  return format
}

export async function sendVerification(
  email: string,
  token: string
): Promise<void> {
  const url = 'http://' + config.client.host + '/action/verify/' + token

  const overrides = {
    categories: ['account verification'],
    mail_settings: { bypass_list_management: { enable: true } },
  }

  await sendEmail(
    email,
    config.mail.senders.noreply,
    'UPchieve',
    config.sendgrid.verifyTemplate,
    {
      userEmail: email,
      verifyLink: url,
    },
    overrides
  )
}

interface ContactData {
  topic: string
  message: string
  email: string
}
export async function sendContactForm(requestData: ContactData): Promise<void> {
  const overrides = {
    // ensure staff members always get contact form submissions
    mail_settings: { bypass_list_management: { enable: true } },
  }

  await sendEmail(
    config.mail.receivers.contact,
    config.mail.senders.noreply,
    'UPchieve',
    config.sendgrid.contactTemplate,
    requestData,
    overrides
  )
}

function createSetPasswordUrl(token: string) {
  return `https://${config.client.host}/setpassword?token=${token}`
}

export async function sendReset(email: string, token: string): Promise<void> {
  const overrides = {
    mail_settings: { bypass_list_management: { enable: true } },
  }

  await sendEmail(
    email,
    config.mail.senders.noreply,
    'UPchieve',
    config.sendgrid.resetTemplate,
    {
      userEmail: email,
      resetLink: createSetPasswordUrl(token),
    },
    overrides
  )
}

export async function sendOpenVolunteerWelcomeEmail(
  email: string,
  volunteerName: string
): Promise<void> {
  const overrides = {
    categories: ['volunteer welcome email'],
  }

  await sendEmail(
    email,
    config.mail.senders.supportApp,
    'UPchieve',
    config.sendgrid.openVolunteerWelcomeTemplate,
    { volunteerName },
    overrides
  )
}

export async function sendNTHSMemberWelcomeEmail(
  email: string,
  firstName: string,
  chapterName: string,
  presidentFirstName: string
): Promise<void> {
  await sendEmail(
    email,
    config.mail.senders.nths,
    'UPchieve',
    config.sendgrid.nthsMemberWelcomeTemplate,
    {
      firstName,
      chapter_name: chapterName,
      president_first_name: presidentFirstName,
    },
    { categories: ['volunteer welcome email'] }
  )
}

export async function sendPartnerVolunteerWelcomeEmail(
  email: string,
  volunteerName: string
): Promise<void> {
  const overrides = {
    categories: ['partner volunteer welcome email'],
  }

  await sendEmail(
    email,
    config.mail.senders.support,
    'UPchieve',
    config.sendgrid.partnerVolunteerWelcomeTemplate,
    { volunteerName },
    overrides
  )
}

export async function sendStudentOnboardingWelcomeEmail(
  email: string,
  firstName: string
): Promise<void> {
  const overrides = {
    reply_to: {
      email: config.mail.senders.supportApp,
    },
    categories: ['Student Onboarding Email 1 - Welcome'],
  }
  await sendEmail(
    email,
    config.mail.senders.supportApp,
    'UPchieve Student Success Team',
    config.sendgrid.studentOnboardingWelcomeTemplate,
    { firstName },
    overrides
  )
}

export async function sendTeacherOnboardingWelcomeEmail(
  email: string,
  firstName: string
): Promise<void> {
  const overrides = {
    categories: ['teacher welcome email'],
  }

  await sendEmail(
    email,
    config.mail.senders.programsManager,
    config.mail.people.programsManager,
    config.sendgrid.teacherOnboardingWelcomeTemplate,
    { firstName },
    overrides
  )
}

export async function sendStudentParentGuardianCreatedAccountEmail(
  email: string,
  token: string
) {
  await sendEmail(
    email,
    config.mail.senders.programsManager,
    'UPchieve',
    config.sendgrid.studentParentGuardianCreatedAccountTemplate,
    {
      userEmail: email,
      resetLink: createSetPasswordUrl(token),
    }
  )
}

export async function sendStudentOnboardingHowItWorks(
  email: string,
  firstName: string
): Promise<void> {
  const overrides = {
    reply_to: {
      email: config.mail.receivers.students,
    },
    categories: ['Student Onboarding Email 2 - How It Works'],
  }

  await sendEmail(
    email,
    config.mail.senders.students,
    'UPchieve Student Success Team',
    config.sendgrid.studentOnboardingHowItWorksTemplate,
    { firstName },
    overrides
  )
}

export async function sendMeetOurVolunteers(
  email: string,
  firstName: string
): Promise<void> {
  const overrides = {
    reply_to: {
      email: config.mail.receivers.students,
    },
    categories: ['Student Onboarding Email 3 - Meet Our Volunteers'],
  }

  await sendEmail(
    email,
    config.mail.senders.students,
    'UPchieve Student Success Team',
    config.sendgrid.meetOurVolunteersTemplate,
    { firstName },
    overrides
  )
}

export async function sendStudentOnboardingMission(
  email: string,
  firstName: string
): Promise<void> {
  const overrides = {
    reply_to: {
      email: config.mail.receivers.students,
    },
    categories: ['Student Onboarding Email 4 - Mission'],
  }

  await sendEmail(
    email,
    config.mail.senders.students,
    'UPchieve Student Success Team',
    config.sendgrid.studentOnboardingMissionTemplate,
    { firstName },
    overrides
  )
}

export async function sendStudentOnboardingSurvey(
  email: string,
  firstName: string
): Promise<void> {
  const overrides = {
    reply_to: {
      email: config.mail.receivers.students,
    },
    categories: ['Student Onboarding Email 5 - Survey'],
  }
  await sendEmail(
    email,
    config.mail.senders.students,
    'UPchieve Student Success Team',
    config.sendgrid.studentOnboardingSurveyTemplate,
    { firstName },
    overrides
  )
}

export async function sendStudentFirstSessionCongrats(
  email: string,
  firstName: string
): Promise<void> {
  const sender = config.mail.senders.studentOutreachManager
  const overrides = {
    reply_to: {
      email: sender,
    },
    categories: ['student cultivation email - first session congrats'],
  }
  await sendEmail(
    email,
    sender,
    `${config.mail.people.studentOutreachManager.firstName} ${config.mail.people.studentOutreachManager.lastName}`,
    config.sendgrid.studentFirstSessionCongratsTemplate,
    { firstName },
    overrides
  )
}

export async function sendReportedSessionAlert(
  sessionId: Ulid,
  reportedByEmail: string,
  reportReason: string,
  reportMessage?: string
): Promise<void> {
  const sessionAdminLink = buildAppLink(`admin/sessions/${sessionId}`)
  const overrides = {
    mail_settings: { bypass_list_management: { enable: true } },
  }
  await sendEmail(
    config.mail.receivers.staff,
    config.mail.senders.noreply,
    'UPchieve',
    config.sendgrid.reportedSessionAlertTemplate,
    {
      sessionId,
      sessionAdminLink,
      reportedByEmail,
      reportReason,
      reportMessage,
    },
    overrides
  )
}

export async function sendReferenceForm(
  reference: UnsentReference,
  volunteer: VolunteerContactInfo
): Promise<void> {
  const emailData = {
    referenceUrl: buildAppLink(`reference-form/${reference.id}`),
    referenceName: reference.firstName,
    volunteerName: `${volunteer.firstName} ${volunteer.lastName}`,
  }
  const overrides = {
    categories: ['reference form email'],
  }

  await sendEmail(
    reference.email,
    config.mail.senders.noreply,
    'UPchieve',
    config.sendgrid.referenceFormTemplate,
    emailData,
    overrides
  )
}

export async function sendApprovedNotOnboardedEmail<
  V extends VolunteerContactInfo,
>(volunteer: V): Promise<void> {
  const overrides = {
    categories: ['approved not onboarded email'],
  }

  await sendEmail(
    volunteer.email,
    config.mail.senders.support,
    'UPchieve',
    config.sendgrid.approvedNotOnboardedTemplate,
    { volunteerName: volunteer.firstName },
    overrides
  )
}

export async function sendReadyToCoachEmail<V extends VolunteerContactInfo>(
  volunteer: V
): Promise<void> {
  const readyToCoachTemplate = volunteer.volunteerPartnerOrg
    ? config.customVolunteerPartnerOrgs.some(
        (org) => org === volunteer.volunteerPartnerOrg
      )
      ? config.sendgrid.customPartnerReadyToCoachTemplate
      : config.sendgrid.partnerReadyToCoachTemplate
    : config.sendgrid.openReadyToCoachTemplate
  const overrides = {
    categories: ['ready to coach email'],
  }

  await sendEmail(
    volunteer.email,
    config.mail.senders.support,
    'UPchieve',
    readyToCoachTemplate,
    { volunteerName: volunteer.firstName },
    overrides
  )
}

export async function sendBecomeAnAmbassadorEmail(args: {
  userId: Ulid
  email: string
  firstName: string
  referralSignUpLink: string
}): Promise<void> {
  const becomeAnAmbassadorTemplateId =
    config.sendgrid.becomeAnAmbassadorTemplate
  const overrides = {
    categories: ['become-an-abmassador-email'],
  }
  await sendEmail(
    args.email,
    config.mail.senders.support,
    'UPchieve',
    becomeAnAmbassadorTemplateId,
    {
      firstName: args.firstName,
      referralSignUpLink: args.referralSignUpLink,
    },
    overrides
  )
}

export async function sendAmbassadorCongratsEmail(args: {
  userId: Ulid
  email: string
  firstName: string
  referralLink: string
}): Promise<void> {
  const ambassadorCongratsTemplateId =
    config.sendgrid.ambassadorCongratsTemplate

  const overrides = {
    asm: {
      group_id: config.sendgrid.unsubscribeGroup.incentiveProgram,
    },
    categories: ['ambassador-congrats-email'],
  }
  await sendEmail(
    args.email,
    config.mail.senders.support,
    'UPchieve',
    ambassadorCongratsTemplateId,
    {
      referralLink: args.referralLink,
      firstName: args.firstName,
    },
    overrides
  )
}

export async function sendPositiveStudentFeedbackEmailToVolunteer({
  email,
  firstName,
  referralLink,
  subject,
  studentFirstName,
  goalAchieved,
  response,
  howMuchDidYourCoachPushYouToDoYourBestWorkToday,
  howSupportiveWasYourCoachToday,
}: {
  email: string
  firstName: string
  referralLink: string
  subject: string
  studentFirstName: string
  goalAchieved: boolean
  response?: string
  howMuchDidYourCoachPushYouToDoYourBestWorkToday?: number
  howSupportiveWasYourCoachToday?: number
}): Promise<void> {
  const templateId = config.sendgrid.volunteerPositiveStudentFeedback
  const emailArgs = {
    firstName,
    referralLink,
    subject,
    studentFirstName,
    goalAchieved,
    response,
    howMuchDidYourCoachPushYouToDoYourBestWorkToday,
    howSupportiveWasYourCoachToday,
  }

  await sendEmail(
    email,
    config.mail.senders.support,
    'UPchieve',
    templateId,
    emailArgs,
    {
      categories: ['volunteer feedback'],
    }
  )
}

export async function sendReferralSignUpCelebrationEmail(args: {
  userId: Ulid
  email: string
  referrerFirstName: string
  referredFirstName: string
  referralSignUpLink: string
}): Promise<void> {
  const referralSignUpCelebrationTemplateId =
    config.sendgrid.referralSignUpCelebrationTemplate
  const overrides = {
    categories: ['referral-signup-celebrations'],
  }
  await sendEmail(
    args.email,
    config.mail.senders.support,
    'UPchieve',
    referralSignUpCelebrationTemplateId,
    {
      referrerFirstName: args.referrerFirstName,
      referredFirstName: args.referredFirstName,
      referralSignUpLink: args.referralSignUpLink,
    },
    overrides
  )
}

export async function sendNationalTutorCertificateEmail(args: {
  userId: Ulid
  email: string
  firstName: string
}): Promise<void> {
  const downloadCertificateTemplateId =
    config.sendgrid.downloadCertificateTemplate
  await sendEmail(
    args.email,
    config.mail.senders.support,
    'UPchieve',
    downloadCertificateTemplateId,
    {
      firstName: args.firstName,
    }
  )
}

export async function sendBannedUserAlert(
  userId: Ulid,
  banReason: USER_BAN_REASONS,
  sessionId?: Ulid
): Promise<void> {
  const userAdminLink = buildAppLink(`admin/users/${userId}`)
  const sessionAdminLink = sessionId
    ? buildAppLink(`admin/sessions/${sessionId}`)
    : undefined
  const overrides = {
    mail_settings: { bypass_list_management: { enable: true } },
  }
  await sendEmail(
    config.mail.receivers.staff,
    config.mail.senders.noreply,
    'UPchieve',
    config.sendgrid.bannedUserAlertTemplate,
    {
      userId,
      banReason,
      sessionId,
      userAdminLink,
      sessionAdminLink,
    },
    overrides
  )
}

export async function sendRejectedPhotoSubmission<
  V extends VolunteerContactInfo,
>(volunteer: V): Promise<void> {
  const overrides = {
    categories: ['photo rejected email'],
  }

  await sendEmail(
    volunteer.email,
    config.mail.senders.support,
    'The UPchieve Team',
    config.sendgrid.rejectedPhotoSubmissionTemplate,
    { firstName: volunteer.firstName },
    overrides
  )
}

export async function sendRejectedReference<V extends VolunteerContactInfo>(
  reference: UnsentReference,
  volunteer: V
): Promise<void> {
  const firstName = capitalize(volunteer.firstName)
  const emailData = {
    referenceName: `${capitalize(reference.firstName)} ${capitalize(
      reference.lastName
    )}`,
    firstName,
  }
  const overrides = {
    categories: ['reference rejected email'],
  }

  await sendEmail(
    volunteer.email,
    config.mail.senders.support,
    'The UPchieve Team',
    config.sendgrid.rejectedReferenceTemplate,
    emailData,
    overrides
  )
}

// TODO: test this thoroughly
export async function sendReferenceFollowup(
  reference: UnsentReference,
  volunteer: VolunteerContactInfo
): Promise<void> {
  const volunteerFirstName = capitalize(volunteer.firstName)
  const volunteerLastName = capitalize(volunteer.lastName)
  const emailData = {
    referenceUrl: buildAppLink(`reference-form/${reference.id}`),
    referenceName: reference.firstName,
    volunteerName: `${volunteerFirstName} ${volunteerLastName}`,
    volunteerFirstName,
  }
  const overrides = {
    reply_to: {
      email: config.mail.receivers.recruitment,
    },
    categories: ['reference followup email'],
  }

  await sendEmail(
    reference.email,
    config.mail.senders.recruitment,
    `${config.mail.people.volunteerManager.firstName} at UPchieve`,
    config.sendgrid.referenceFollowupTemplate,
    emailData,
    overrides
  )
}

// actualy only requires contact info
export async function sendWaitingOnReferences<V extends VolunteerContactInfo>(
  volunteer: V
): Promise<void> {
  const overrides = {
    categories: ['waiting on references email'],
  }

  await sendEmail(
    volunteer.email,
    config.mail.senders.support,
    'The UPchieve Team',
    config.sendgrid.waitingOnReferencesTemplate,
    {
      firstName: capitalize(volunteer.firstName),
    },
    overrides
  )
}

// actually only requires contact info
export async function sendNiceToMeetYou<V extends VolunteerContactInfo>(
  volunteer: V
): Promise<void> {
  const overrides = {
    reply_to: {
      email: config.mail.senders.supportApp,
    },
    categories: ['nice to meet you email'],
  }

  let templateId

  const roleContext = await UserRolesService.getRoleContext(volunteer.id)

  if (roleContext.hasRole('student')) {
    templateId = config.sendgrid.niceToMeetYouStudentVolunteersTemplate
  } else {
    templateId = config.sendgrid.niceToMeetYouTemplate
  }

  await sendEmail(
    volunteer.email,
    config.mail.senders.supportApp,
    config.mail.people.volunteerManager.firstName,
    templateId,
    {
      firstName: capitalize(volunteer.firstName),
    },
    overrides
  )
}

export async function sendHourSummaryEmail(
  firstName: string,
  email: string,
  sentHourSummaryIntroEmail: boolean,
  fromDate: string,
  toDate: string,
  totalCoachingHours: number,
  totalElapsedAvailability: number,
  totalQuizzesPassed: number,
  totalVolunteerHours: number,
  totalReferralMinutes: number,
  hoursWaitingInQueue: number,
  sendCustomReport = false
): Promise<void> {
  const formattedCoachingHours = getFormattedHourSummaryTime(totalCoachingHours)
  const formattedVolunteerHours =
    getFormattedHourSummaryTime(totalVolunteerHours)

  const formattedReferralHours = getFormattedHourSummaryTime(
    totalReferralMinutes / 60
  )
  const formattedQueueHours = getFormattedHourSummaryTime(hoursWaitingInQueue)

  const overrides = {
    asm: {
      group_id: config.sendgrid.unsubscribeGroup.volunteerSummary,
    },
    categories: ['weekly hour summary email'],
  }

  const weeklyTemplate = sendCustomReport
    ? config.sendgrid.customWeeklyHourSummaryEmailTemplate
    : config.sendgrid.weeklyHourSummaryEmailTemplate

  const introTemplate = sendCustomReport
    ? config.sendgrid.customWeeklyHourSummaryIntroEmailTemplate
    : config.sendgrid.weeklyHourSummaryIntroEmailTemplate

  await sendEmail(
    email,
    config.mail.senders.support,
    'UPchieve',
    sentHourSummaryIntroEmail ? weeklyTemplate : introTemplate,
    {
      firstName: capitalize(firstName),
      fromDate,
      toDate,
      totalCoachingTime: formattedCoachingHours,
      totalElapsedAvailability,
      totalQuizzesPassed,
      totalVolunteerTime: formattedVolunteerHours,
      totalReferralHours: formattedReferralHours,
      timeWaitingInQueue: formattedQueueHours,
    },
    overrides
  )
}

export async function sendWeeklyHourApologyEmail(
  firstName: string,
  email: string,
  fromDate: string,
  toDate: string
): Promise<void> {
  const overrides = {
    categories: ['weekly hour summary apology email'],
  }

  await sendEmail(
    email,
    config.mail.senders.support,
    'UPchieve',
    config.sendgrid.weeklyHourSummaryApologyEmailTemplate,
    {
      firstName: capitalize(firstName),
      fromDate,
      toDate,
    },
    overrides
  )
}

export async function sendOnboardingReminderOne(
  firstName: string,
  email: string,
  hasCompletedBackgroundInfo: boolean,
  hasCompletedUpchieve101: boolean,
  hasUnlockedASubject: boolean
): Promise<void> {
  const overrides = {
    categories: ['onboarding reminder one email'],
  }

  await sendEmail(
    email,
    config.mail.senders.support,
    'The UPchieve Team',
    config.sendgrid.onboardingReminderOneTemplate,
    {
      firstName: capitalize(firstName),
      hasCompletedBackgroundInfo,
      hasCompletedUpchieve101,
      hasUnlockedASubject,
    },
    overrides
  )
}

export async function sendOnboardingReminderTwo(
  email: string,
  firstName: string
): Promise<void> {
  const overrides = {
    categories: ['onboarding reminder two email'],
  }

  await sendEmail(
    email,
    config.mail.senders.support,
    'The UPchieve Team',
    config.sendgrid.onboardingReminderTwoTemplate,
    {
      firstName: capitalize(firstName),
    },
    overrides
  )
}

export async function sendOnboardingReminderThree(
  email: string,
  firstName: string
): Promise<void> {
  const teamMemberEmail = config.mail.senders.volunteerManager
  const overrides = {
    reply_to: {
      email: teamMemberEmail,
    },
    categories: ['onboarding reminder three email'],
  }

  await sendEmail(
    email,
    teamMemberEmail,
    config.mail.people.volunteerManager.firstName,
    config.sendgrid.onboardingReminderThreeTemplate,
    {
      firstName: capitalize(firstName),
    },
    overrides
  )
}

export async function sendFailedFirstAttemptedQuiz(
  category: string,
  email: string,
  firstName: string
): Promise<void> {
  const overrides = {
    reply_to: {
      email: config.mail.senders.support,
    },
    categories: ['failed first attempted quiz email'],
  }

  const templateToSend =
    category === TRAINING.UPCHIEVE_101
      ? config.sendgrid.failedFirstAttemptedTrainingTemplate
      : config.sendgrid.failedFirstAttemptedQuizTemplate

  await sendEmail(
    email,
    config.mail.senders.noreply,
    'The UPchieve Team',
    templateToSend,
    {
      firstName: capitalize(firstName),
      category: formatMultiWordSubject(category),
    },
    overrides
  )
}

export async function sendVolunteerQuickTips(
  email: string,
  firstName: string
): Promise<void> {
  const sender = config.mail.senders.volunteerManager
  const overrides = {
    reply_to: {
      email: config.mail.receivers.support,
    },
    categories: ['volunteer - quick tips'],
  }
  await sendEmail(
    email,
    sender,
    `${config.mail.people.volunteerManager.firstName} ${config.mail.people.volunteerManager.lastName}`,
    config.sendgrid.volunteerQuickTipsTemplate,
    { firstName },
    overrides
  )
}

export async function sendPartnerVolunteerLowHoursSelected(
  email: string,
  firstName: string
): Promise<void> {
  const sender = config.mail.receivers.support
  const overrides = {
    reply_to: {
      email: sender,
    },
    categories: ['partner volunteer - low hours'],
  }
  await sendEmail(
    email,
    sender,
    'The UPchieve Team',
    config.sendgrid.partnerVolunteerLowHoursSelectedTemplate,
    { firstName },
    overrides
  )
}

export async function sendVolunteerFirstSessionCongrats(
  email: string,
  firstName: string
): Promise<void> {
  const sender = config.mail.senders.volunteerManager
  const overrides = {
    reply_to: {
      email: sender,
    },
    categories: ['volunteer - first session congrats'],
  }
  await sendEmail(
    email,
    sender,
    `${config.mail.people.volunteerManager.firstName} ${config.mail.people.volunteerManager.lastName}`,
    config.sendgrid.volunteerFirstSessionCongratsTemplate,
    { firstName },
    overrides
  )
}

export async function sendVolunteerTenSessionMilestone(
  email: string,
  firstName: string
): Promise<void> {
  const sender = config.mail.senders.volunteerManager
  const overrides = {
    reply_to: {
      email: sender,
    },
    categories: ['volunteer - ten session milestone'],
  }
  await sendEmail(
    email,
    sender,
    `${config.mail.people.volunteerManager.firstName} ${config.mail.people.volunteerManager.lastName}`,
    config.sendgrid.volunteerTenSessionMilestoneTemplate,
    { firstName },
    overrides
  )
}

export async function sendVolunteerInactiveThirtyDays(
  email: string,
  firstName: string
): Promise<void> {
  const sender = config.mail.senders.volunteerManager
  const overrides = {
    reply_to: {
      email: sender,
    },
    categories: ['volunteer - inactive thirty days'],
  }
  await sendEmail(
    email,
    sender,
    config.mail.people.volunteerManager.firstName,
    config.sendgrid.volunteerInactiveThirtyDaysTemplate,
    { firstName },
    overrides
  )
}

export async function sendVolunteerInactiveSixtyDays(
  email: string,
  firstName: string
): Promise<void> {
  const sender = config.mail.senders.support
  const overrides = {
    reply_to: {
      email: sender,
    },
    categories: ['volunteer - inactive sixty days'],
  }
  await sendEmail(
    email,
    sender,
    'The UPchieve Team',
    config.sendgrid.volunteerInactiveSixtyDaysTemplate,
    { firstName },
    overrides
  )
}

export async function sendVolunteerInactiveNinetyDays(
  email: string,
  firstName: string
): Promise<void> {
  const sender = config.mail.senders.support
  const overrides = {
    reply_to: {
      email: sender,
    },
    categories: ['volunteer - inactive ninety days'],
  }
  await sendEmail(
    email,
    sender,
    'The UPchieve Team',
    config.sendgrid.volunteerInactiveNinetyDaysTemplate,
    { firstName },
    overrides
  )
}

export async function sendVolunteerInactiveBlackoutOver(
  email: string,
  firstName: string
): Promise<void> {
  const sender = config.mail.senders.support
  const overrides = {
    reply_to: {
      email: sender,
    },
    categories: ['volunteer - inactive blackout over'],
  }
  await sendEmail(
    email,
    sender,
    'The UPchieve Team',
    config.sendgrid.volunteerInactiveBlackoutOverTemplate,
    { firstName },
    overrides
  )
}

export async function sendStudentReported(
  email: string,
  firstName: string,
  reportReason: string
): Promise<void> {
  let sender
  let from
  let template

  if (reportReason === SESSION_REPORT_REASON.STUDENT_RUDE) {
    sender = config.mail.senders.support
    from = 'The UPchieve Team'
    template = config.sendgrid.studentReportedRudeTemplate
  } else {
    sender = config.mail.senders.crisis
    from = 'Katy from UPchieve'
    template = config.sendgrid.studentReportedSafetyTemplate
  }

  const overrides = {
    reply_to: {
      email: sender,
    },
    categories: ['student - reported'],
  }

  await sendEmail(email, sender, from, template, { firstName }, overrides)
}

export async function sendCoachReported(
  email: string,
  firstName: string
): Promise<void> {
  const sender = config.mail.senders.support
  const from = 'The UPchieve Team'
  const template = config.sendgrid.studentReportedCoachDmTemplate
  const overrides = {
    reply_to: {
      email: sender,
    },
    categories: ['coach - reported'],
  }

  await sendEmail(email, sender, from, template, { firstName }, overrides)
}

export async function sendNewDirectMessageNotification(
  email: string,
  firstName: string,
  recipientRole: 'student' | 'volunteer',
  numUnreadMessages: number
): Promise<void> {
  const sender = config.mail.senders.noreply
  const from = 'The UPchieve Team'
  const template =
    recipientRole === 'student'
      ? config.sendgrid.studentNewDirectMessageTemplate
      : config.sendgrid.volunteerNewDirectMessageTemplate
  const overrides = {
    categories: [`${recipientRole} - new direct message`],
  }

  await sendEmail(
    email,
    sender,
    from,
    template,
    { firstName, numUnreadMessages },
    overrides
  )
}

export async function sendStudentAbsentWarning(
  email: string,
  firstName: string
): Promise<void> {
  const sender = config.mail.senders.volunteerManager
  const from = config.mail.people.volunteerManager.firstName
  const template = config.sendgrid.studentAbsentWarningTemplate

  const overrides = {
    reply_to: {
      email: sender,
    },
    categories: ['student - absent warning'],
  }

  await sendEmail(email, sender, from, template, { firstName }, overrides)
}

export async function sendStudentAbsentVolunteerApology(
  firstName: string,
  email: string,
  volunteerFirstName: string,
  sessionSubject: string,
  sessionDate: string
): Promise<void> {
  const sender = config.mail.senders.volunteerManager
  const from = config.mail.people.volunteerManager.firstName
  const template = config.sendgrid.studentAbsentVolunteerApologyTemplate

  const overrides = {
    reply_to: {
      email: sender,
    },
    categories: ['student - absent volunteer apology'],
  }

  await sendEmail(
    email,
    sender,
    from,
    template,
    {
      firstName,
      volunteerFirstName,
      sessionSubject,
      sessionDate,
    },
    overrides
  )
}

export async function sendStudentUnmatchedApology(
  firstName: string,
  email: string,
  sessionSubject: string,
  sessionDate: string
): Promise<void> {
  const sender = config.mail.senders.volunteerManager
  const from = config.mail.people.volunteerManager.firstName
  const template = config.sendgrid.studentUnmatchedApologyTemplate

  const overrides = {
    reply_to: {
      email: sender,
    },
    categories: ['student - unmatched apology'],
  }

  await sendEmail(
    email,
    sender,
    from,
    template,
    { firstName, sessionSubject, sessionDate },
    overrides
  )
}

export async function sendVolunteerAbsentWarning(
  firstName: string,
  email: string,
  studentFirstName: string,
  sessionSubject: string,
  sessionDate: string
): Promise<void> {
  const sender = config.mail.senders.volunteerManager
  const from = config.mail.people.volunteerManager.firstName
  const template = config.sendgrid.volunteerAbsentWarningTemplate

  const overrides = {
    reply_to: {
      email: sender,
    },
    categories: ['volunteer - absent warning'],
  }

  await sendEmail(
    email,
    sender,
    from,
    template,
    {
      firstName,
      studentFirstName,
      sessionSubject,
      sessionDate,
    },
    overrides
  )
}

export async function sendVolunteerAbsentStudentApology(
  firstName: string,
  email: string,
  studentFirstName: string,
  sessionSubject: string,
  sessionDate: string
): Promise<void> {
  const sender = config.mail.senders.volunteerManager
  const from = config.mail.people.volunteerManager.firstName
  const template = config.sendgrid.volunteerAbsentStudentApologyTemplate

  const overrides = {
    reply_to: {
      email: sender,
    },
    categories: ['volunteer - absent student apology'],
  }

  await sendEmail(
    email,
    sender,
    from,
    template,
    {
      firstName,
      studentFirstName,
      sessionSubject,
      sessionDate,
    },
    overrides
  )
}

export async function sendOnlyLookingForAnswersWarning(
  firstName: string,
  email: string
): Promise<void> {
  const sender = config.mail.senders.volunteerManager
  const from = config.mail.people.volunteerManager.firstName
  const template = config.sendgrid.studentOnlyLookingForAnswersTemplate
  const overrides = {
    reply_to: {
      email: sender,
    },
    categories: ['student - only looking for answers'],
  }

  await sendEmail(email, sender, from, template, { firstName }, overrides)
}

export async function sendRosterStudentSetPasswordEmail(
  email: string,
  studentFirstName: string,
  token: string
) {
  const overrides = {
    mail_settings: { bypass_list_management: { enable: true } },
  }
  const url = `https://${config.client.host}/setpassword?token=${token}`

  await sendEmail(
    email,
    config.mail.senders.noreply,
    'UPchieve',
    config.sendgrid.rosterStudentSetPasswordTemplate,
    {
      firstName: studentFirstName,
      userEmail: email,
      resetLink: url,
    },
    overrides
  )
}

export async function sendReferralProgramEmail(
  email: string,
  studentFirstName: string,
  referralLink: string
) {
  await sendEmail(
    email,
    config.mail.senders.noreply,
    'UPchieve',
    config.sendgrid.referralProgramTemplate,
    {
      firstName: studentFirstName,
      referralLink,
    }
  )
}

export async function sendSessionRecapMessage(
  email: string,
  receiverFirstName: string,
  senderFirstName: string,
  sessionRecapLink: string,
  message: string
) {
  await sendEmail(
    email,
    config.mail.senders.noreply,
    'UPchieve',
    config.sendgrid.emailSessionRecapMessage,
    {
      receiverFirstName,
      senderFirstName,
      sessionRecapLink,
      message,
    }
  )
}

export async function sendFallIncentiveEnrollmentWelcomeEmail(
  email: string,
  firstName: string
): Promise<void> {
  const sender = config.mail.senders.incentive
  const overrides = {
    asm: {
      group_id: config.sendgrid.unsubscribeGroup.incentiveProgram,
    },
    reply_to: {
      email: sender,
    },
    categories: ['student fall incentive enrollment welcome email'],
  }
  await sendEmail(
    email,
    sender,
    config.mail.people.incentiveOutreach,
    config.sendgrid.fallIncentiveEnrollmentWelcomeTemplate,
    { firstName },
    overrides
  )
}

export async function sendFallIncentiveInvitedToEnrollReminderEmail(
  email: string,
  firstName: string
): Promise<void> {
  const sender = config.mail.senders.incentive
  const overrides = {
    asm: {
      group_id: config.sendgrid.unsubscribeGroup.incentiveProgram,
    },
    reply_to: {
      email: sender,
    },
    categories: ['student fall incentive invited to enroll reminder email'],
  }
  await sendEmail(
    email,
    sender,
    config.mail.people.incentiveOutreach,
    config.sendgrid.fallIncentiveInvitedToEnrollReminderTemplate,
    { firstName },
    overrides
  )
}

export async function sendFallIncentiveLeavingMoneyOnTableEmail(
  email: string,
  firstName: string
): Promise<void> {
  const sender = config.mail.senders.incentive
  const overrides = {
    asm: {
      group_id: config.sendgrid.unsubscribeGroup.incentiveProgram,
    },
    reply_to: {
      email: sender,
    },
    categories: ['student fall incentive leaving money on table email'],
  }
  await sendEmail(
    email,
    sender,
    config.mail.people.incentiveOutreach,
    config.sendgrid.fallIncentiveLeavingMoneyOnTableTemplate,
    { firstName },
    overrides
  )
}

export async function sendQualifiedForGiftCardEmail(
  email: string,
  firstName: string
): Promise<void> {
  const sender = config.mail.senders.incentive
  const overrides = {
    asm: {
      group_id: config.sendgrid.unsubscribeGroup.incentiveProgram,
    },
    reply_to: {
      email: sender,
    },
    categories: ['student fall incentive qualified for gift card email'],
  }
  await sendEmail(
    email,
    sender,
    config.mail.people.incentiveOutreach,
    config.sendgrid.qualifiedForGiftCardTemplate,
    { firstName },
    overrides
  )
}

export async function sendStillTimeToHaveQualifyingSessionEmail(
  email: string,
  firstName: string
): Promise<void> {
  const sender = config.mail.senders.incentive
  const overrides = {
    asm: {
      group_id: config.sendgrid.unsubscribeGroup.incentiveProgram,
    },
    reply_to: {
      email: sender,
    },
    categories: ['student fall incentive still time to qualify email'],
  }
  await sendEmail(
    email,
    sender,
    config.mail.people.incentiveOutreach,
    config.sendgrid.stillTimeForQualifyingSessionTemplate,
    { firstName },
    overrides
  )
}

export async function sendFallIncentiveCompletedChallengeEmail(
  email: string,
  firstName: string
): Promise<void> {
  const sender = config.mail.senders.incentive
  const overrides = {
    asm: {
      group_id: config.sendgrid.unsubscribeGroup.incentiveProgram,
    },
    reply_to: {
      email: sender,
    },
    categories: ['student fall incentive completed challenge email'],
  }
  await sendEmail(
    email,
    sender,
    config.mail.people.incentiveOutreach,
    config.sendgrid.fallIncentiveCompletedChallengeTemplate,
    { firstName },
    overrides
  )
}

export async function sendStudentFavoritedVolunteerEmail(
  email: string,
  volunteerFirstName: string,
  studentFirstName: string
) {
  await sendEmail(
    email,
    config.mail.senders.noreply,
    'UPchieve',
    config.sendgrid.favoritingEmail,
    {
      firstName: volunteerFirstName,
      studentName: studentFirstName,
    }
  )
}

const nthsAdminEmailOverrides = {
  asm: { groupId: config.sendgrid.unsubscribeGroup.nthsAdmin },
  trackingSettings: { subscriptionTracking: { enable: false } },
}

export async function sendNTHSCandidateApplicationApproved(
  recipients: { firstName: string; email: string; launchDate: string }[]
): Promise<void> {
  const emailData: BulkEmail[] = recipients.map((recipient) => ({
    to: recipient.email,
    dynamicData: {
      firstName: recipient.firstName,
      launch_date: recipient.launchDate,
    },
    overrides: nthsAdminEmailOverrides,
  }))

  await sendBulkEmail(
    emailData,
    config.mail.senders.nths,
    'UPchieve',
    config.sendgrid.nthsCandidateApplicationApproved
  )
}

export async function sendNTHSCandidateApplicationDenied(
  recipients: { firstName: string; email: string }[]
): Promise<void> {
  const emailData: BulkEmail[] = recipients.map((recipient) => ({
    to: recipient.email,
    dynamicData: { firstName: recipient.firstName },
  }))

  await sendBulkEmail(
    emailData,
    config.mail.senders.nths,
    'UPchieve',
    config.sendgrid.nthsCandidateApplicationDenied
  )
}

export type NthsRenewalEmailData = {
  firstName: string
  chapterName: string
  closeDate?: string
  isPresident?: boolean
}

export async function sendNthsMemberDay3Email(
  email: string,
  data: {
    chapter_name: string
    firstName: string
    onboarded: boolean
    tutorsNeeded: number
  }
) {
  await sendEmail(
    email,
    config.mail.senders.nths,
    'UPchieve',
    config.sendgrid.nthsMemberDay3,
    data
  )
}

export async function sendNthsRenewalEmail(
  email: string,
  templateId: string,
  dynamicData: NthsRenewalEmailData
) {
  await sendEmail(
    email,
    config.mail.senders.nths,
    'UPchieve',
    templateId,
    dynamicData
  )
}

export type NTHSCampaignEmailRecipient<T extends NTHSCampaignEmail> = {
  to: string
  dynamicData: NTHSCampaignMergeFieldsByEmail[T]
}

export async function sendNTHSCampaignEmail<T extends NTHSCampaignEmail>(
  email: T,
  recipients: NTHSCampaignEmailRecipient<T>[]
): Promise<void> {
  await sendBulkEmail(
    recipients.map((recipient) => ({
      ...recipient,
      overrides: nthsAdminEmailOverrides,
    })),
    config.mail.senders.nths,
    'UPchieve',
    config.sendgrid.nthsCandidateEngagment[email]
  )
}

export async function sendVolunteerBanStudentApology(
  email: string,
  firstName: string
) {
  await sendEmail(
    email,
    config.mail.senders.noreply,
    'UPchieve',
    config.sendgrid.volunteer.apologyForBannedStudent,
    {
      firstName: firstName,
    }
  )
}

export async function sendVolunteerThanksForReport(
  email: string,
  firstName: string
) {
  await sendEmail(
    email,
    config.mail.senders.noreply,
    'UPchieve',
    config.sendgrid.volunteer.thanksForReport,
    {
      firstName: firstName,
    }
  )
}

export async function sendNTHSChapterImpactPathOfficialStatusNotification(
  recipients: { firstName: string; email: string }[],
  chapterName: string,
  tutoringCount: number
): Promise<void> {
  for (const recipient of recipients) {
    await sendEmail(
      recipient.email,
      config.mail.senders.nths,
      'UPchieve',
      config.sendgrid.nthsChapterBecameOfficialImpactPathEmail,
      {
        firstName: recipient.firstName,
        chapterName,
        tutoring_count: tutoringCount,
      },
      nthsAdminEmailOverrides
    )
  }
}

export async function sendNTHSChapterSchoolAffiliationApprovedNotification(
  recipients: { firstName: string; email: string }[],
  chapterName: string
) {
  for (const recipient of recipients) {
    await sendEmail(
      recipient.email,
      config.mail.senders.nths,
      'UPchieve',
      config.sendgrid.nthsSchoolOfficialNotice,
      {
        firstName: recipient.firstName,
        chapterName,
      }
    )
  }
}

export async function sendEssayReviewsToStudent({
  studentEmail,
  studentFirstName,
  reviews,
  essayPrompt,
  essayPurpose,
  wordCount,
  subject,
}: {
  studentEmail: string
  studentFirstName?: string
  reviews: string[]
  essayPrompt?: string
  essayPurpose?: string
  wordCount: number
  subject: 'applicationEssays' | 'collegeList'
}): Promise<void> {
  const overrides = {
    categories: ['student async essay review'],
  }
  const [reviewOne, reviewTwo, reviewThree] = reviews

  await sendEmail(
    studentEmail,
    config.mail.senders.support,
    'UPchieve',
    config.sendgrid.essayReviewSubmissionsToStudentTemplate,
    {
      studentFirstName,
      reviewOne,
      reviewTwo,
      reviewThree,
      essayPrompt,
      essayPurpose,
      wordCount,
      subject,
      isCollegeList: subject === 'collegeList',
    },
    overrides
  )
}

export async function notifyVolunteerAboutEssayReviewSubmission({
  volunteerEmail,
  volunteerFirstName,
  subject,
}: {
  volunteerEmail: string
  volunteerFirstName: string
  subject: 'applicationEssays' | 'collegeList'
}): Promise<void> {
  const overrides = {
    categories: ['notify volunteer about essay submission'],
  }
  await sendEmail(
    volunteerEmail,
    config.mail.senders.support,
    'UPchieve',
    config.sendgrid.notifyVolunteerAboutEssayReviewSubmissionTemplate,
    {
      firstName: volunteerFirstName,
      reviewSubject: subject,
      reviewSubjectName:
        subject === 'collegeList' ? 'college list' : 'application essay',
      essayReviewUrl: `https://${config.client.host}/volunteer/essay-reviews?source=email`,
    },
    overrides
  )
}

export async function createContact(userIds: Ulid | Ulid[]): Promise<any> {
  if (isDevEnvironment() || isE2eEnvironment()) {
    logger.debug('Skipping createContact: ' + userIds)
    return
  }

  const listOfUserIds = Array.isArray(userIds) ? userIds : [userIds]
  const contacts = []
  let contactListId
  for (const userId of listOfUserIds) {
    const user = await getUserToCreateSendGridContact(userId)
    if (!user) continue
    const userRoleContext = await UserRolesService.getRoleContext(userId)
    const productFlags = await getUPFByUserId(userId)
    const nthsUserAttributes = await getNthsUserAttributes(userId)
    const customFields = {
      [SG_CUSTOM_FIELDS.isBanned]: String(
        user.banType === USER_BAN_TYPES.COMPLETE
      ),
      [SG_CUSTOM_FIELDS.banType]: user.banType ? String(user.banType) : '',
      [SG_CUSTOM_FIELDS.isTestUser]: String(user.testUser),
      [SG_CUSTOM_FIELDS.isVolunteer]: String(
        userRoleContext.hasRole('volunteer')
      ),
      [SG_CUSTOM_FIELDS.isTeacher]: String(userRoleContext.hasRole('teacher')),
      [SG_CUSTOM_FIELDS.isStudent]: String(userRoleContext.hasRole('student')),
      [SG_CUSTOM_FIELDS.isAdmin]: String(userRoleContext.isAdmin()),
      [SG_CUSTOM_FIELDS.isNthsMember]: String(nthsUserAttributes.isNthsMember),
      [SG_CUSTOM_FIELDS.isNthsAdmin]: String(nthsUserAttributes.isNthsAdmin),
      [SG_CUSTOM_FIELDS.isNthsPresident]: String(
        nthsUserAttributes.isNthsPresident
      ),
      [SG_CUSTOM_FIELDS.joined]: user.createdAt,
    }

    if (userRoleContext.hasRole('volunteer')) {
      contactListId = config.sendgrid.contactList.volunteers
      const volunteer = { ...user }

      if (volunteer.volunteerPartnerOrg) {
        customFields[SG_CUSTOM_FIELDS.volunteerPartnerOrg] =
          volunteer.volunteerPartnerOrg
        customFields[SG_CUSTOM_FIELDS.volunteerPartnerOrgDisplay] = (
          await getFullVolunteerPartnerOrgByKey(volunteer.volunteerPartnerOrg)
        ).key
      }
    }
    if (userRoleContext.hasRole('student')) {
      contactListId = config.sendgrid.contactList.students
      const student = { ...user }
      if (student.studentGradeLevel)
        customFields[SG_CUSTOM_FIELDS.studentGradeLevel] =
          student.studentGradeLevel
      if (student.studentPartnerOrg) {
        customFields[SG_CUSTOM_FIELDS.studentPartnerOrg] =
          student.studentPartnerOrg
        customFields[SG_CUSTOM_FIELDS.studentPartnerOrgDisplay] = (
          await getFullStudentPartnerOrgByKey(student.studentPartnerOrg)
        ).key
      }
      if (productFlags?.fallIncentiveEnrollmentAt) {
        customFields[SG_CUSTOM_FIELDS.fallIncentiveEnrollmentAt] =
          productFlags.fallIncentiveEnrollmentAt
      }
    }
    if (userRoleContext.hasRole('teacher')) {
      contactListId = config.sendgrid.contactList.teachers
    }
    contacts.push({
      first_name: user.firstName,
      last_name: user.lastName,
      email: user.email,
      custom_fields: customFields,
    })
  }
  if (!contacts.length) return

  const data = {
    list_ids: [contactListId],
    contacts,
  }
  const response = await putContact(JSON.stringify(data))
  return response.data.job_id
}

async function searchContact(email: string): Promise<any> {
  const response = await getContact(email)
  const {
    data: { result },
  } = response
  const [contact] = result
  return contact
}

async function deleteContact(contactId: string): Promise<any> {
  return await sgDeleteContact(contactId)
}

export async function deleteContactByEmail(email: string): Promise<void> {
  const contact = await searchContact(email)
  if (contact) {
    await deleteContact(contact.id)
  }
}

type SendGridJobStatus = {
  id: string
  status: 'pending' | 'completed' | 'failed' | 'processing'
  results: {
    requested_count: number
    updated_count: number
  }
  errors?: Array<{
    field?: string
    message: string
  }>
  job_type: string
  created_at: string
  updated_at: string
}

export async function checkContactJobStatus(
  jobId: string
): Promise<SendGridJobStatus> {
  const response = await axios.get(
    `https://api.sendgrid.com/v3/marketing/contacts/imports/${jobId}`,
    options
  )

  return response.data
}

export async function sendReportedDirectMessageAlert(data: {
  reportId: Uuid
  conversationId: Uuid
  reportedUserId: Uuid
  reportedByEmail: string
  reportReason: string
  reportMessage?: string
}): Promise<void> {
  // Reuse the session report email template for DM reports
  await sendEmail(
    config.mail.receivers.staff,
    config.mail.senders.noreply,
    'UPchieve',
    config.sendgrid.reportedSessionAlertTemplate,
    {
      sessionId: `DM conversation ${data.conversationId}`,
      sessionAdminLink: buildAppLink(
        `admin/direct-messages/${data.conversationId}`
      ),
      reportedByEmail: data.reportedByEmail,
      reportReason: data.reportReason,
      reportMessage: data.reportMessage ?? '',
    }
  )
}

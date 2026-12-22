import { Ulid } from '../models/pgUtils'
import { VERIFICATION_METHOD, VERIFICATION_TYPE } from '../constants'
import {
  asBoolean,
  asEnum,
  asFactory,
  asOptional,
  asString,
} from '../utils/type-utils'
import isValidEmail from '../utils/is-valid-email'
import {
  AlreadyInUseError,
  InputError,
  LookupError,
  TwilioError,
} from '../models/Errors'
import * as StudentService from './StudentService'
import * as MailService from './MailService'
import * as AccountVerificationClient from '../clients/twilio'
import {
  getUserIdByEmail,
  getUserIdByPhone,
  updateUserProxyEmail,
  updateUserVerifiedInfoById,
} from '../models/User/queries'
import isValidInternationalPhoneNumber from '../utils/is-valid-international-phone-number'
import * as UserService from './UserService'
import * as NTHSGroupsRepo from '../models/NTHSGroups'
import logger from '../logger'
import { UserContactInfo } from '../models/User'

export interface InitiateVerificationData {
  sendTo: string
  verificationMethod: VERIFICATION_METHOD
  verificationType?: VERIFICATION_TYPE
}

export const asInitiateVerificationData = asFactory<InitiateVerificationData>({
  sendTo: asString,
  verificationMethod: asEnum(VERIFICATION_METHOD),
  verificationType: asOptional(asEnum(VERIFICATION_TYPE)),
})

export interface ConfirmVerificationData {
  sendTo: string
  verificationMethod: VERIFICATION_METHOD
  verificationCode: string
  forSignup?: boolean
  verificationType?: VERIFICATION_TYPE
}

export const asConfirmVerificationData = asFactory<ConfirmVerificationData>({
  sendTo: asString,
  verificationMethod: asEnum(VERIFICATION_METHOD),
  verificationCode: asString,
  forSignup: asOptional(asBoolean),
  verificationType: asOptional(asEnum(VERIFICATION_TYPE)),
})

// We're gradually refactoring to use `verificationType` for clearer logic.
// For backward compatibility, if verificationType is not provided, we use the verificationMethod directly
function getVerificationMethod(
  verificationType?: VERIFICATION_TYPE,
  verificationMethod?: VERIFICATION_METHOD
): VERIFICATION_METHOD {
  if (!verificationType && !verificationMethod)
    throw new Error('Verification type or verification method must be provided')
  if (!verificationType && verificationMethod) return verificationMethod

  switch (verificationType) {
    case VERIFICATION_TYPE.PHONE_NUMBER:
      return VERIFICATION_METHOD.SMS
    case VERIFICATION_TYPE.EMAIL_FOR_SIGNUP:
    case VERIFICATION_TYPE.EMAIL_FOR_PROXY_EMAIL:
    case VERIFICATION_TYPE.EMAIL_FOR_EMAIL:
      return VERIFICATION_METHOD.EMAIL
    default:
      throw new Error('Unknown verification type')
  }
}

export async function initiateVerification(
  user: UserContactInfo,
  data: InitiateVerificationData
): Promise<void> {
  const { id: userId, firstName } = user
  const {
    sendTo,
    verificationMethod: initialVerificationMethod,
    verificationType,
  } = data

  const verificationMethod = getVerificationMethod(
    verificationType,
    initialVerificationMethod
  )

  const logData = {
    userId,
    verificationMethod,
  }

  const isPhoneVerification = verificationMethod === VERIFICATION_METHOD.SMS
  let existingUserId: Ulid | undefined

  if (isPhoneVerification) {
    if (!isValidInternationalPhoneNumber(sendTo)) {
      logger.warn('Invalid phone number provided for verification.', logData)
      throw new InputError('Must supply a valid phone number')
    }
    existingUserId = await getUserIdByPhone(sendTo)
  } else {
    // email verification
    if (!isValidEmail(sendTo)) {
      logger.warn('Invalid email provided for verification.', logData)
      throw new InputError('Must supply a valid email address')
    }
    const existingUser = await getUserIdByEmail(sendTo)
    existingUserId = existingUser?.id
    if (
      verificationType === VERIFICATION_TYPE.EMAIL_FOR_PROXY_EMAIL &&
      existingUser?.email.toLowerCase() === sendTo.toLowerCase()
    ) {
      throw new InputError(
        'Your secondary email cannot be the same as your primary email'
      )
    }

    if (
      // TODO: Refactor so that we only need to check against EMAIL_FOR_SIGNUP
      verificationType !== VERIFICATION_TYPE.EMAIL_FOR_PROXY_EMAIL &&
      verificationType !== VERIFICATION_TYPE.EMAIL_FOR_EMAIL &&
      !existingUserId
    ) {
      logger.warn('Email addresses in verify did not match.', {
        ...logData,
        existingUserId,
      })
      throw new LookupError(
        'The email address you entered does not match your account email address'
      )
    }
  }

  // Make sure the user from DB matches the one in the request
  if (existingUserId && !(userId === existingUserId)) {
    logger.warn(
      `Cannot complete verification - phone or email is already in use`,
      logData
    )
    throw new AlreadyInUseError(
      'The phone number or email address provided for verification is already in use'
    )
  }

  await sendVerificationCode(sendTo, verificationMethod, firstName, userId)
}

export async function sendVerificationCode(
  sendTo: string,
  verificationMethod: VERIFICATION_METHOD,
  firstName: string,
  userId: Ulid
): Promise<void> {
  try {
    await AccountVerificationClient.sendVerification(
      sendTo,
      verificationMethod,
      firstName,
      userId
    )
  } catch (err) {
    const error = err as {
      message: string
      status: number
    }
    logger.error('Failed to send Twilio verification code.', {
      err,
      userId,
      verificationMethod,
    })
    throw new TwilioError(
      error.message ?? 'Could not send verification',
      error.status
    )
  }
}

export async function checkVerificationCode(
  sendTo: string,
  verificationCode: string
): Promise<boolean> {
  const VERIFICATION_CODE_LENGTH = 6
  if (
    verificationCode.length !== VERIFICATION_CODE_LENGTH ||
    isNaN(Number(verificationCode))
  )
    throw new InputError('Must enter a valid 6-digit validation code')

  try {
    return await AccountVerificationClient.confirmVerification(
      sendTo,
      verificationCode
    )
  } catch (err) {
    const error = err as {
      message: string
      status: number
    }
    throw new TwilioError(
      error.message ?? 'Could not confirm verification code',
      error.status ?? 500
    )
  }
}

async function sendOnboardingEmails(userId: Ulid): Promise<void> {
  const user = await UserService.getUserContactInfo(userId)
  if (!user) return

  if (user.roleContext.isActiveRole('volunteer')) {
    if (user.volunteerPartnerOrg) {
      await MailService.sendPartnerVolunteerWelcomeEmail(
        user.email,
        user.firstName
      )
    } else {
      const chapter = await NTHSGroupsRepo.getNTHSWelcomeEmailContext(userId)
      if (chapter) {
        await MailService.sendNTHSMemberWelcomeEmail(
          user.email,
          user.firstName,
          chapter.chapterName,
          chapter.presidentFirstName || 'your chapter president'
        )
      } else {
        await MailService.sendOpenVolunteerWelcomeEmail(
          user.email,
          user.firstName
        )
      }
    }
  } else if (user.roleContext.isActiveRole('student')) {
    await MailService.sendStudentOnboardingWelcomeEmail(
      user.email,
      user.firstName
    )
    await StudentService.queueOnboardingEmails(user.id)
  } else if (user.roleContext.isActiveRole('teacher')) {
    await MailService.sendTeacherOnboardingWelcomeEmail(
      user.email,
      user.firstName
    )
  }
}

export async function confirmVerification(
  user: UserContactInfo,
  data: ConfirmVerificationData
): Promise<boolean> {
  const userId = user.id
  const {
    sendTo,
    verificationMethod: initialVerificationMethod,
    verificationCode,
    forSignup = true,
    verificationType,
  } = data

  const verificationMethod = getVerificationMethod(
    verificationType,
    initialVerificationMethod
  )

  const shouldSendOnboardingEmails = forSignup ?? true
  const isPhoneVerification = verificationMethod === VERIFICATION_METHOD.SMS

  const isVerified = await checkVerificationCode(sendTo, verificationCode)

  if (isVerified) {
    if (verificationType === VERIFICATION_TYPE.EMAIL_FOR_PROXY_EMAIL)
      await updateUserProxyEmail(userId, sendTo)
    else await updateUserVerifiedInfoById(userId, sendTo, isPhoneVerification)
    if (shouldSendOnboardingEmails) {
      await sendOnboardingEmails(userId)
    }
  }

  if (isVerified && forSignup) {
    logger.info('Account verified', { userId })
  }

  return isVerified
}

import { FEATURE_FLAGS } from '../constants'
import { client as productClient } from '../clients/product-client'
import { timeLimit } from '../utils/time-limit'
import type { Uuid } from '../types/shared'

async function isFeatureEnabled(
  featureFlagName: FEATURE_FLAGS,
  userId: Uuid,
  waitInMs?: number
): Promise<boolean | undefined> {
  return await timeLimit({
    promise: productClient.isFeatureEnabled(featureFlagName, userId),
    fallbackReturnValue: false,
    timeLimitReachedErrorMessage: `Posthog: 'isFeatureEnabled' did not receive response for feature flag '${featureFlagName}'.`,
    waitInMs,
  })
}

async function getFeatureFlagVariant(
  featureFlagName: FEATURE_FLAGS,
  userId: Uuid,
  waitInMs?: number
): Promise<string | boolean | undefined> {
  return await timeLimit({
    promise: productClient.getFeatureFlag(featureFlagName, userId),
    fallbackReturnValue: false,
    timeLimitReachedErrorMessage: `Posthog: 'getFeatureFlag' did not receive response for feature flag '${featureFlagName}'.`,
    waitInMs,
  })
}

export async function getFeatureFlagPayload(
  featureFlagName: FEATURE_FLAGS,
  userId: Uuid,
  waitInMs?: number
) {
  return await timeLimit({
    promise: productClient.getFeatureFlagPayload(featureFlagName, userId),
    fallbackReturnValue: false,
    timeLimitReachedErrorMessage: `Posthog: 'getFeatureFlagPayload' did not receive response for feature flag '${featureFlagName}'.`,
    waitInMs,
  })
}

export async function getAllFlagsForId(
  id: Uuid,
  personProperties: Record<string, unknown>,
  waitInMs?: number
) {
  return await timeLimit({
    promise: productClient.getAllFlagsAndPayloads(id, {
      // PostHog has the wrong type for this. It should be similar to their JS SDK
      // where the type should be Record<string, any>
      // https://github.com/PostHog/posthog-js-lite/issues/194
      // @ts-expect-error
      personProperties,
    }),
    fallbackReturnValue: {
      featureFlags: {},
      featureFlagPayloads: {},
    },
    timeLimitReachedErrorMessage: `Posthog: 'getAllFlagsForId' did not receive response.`,
    waitInMs,
  })
}

export async function getUsingOurPlatformFlag(userId: Uuid) {
  return await isFeatureEnabled(FEATURE_FLAGS.USING_OUR_PLATFORM, userId)
}

export async function getCollegeListWorkSheetFlag(userId: Uuid) {
  return await isFeatureEnabled(FEATURE_FLAGS.COLLEGE_LIST_WORKSHEET, userId)
}

export type FallIncentiveFlagPayload = {
  incentiveStartDate: Date
  maxQualifiedSessionsPerUser: number
  maxQualifiedSessionsPerWeek?: number
}

export async function getFallIncentiveProgramPayload(
  userId: Uuid
): Promise<FallIncentiveFlagPayload | null> {
  const payload = await getFeatureFlagPayload(
    FEATURE_FLAGS.FALL_INCENTIVE_PROGRAM,
    userId
  )
  if (!payload) return null
  if (!payload.maxQualifiedSessionsPerWeek)
    payload.maxQualifiedSessionsPerWeek = 1
  return {
    incentiveStartDate: new Date(payload.incentiveStartDate),
    maxQualifiedSessionsPerWeek: payload.maxQualifiedSessionsPerWeek,
    maxQualifiedSessionsPerUser: payload.maxQualifiedSessionsPerUser,
  }
}

export async function getTeacherGettingStartedAssignmentFlag(userId: Uuid) {
  return await isFeatureEnabled(
    FEATURE_FLAGS.TEACHER_GETTING_STARTED_ASSIGNMENT,
    userId
  )
}

export async function getSessionSummaryFeatureFlag(userId: Uuid) {
  return await isFeatureEnabled(FEATURE_FLAGS.GET_SESSION_SUMMARY, userId)
}

export async function getStudentCreationDisabledFeatureFlag(userId: Uuid) {
  return await isFeatureEnabled(FEATURE_FLAGS.DISABLE_STUDENT_CREATION, userId)
}

export async function isZwibserveEnabled(userId: Uuid) {
  return isFeatureEnabled(FEATURE_FLAGS.ZWIBSERVE, userId)
}

export async function isNthsChapterRenewalEnabled(userId: Uuid) {
  return isFeatureEnabled(FEATURE_FLAGS.NTHS_CHAPTER_RENEWAL, userId)
}

export async function isStudentCoachModeBlocked(userId: Uuid) {
  return isFeatureEnabled(FEATURE_FLAGS.BLOCK_STUDENT_COACH_MODE, userId)
}

export async function getStemProgressReportEnabled(userId: Uuid) {
  return await isFeatureEnabled(
    FEATURE_FLAGS.STEM_PROGRESS_REPORT,
    userId,
    1000 * 5
  )
}

export async function isStudentSessionSummaryEnabled(userId: Uuid) {
  return isFeatureEnabled(FEATURE_FLAGS.STUDENT_SESSION_SUMMARY, userId)
}

export async function isVolunteerAsyncEssayReviewEnabled(userId: Uuid) {
  return isFeatureEnabled(FEATURE_FLAGS.VOLUNTEER_ASYNC_ESSAY_REVIEW, userId)
}

export async function isAsyncEssayReviewEmailNotificationsEnabled(
  userId: Uuid
) {
  return isFeatureEnabled(
    FEATURE_FLAGS.VOLUNTEER_ASYNC_ESSAY_REVIEW_EMAIL_NOTIFICATIONS,
    userId
  )
}

export async function getPhotoDnaMatchCheckFlag(userId: Uuid) {
  return isFeatureEnabled(FEATURE_FLAGS.PHOTODNA_MATCH_CHECK, userId)
}

export async function blockSessionImageUpload(userId: Uuid) {
  return isFeatureEnabled(FEATURE_FLAGS.BLOCK_SESSION_IMAGE_UPLOAD, userId)
}

export async function blockScreenshare(userId: Uuid) {
  return isFeatureEnabled(FEATURE_FLAGS.BLOCK_SCREENSHARE, userId)
}

export async function blockAudioCall(userId: Uuid) {
  return isFeatureEnabled(FEATURE_FLAGS.BLOCK_AUDIO_CALL, userId)
}

export async function getSessionHoldsCoachFeatureFlag(
  coachId: Uuid
): Promise<boolean> {
  return (
    (await isFeatureEnabled(FEATURE_FLAGS.SESSION_HOLDS_COACH, coachId)) ??
    false
  )
}

export async function getSessionHoldsStudentFeatureFlag(
  studentId: Uuid
): Promise<boolean> {
  return (
    (await isFeatureEnabled(FEATURE_FLAGS.SESSION_HOLDS_STUDENT, studentId)) ??
    false
  )
}

type SessionHoldsStudentFlagPayload = {
  subjects: string[]
}
export async function getSessionHoldsStudentFeatureFlagPayload(
  studentId: Uuid
): Promise<SessionHoldsStudentFlagPayload> {
  const payload = await getFeatureFlagPayload(
    FEATURE_FLAGS.SESSION_HOLDS_STUDENT,
    studentId
  )
  if (!payload) {
    return { subjects: [] }
  }
  return payload
}

export async function isSessionOffersEnabled(
  studentId: Uuid
): Promise<boolean> {
  return (
    (await isFeatureEnabled(FEATURE_FLAGS.SESSION_OFFERS, studentId)) ?? false
  )
}

export async function getNthsStudentConversionChapterId(
  userId: Uuid
): Promise<string | undefined> {
  const payload = await getFeatureFlagPayload(
    FEATURE_FLAGS.STUDENT_TO_VOLUNTEER_HOURS_PAGE,
    userId
  )
  return typeof payload?.chapterId === 'string' ? payload.chapterId : undefined
}

// the control variant counts as enabled, so compare the variant itself
export async function isInSessionOffersTestGroup(
  coachId: Uuid
): Promise<boolean> {
  return (
    (await getFeatureFlagVariant(
      FEATURE_FLAGS.SESSION_OFFERS_COACH,
      coachId
    )) === 'test'
  )
}

export async function isImpactStudyPrePostEnabled(userId: Uuid) {
  return isFeatureEnabled(FEATURE_FLAGS.IMPACT_STUDY_PRE_POST, userId)
}

export async function isDirectMessagesEnabled(userId: Uuid): Promise<boolean> {
  return (
    (await isFeatureEnabled(FEATURE_FLAGS.DIRECT_MESSAGES, userId)) ?? false
  )
}

export async function isVolunteersShareOnlineStatusEnabled(
  userId: Uuid
): Promise<boolean> {
  return (
    (await isFeatureEnabled(
      FEATURE_FLAGS.VOLUNTEERS_SHARE_ONLINE_STATUS,
      userId
    )) ?? false
  )
}

export async function isCoachAvailabilitySharingPromptEnabled(userId: Uuid) {
  return (
    (await isFeatureEnabled(
      FEATURE_FLAGS.COACH_AVAILABILITY_SHARING_PROMPT,
      userId
    )) ?? false
  )
}

export async function isCoachAvailabilityStudentEnabled(
  userId: Uuid
): Promise<boolean> {
  return (
    (await isFeatureEnabled(
      FEATURE_FLAGS.COACH_AVAILABILITY_STUDENT,
      userId
    )) ?? false
  )
}

export async function isStudentRequestSpecificVolunteerSessionsEnabled(
  userId: Uuid
): Promise<boolean> {
  return (
    (await isFeatureEnabled(
      FEATURE_FLAGS.STUDENT_REQUEST_SPECIFIC_VOLUNTEER_SESSIONS,
      userId
    )) ?? false
  )
}

export async function getLanguageTranslationFlag(
  userId: Uuid
): Promise<boolean> {
  return (
    (await isFeatureEnabled(FEATURE_FLAGS.LANGUAGE_TRANSLATION, userId)) ??
    false
  )
}

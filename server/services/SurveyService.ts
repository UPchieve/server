import type { Uuid } from '../types/shared'
import {
  getPresessionSurveyResponse,
  getUserPostsessionSurveyResponses,
  PostsessionSurveyGoalResponse,
  saveUserSurveyAndSubmissions,
  SimpleSurveyResponse,
  SurveyQueryResponse,
  SurveyQuestionDefinition,
  SurveyResponseDefinition,
  getSimpleSurveyDefinition,
  getLatestUserSubmissionsForSurveyBySurveyType,
  getLatestUserSubmissionsForSurveyBySurveyId,
  SurveyUserResponseDefinition,
  getSurveyIdForLatestImpactStudySurveySubmission,
  getSimpleSurveyDefinitionBySurveyId,
  getSurveyTypeFromSurveyTypeId,
} from '../models/Survey'
import * as SessionRepo from '../models/Session'
import * as SurveyRepo from '../models/Survey'
import * as UserService from '../services/UserService'
import * as UserRolesService from '../services/UserRolesService'
import { getTotalSessionsByUserId } from '../models/User'
import { SaveUserSurvey, SaveUserSurveySubmission } from '../models/Survey'
import {
  asArray,
  asEnum,
  asFactory,
  asNumber,
  asOptional,
  asString,
} from '../utils/type-utils'
import { USER_ROLES_TYPE, USER_ROLES } from '../constants'
import { createHash } from 'crypto'
import { partition } from 'lodash'
import { processFeedbackMetrics } from './SessionFlagsService'
import { TransactionClient } from '../db'
import QueueService from './QueueService'
import { POST_SESSION_SURVEYS } from '../constants/surveys'
import { isImpactStudyPrePostEnabled } from './FeatureFlagService'
import logger from '../logger'
import { getSubjectAndTopic } from '../models/Subjects'

export const asSurveySubmissions = asFactory<SaveUserSurveySubmission>({
  questionId: asNumber,
  responseChoiceId: asOptional(asNumber),
  openResponse: asString,
})

export type SaveSurveyAndSubmissions = SaveUserSurvey & {
  submissions: SaveUserSurveySubmission[]
  volunteerFeedbackForStudent?: string
}

export const asSaveUserSurveyAndSubmissions =
  asFactory<SaveSurveyAndSubmissions>({
    surveyId: asNumber,
    sessionId: asOptional(asString),
    progressReportId: asOptional(asString),
    surveyTypeId: asNumber,
    submissions: asArray(asSurveySubmissions),
    volunteerFeedbackForStudent: asOptional(asString),
  })

/** At each step (display priority), ask the questions tagged with the construct, else the untagged ones. */
export function questionsForConstruct<
  Q extends Pick<SurveyQuestionDefinition, 'displayPriority' | 'tags'>,
>(questions: Q[], construct?: string): Q[] {
  const isForConstruct = (q: Q) => q.tags.some((tag) => tag === construct)
  const stepsWithAConstructQuestion = new Set(
    questions.filter(isForConstruct).map((q) => q.displayPriority)
  )
  return questions.filter((q) =>
    q.tags.length
      ? isForConstruct(q)
      : !stepsWithAConstructQuestion.has(q.displayPriority)
  )
}

/** The construct the student's next pre-session survey asks. */
export async function constructForStudent(
  studentId: Uuid,
  questions: Pick<SurveyQuestionDefinition, 'tags'>[]
): Promise<string | undefined> {
  if (!(await isImpactStudyPrePostEnabled(studentId))) return undefined
  return nextConstruct(await SurveyRepo.getConstructsAsked(studentId), {
    studentId,
    constructs: [...new Set(questions.flatMap((q) => q.tags))],
  })
}

/**
 * Each round of sessions asks every construct once, in an order shuffled per student, and a round never starts
 * with the construct the last one ended on.
 */
export function nextConstruct(
  asked: string[],
  { studentId, constructs }: { studentId: Uuid; constructs: string[] }
): string | undefined {
  const askedThisRound = asked.slice(
    asked.length - (asked.length % constructs.length)
  )
  const left = constructs.filter((c) => !askedThisRound.includes(c))
  const options =
    left.length > 1 ? left.filter((c) => c !== asked.at(-1)) : left
  if (!options.length) return undefined
  options.sort()
  const hash = createHash('sha256')
    .update(`${studentId}:${asked.length}:${options.join(',')}`)
    .digest()
  return options[hash.readUInt32BE(0) % options.length]
}

export async function getPresessionSurveyDefinition(
  userId: Uuid,
  subjectName: string
): Promise<SurveyQueryResponse> {
  const survey = await getSimpleSurveyDefinition('presession', subjectName)
  const construct = await constructForStudent(userId, survey.survey)
  return { ...survey, survey: questionsForConstruct(survey.survey, construct) }
}

export type VolunteerContextResponse = {
  totalStudentSessions: number
  responses: SimpleSurveyResponse[]
}

export async function getContextSharingForVolunteer(
  sessionId: Uuid
): Promise<VolunteerContextResponse> {
  const responses = await getPresessionSurveyResponse(sessionId)
  const session = await SessionRepo.getSessionById(sessionId)
  const totalStudentSessions = await getTotalSessionsByUserId(session.studentId)
  return {
    totalStudentSessions,
    responses,
  }
}

const FIVE_MINUTES = 1000 * 60 * 5

export async function saveUserSurvey(
  userId: Uuid,
  data: SaveSurveyAndSubmissions,
  tc?: TransactionClient
): Promise<void> {
  const userSurvey = {
    surveyId: data.surveyId,
    sessionId: data.sessionId,
    surveyTypeId: data.surveyTypeId,
    progressReportId: data.progressReportId,
  }
  // Filter out responses the user didn't answer.
  const submissions = data.submissions.filter((submission) => {
    const hasResponseChoice = submission.responseChoiceId !== null
    const hasOpenResponse = submission.openResponse?.trim()
    return hasResponseChoice || hasOpenResponse
  })
  await saveUserSurveyAndSubmissions(userId, userSurvey, submissions, tc)

  // Only process feedback metrics for post-session surveys.
  if (userSurvey.sessionId) {
    const surveyType = await getSurveyTypeFromSurveyTypeId(
      userSurvey.surveyTypeId
    )
    if (surveyType === 'postsession') {
      await processFeedbackMetrics(userSurvey.sessionId)

      const role = await UserRolesService.getRoleContext(userId)

      if (role.activeRole === USER_ROLES.STUDENT) {
        await QueueService.add(
          'MaybeSendStudentFeedbackToVolunteer',
          { delay: FIVE_MINUTES },
          { sessionId: userSurvey.sessionId }
        )
      }
    }
  }
}

export type PostsessionSurveyRatingsMetric = {
  selfReportedStudentRating: {
    total: number
    average: number
  }
  selfReportedVolunteerRating: {
    total: number
    average: number
  }
  partnerReportedStudentRating: {
    total: number
    average: number
  }
  partnerReportedVolunteerRating: {
    total: number
    average: number
  }
  // Legacy values
  selfReportedRating: {
    total: number
    average: number
  }
  partnerReportedRating: {
    total: number
    average: number
  }
}
export const getUserPostsessionGoalRatingsMetrics = async (
  userId: string
): Promise<PostsessionSurveyRatingsMetric> => {
  const surveyResponses = await getUserPostsessionSurveyResponses(userId)
  const legacyRole = (await UserRolesService.getRoleContext(userId)).legacyRole

  const getAverage = (ratings: PostsessionSurveyGoalResponse[]): number => {
    if (!ratings.length) return 0
    return ratings.reduce((acc, next) => acc + next.score, 0) / ratings.length
  }

  const [selfSubmissions, partnerSubmissions] = partition(
    surveyResponses,
    (r) => r.submitterUserId === userId
  )

  const [selfRatingAsStudent, selfRatingAsVolunteer] = partition(
    selfSubmissions,
    (r) => r.roleInSession === 'student'
  )
  const [partnerRatingAsVolunteer, partnerRatingAsStudent] = partition(
    partnerSubmissions,
    (r) => r.roleInSession === 'volunteer'
  )

  const selfReportedStudentRating = {
    total: selfRatingAsStudent.length,
    average: getAverage(selfRatingAsStudent),
  }
  const selfReportedVolunteerRating = {
    total: selfRatingAsVolunteer.length,
    average: getAverage(selfRatingAsVolunteer),
  }
  const partnerReportedStudentRating = {
    total: partnerRatingAsVolunteer.length,
    average: getAverage(partnerRatingAsVolunteer),
  }
  const partnerReportedVolunteerRating = {
    total: partnerRatingAsStudent.length,
    average: getAverage(partnerRatingAsStudent),
  }

  return {
    selfReportedStudentRating,
    selfReportedVolunteerRating,
    partnerReportedStudentRating,
    partnerReportedVolunteerRating,
    // Legacy values
    selfReportedRating:
      legacyRole === 'student'
        ? selfReportedStudentRating
        : selfReportedVolunteerRating,
    partnerReportedRating:
      legacyRole === 'student'
        ? partnerReportedStudentRating
        : partnerReportedVolunteerRating,
  }
}

export const asUserRole = asEnum<USER_ROLES_TYPE>(USER_ROLES)

export function parseUserRole(param: string) {
  const cleanedInput = asUserRole(param)
  return cleanedInput
}

export async function getPostsessionSurveyDefinition(
  sessionId: Uuid,
  userRole: USER_ROLES_TYPE
): Promise<SurveyQueryResponse | undefined> {
  // Get the replacement column options.
  const session = await SessionRepo.getSessionById(sessionId)
  const studentName =
    (await UserService.getUserContactInfo(session.studentId))?.firstName ?? ''
  let coachName: string = ''
  if (session.volunteerId) {
    coachName =
      (await UserService.getUserContactInfo(session.volunteerId))?.firstName ??
      ''
  }
  const subjectAndTopic = await getSubjectAndTopic(session.subject)
  const subjectName = subjectAndTopic?.subjectDisplayName ?? ''
  const topicName = subjectAndTopic?.topicDisplayName ?? ''
  const studentGoal =
    (await SurveyRepo.getStudentsPresessionGoal(sessionId)) ?? ''

  let surveyId: number | null = null
  let constructAskedBefore: string | undefined

  if (userRole === 'student') {
    surveyId = await getStudentPostsessionSurveyId(session.subjectId)
    // Match this session's pre-session survey, so before and after answers compare.
    const tags = await SurveyRepo.getPresessionAnswerTags(sessionId)
    constructAskedBefore = tags[0]
  }

  const postsessionSurveyDefinitionRaw =
    await SurveyRepo.getPostsessionSurveyDefinition(
      sessionId,
      userRole,
      surveyId
    )
  const postsessionSurveyDefinition = postsessionSurveyDefinitionRaw ?? []
  const survey: SurveyQuestionDefinition[] = []
  for (const question of postsessionSurveyDefinition ?? []) {
    if (
      skipQuestion(
        question.firstReplacementColumn,
        question.secondReplacementColumn
      )
    ) {
      continue
    }

    question.questionText = question.questionText
      .replace(/%s/, getReplacementText(question.firstReplacementColumn))
      .replace(/%s/, getReplacementText(question.secondReplacementColumn))
    survey.push({
      questionId: question.questionId,
      questionText: question.questionText,
      displayPriority: question.displayPriority,
      questionType: question.questionType,
      display: question.display,
      tags: question.tags,
      responses: (question.responses as SurveyResponseDefinition[]).sort(
        (a, b) =>
          (a.responseDisplayPriority ?? 0) - (b.responseDisplayPriority ?? 0)
      ),
    })
  }

  if (postsessionSurveyDefinition.length) {
    return {
      surveyId: postsessionSurveyDefinition[0].surveyId,
      surveyTypeId: postsessionSurveyDefinition[0].surveyTypeId,
      survey: questionsForConstruct(survey, constructAskedBefore),
    }
  } else {
    logger.warn('Post-session survey is empty. Returning undefined', {
      surveyId,
      userRole,
      sessionId,
    })
  }

  function skipQuestion(first?: string, second?: string) {
    // We wouldn't have a student goal if the student didn't fill out a pre-session survey.
    return (
      (first === 'student_goal' || second === 'student_goal') && !studentGoal
    )
  }

  function getReplacementText(replacementColumn?: string): string {
    if (!replacementColumn) return ''

    switch (replacementColumn) {
      case 'student_name':
        return studentName
      case 'coach_name':
        return coachName
      case 'subject_name':
        return subjectName
      case 'topic_name':
        return topicName
      case 'student_goal':
        return studentGoal
      default:
        return ''
    }
  }
}

export async function getImpactSurveyDefinition() {
  return getSimpleSurveyDefinition('impact-study')
}

export async function getLatestImpactStudySurveyResponses(
  userId: Uuid
): Promise<SurveyQueryResponse | undefined> {
  const latestImpactSurveyId =
    await getSurveyIdForLatestImpactStudySurveySubmission(userId)
  if (!latestImpactSurveyId) return

  const [submissions, survey] = await Promise.all([
    getLatestUserSubmissionsForSurveyBySurveyType(userId, 'impact-study'),
    getSimpleSurveyDefinitionBySurveyId(latestImpactSurveyId),
  ])

  const surveyWithSubmissions = survey.survey.map((question) => {
    const matchingSubmission = submissions.find(
      (submission) => submission.questionId === question.questionId
    )

    const userResponse = matchingSubmission
      ? ({
          responseId: matchingSubmission.responseId,
          response: matchingSubmission.response,
        } as SurveyUserResponseDefinition)
      : undefined

    return {
      ...question,
      userResponse,
    }
  })

  return {
    ...survey,
    survey: surveyWithSubmissions,
  }
}

export async function getLatestUserSubmissionsForSurveyId(
  userId: Uuid,
  surveyId: number,
  tc?: TransactionClient
) {
  return getLatestUserSubmissionsForSurveyBySurveyId(userId, surveyId, tc)
}

export async function getStudentFeedbackForSession(
  sessionId: Uuid,
  tc?: TransactionClient
) {
  return SurveyRepo.getStudentFeedbackForSession(sessionId, tc)
}

type ClassifedFeedback = {
  isPositive: boolean
  feedback: {
    response?: string
    howMuchDidYourCoachPushYouToDoYourBestWorkToday?: number
    howSupportiveWasYourCoachToday?: number
  }
}

export function classifyFeedback(
  feedback: Awaited<ReturnType<typeof getStudentFeedbackForSession>>,
  minimumScore = 5
): ClassifedFeedback {
  if (!feedback) {
    return { isPositive: false, feedback: {} }
  }

  const {
    howMuchDidYourCoachPushYouToDoYourBestWorkToday,
    howSupportiveWasYourCoachToday,
    response,
  } = feedback

  const classifedFeedback: ClassifedFeedback = {
    isPositive:
      Number(howMuchDidYourCoachPushYouToDoYourBestWorkToday) >= minimumScore ||
      Number(howSupportiveWasYourCoachToday) >= minimumScore,
    feedback: {} as ClassifedFeedback['feedback'],
  }
  if (Number(howMuchDidYourCoachPushYouToDoYourBestWorkToday) >= minimumScore) {
    classifedFeedback.feedback.howMuchDidYourCoachPushYouToDoYourBestWorkToday =
      howMuchDidYourCoachPushYouToDoYourBestWorkToday
  }

  if (Number(howSupportiveWasYourCoachToday) >= minimumScore) {
    classifedFeedback.feedback.howSupportiveWasYourCoachToday =
      howSupportiveWasYourCoachToday
  }

  if (response && response.length) {
    classifedFeedback.feedback.response = response
  }

  return classifedFeedback
}

async function getStudentPostsessionSurveyId(
  subjectId: number
): Promise<number | null> {
  for (const surveyName of [
    POST_SESSION_SURVEYS.STUDENT_ACADEMICS,
    POST_SESSION_SURVEYS.STUDENT_COLLEGE_COUNSELING,
  ]) {
    const surveyId = await SurveyRepo.getNewestPostsessionSurveyId(
      subjectId,
      surveyName
    )
    if (surveyId) return surveyId
  }
  return SurveyRepo.getSurveyIdByName(POST_SESSION_SURVEYS.STUDENT_DEFAULT)
}

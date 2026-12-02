import { getClient, getRoClient, TransactionClient } from '../../db'
import { RepoCreateError, RepoDeleteError, RepoReadError } from '../Errors'
import { isWriteOk, makeSomeRequired } from '../pgUtils'
import * as pgQueries from './pg.queries'
import {
  SaveUserSurveySubmission,
  SaveUserSurvey,
  SurveyQueryResponse,
  SurveyResponseDefinition,
  SurveyQuestionDefinition,
  SurveyQuestionDisplay,
  SurveyType,
  PostsessionSurveyGoalResponse,
} from './types'
import config from '../../config'
import { USER_ROLES, USER_ROLES_TYPE } from '../../constants'
import _ from 'lodash'
import { asNumber } from '../../utils/type-utils'
import type { Uuid } from '../../types/shared'

export async function saveUserSurveyAndSubmissions(
  userId: Uuid,
  surveyData: SaveUserSurvey,
  submissions: SaveUserSurveySubmission[],
  tc: TransactionClient = getClient()
): Promise<void> {
  try {
    const result = await pgQueries.saveUserSurvey.run(
      {
        surveyId: surveyData.surveyId,
        userId,
        sessionId: surveyData.sessionId ?? undefined,
        progressReportId: surveyData.progressReportId ?? undefined,
        surveyTypeId: surveyData.surveyTypeId,
      },
      tc
    )
    if (!result.length) {
      throw new RepoCreateError('Error upserting user survey')
    }

    const survey = makeSomeRequired(result[0], [
      'createdAt',
      'id',
      'surveyId',
      'surveyTypeId',
      'updatedAt',
      'userId',
    ])
    const errors: string[] = []
    for (const submission of submissions) {
      const result = await pgQueries.saveUserSurveySubmissions.run(
        {
          userSurveyId: survey.id,
          questionId: submission.questionId,
          responseChoiceId: submission.responseChoiceId,
          openResponse: submission.openResponse
            ? submission.openResponse
            : undefined,
        },
        tc
      )
      if (!isWriteOk(result)) {
        errors.push(
          `Insert query for user survey submission ${JSON.stringify(
            submission
          )} did not return ok`
        )
      }
    }
    if (errors.length) throw new RepoReadError(errors.join('\n'))
  } catch (err) {
    throw new RepoCreateError(err)
  }
}

export async function getSurveyIdByName(
  surveyName: string
): Promise<number | null> {
  try {
    const [row] = await pgQueries.getSurveyIdByName.run(
      {
        surveyName,
      },
      getClient()
    )
    return row.id ?? null
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getStudentsPresessionGoal(
  sessionId: Uuid
): Promise<string | undefined> {
  try {
    const result = await pgQueries.getStudentsPresessionGoal.run(
      {
        sessionId,
      },
      getClient()
    )
    if (result.length) return makeSomeRequired(result[0], []).goal
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getSimpleSurveyDefinition(
  surveyType: SurveyType,
  subjectName?: string
): Promise<SurveyQueryResponse> {
  try {
    const result = await pgQueries.getSimpleSurveyDefinition.run(
      { subjectName, surveyType },
      getClient()
    )
    const resultArr = result.map((v) =>
      makeSomeRequired(v, [
        'displayPriority',
        'questionId',
        'questionText',
        'questionType',
        'surveyId',
        'surveyTypeId',
        'tags',
      ])
    )
    return formatSurveyDefinition(resultArr)
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getSimpleSurveyDefinitionBySurveyId(
  surveyId: number,
  tc?: TransactionClient
): Promise<SurveyQueryResponse> {
  try {
    const result = await pgQueries.getSimpleSurveyDefinition.run(
      { surveyId },
      tc ?? getClient()
    )
    const resultArr = result.map((v) =>
      makeSomeRequired(v, [
        'displayPriority',
        'questionId',
        'questionText',
        'questionType',
        'surveyId',
        'surveyTypeId',
        'tags',
      ])
    )
    return formatSurveyDefinition(resultArr)
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getPostsessionSurveyDefinition(
  sessionId: Uuid,
  userRole: USER_ROLES_TYPE,
  surveyId: number | null = null
) {
  try {
    const result = await pgQueries.getPostsessionSurveyDefinitionForSession.run(
      {
        sessionId,
        userRole,
        surveyId,
      },
      getClient()
    )
    if (result.length) {
      return result.map((r) =>
        makeSomeRequired(r, [
          'displayPriority',
          'name',
          'questionId',
          'questionText',
          'questionType',
          'surveyId',
          'surveyTypeId',
          'tags',
        ])
      )
    }
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export type SurveyDefinitionExceptReplacementColumns = {
  surveyId: number
  name?: string
  surveyTypeId: number
  displayPriority: number
  questionId: number
  questionText: string
  questionType: string
  display?: SurveyQuestionDisplay
  responseId?: number
  responseText?: string
  responseDisplayImage?: string
  responseDisplayPriority?: number
  rewardAmount?: number
  tags: string[]
}

export type SurveyReplacementColumn = {
  id: number
  replacementText1?: string
  replacementText2?: string
}

export function formatSurveyDefinition(
  resultArr: SurveyDefinitionExceptReplacementColumns[]
): SurveyQueryResponse {
  const rowsByQuestion = _.groupBy(resultArr, (v) => v.questionId)
  const survey: SurveyQuestionDefinition[] = []
  for (const [question, rows] of Object.entries(rowsByQuestion)) {
    const responses: SurveyResponseDefinition[] = []
    const temp = rows[0]

    let questionText = temp.questionText
    const questionData = {
      questionId: asNumber(question),
      questionText: questionText,
      displayPriority: temp.displayPriority,
      questionType: temp.questionType,
      display: temp.display,
      tags: temp.tags,
    }

    const sortedRows = rows.sort(
      (a, b) =>
        (a.responseDisplayPriority ?? 0) - (b.responseDisplayPriority ?? 0)
    )

    for (const row of sortedRows) {
      if (row.responseId && row.responseText != null) {
        const responseItem: SurveyResponseDefinition = {
          responseId: row.responseId,
          responseText: row.responseText,
          responseDisplayPriority: row.responseDisplayPriority,
          responseDisplayImage: row.responseDisplayImage,
        }
        responses.push(responseItem)
      }
    }
    survey.push({
      ...questionData,
      responses: responses,
    })
  }
  return {
    surveyId: resultArr[0].surveyId,
    surveyTypeId: resultArr[0].surveyTypeId,
    survey: survey.sort((a, b) => a.displayPriority - b.displayPriority),
    rewardAmount: resultArr[0].rewardAmount,
  }
}

export async function getPresessionAnswerTags(
  sessionId: Uuid
): Promise<string[]> {
  try {
    const result = await pgQueries.getPresessionAnswerTags.run(
      { sessionId },
      getClient()
    )
    return result.map((row) => row.name)
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getConstructsAsked(userId: Uuid): Promise<string[]> {
  try {
    const result = await pgQueries.getConstructsAsked.run(
      { userId, minSessionLength: config.minSessionLength },
      getClient()
    )
    return result.map((row) => row.construct)
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export type SimpleSurveyResponse = {
  displayLabel: string
  response: string
  score: number
  displayOrder: number
  questionId: number
  displayImage?: string
  responseId?: number
}

export async function getPresessionSurveyResponse(
  sessionId: string,
  client: TransactionClient = getClient()
): Promise<SimpleSurveyResponse[]> {
  try {
    const result = await pgQueries.getPresessionSurveyResponse.run(
      { sessionId },
      client
    )
    if (result.length)
      return result.map((row) =>
        makeSomeRequired(row, [
          'displayLabel',
          'displayOrder',
          'questionId',
          'response',
          'score',
        ])
      )
    return []
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export type PostsessionSurveyResponse = {
  userRole: string
  questionText: string
  displayLabel: string
  response?: string
  displayOrder: number
  score: number
}

export async function getPostsessionSurveyResponse(
  sessionId: string,
  userRole: USER_ROLES_TYPE,
  client: TransactionClient = getClient()
): Promise<PostsessionSurveyResponse[]> {
  try {
    if (userRole === USER_ROLES.STUDENT) {
      const result = await pgQueries.getStudentPostsessionSurveyResponse.run(
        { sessionId },
        client
      )
      if (result.length)
        return result.map((row) =>
          makeSomeRequired(row, [
            'displayLabel',
            'displayOrder',
            'questionText',
            'score',
            'userRole',
          ])
        )
      return []
    } else {
      const result = await pgQueries.getVolunteerPostsessionSurveyResponse.run(
        { sessionId },
        client
      )
      if (result.length)
        return result.map((row) =>
          makeSomeRequired(row, [
            'displayLabel',
            'displayOrder',
            'questionText',
            'score',
            'userRole',
          ])
        )
      return []
    }
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getPostsessionSurveyResponsesForSessionMetrics(
  sessionId: string
): Promise<PostsessionSurveyResponse[]> {
  try {
    const studentResponses = await getPostsessionSurveyResponse(
      sessionId,
      USER_ROLES.STUDENT
    )
    const volunteerResponses = await getPostsessionSurveyResponse(
      sessionId,
      USER_ROLES.VOLUNTEER
    )
    return studentResponses.concat(volunteerResponses)
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getSessionRating(
  sessionId: string,
  userRole: USER_ROLES_TYPE
): Promise<number | undefined> {
  if (userRole === USER_ROLES.STUDENT) {
    const ratings = await pgQueries.getStudentSessionRating.run(
      { sessionId },
      getRoClient()
    )
    const result = ratings.map((rate) => rate.score)
    return result.length ? result[0] : undefined
  }
  const ratings = await pgQueries.getVolunteerSessionRating.run(
    { sessionId },
    getRoClient()
  )
  const result = ratings.map((rate) => rate.score)
  return result.length ? result[0] : undefined
}

export async function deleteDuplicateUserSurveys(): Promise<void> {
  try {
    await pgQueries.deleteDuplicateUserSurveys.run(undefined, getClient())
  } catch (err) {
    throw new RepoDeleteError(err)
  }
}

export async function getProgressReportSurveyResponse(
  userId: Uuid,
  progressReportId: Uuid
): Promise<SimpleSurveyResponse[]> {
  try {
    const result = await pgQueries.getProgressReportSurveyResponse.run(
      { userId, progressReportId },
      getClient()
    )
    if (result.length)
      return result.map((row) =>
        makeSomeRequired(row, [
          'displayLabel',
          'displayOrder',
          'questionId',
          'response',
          'score',
          'userSurveyId',
        ])
      )
    return []
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export const getUserPostsessionSurveyResponses = async (
  userId: string
): Promise<PostsessionSurveyGoalResponse[]> => {
  try {
    const ratings =
      await pgQueries.getPostsessionSurveyResponsesForSessionsByUserId.run(
        {
          userId,
        },
        getRoClient()
      )
    return ratings.map((r) =>
      makeSomeRequired(r, [
        'choiceText',
        'createdAt',
        'roleInSession',
        'score',
        'sessionId',
        'submitterUserId',
        'surveyResponseChoiceId',
      ])
    )
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getLatestUserSubmissionsForSurveyBySurveyType(
  userId: Uuid,
  surveyType: SurveyType
): Promise<SimpleSurveyResponse[]> {
  try {
    const result = await pgQueries.getLatestUserSubmissionsForSurvey.run(
      { userId, surveyType },
      getClient()
    )
    if (result.length)
      return result.map((row) =>
        makeSomeRequired(row, [
          'displayLabel',
          'displayOrder',
          'questionId',
          'response',
          'score',
        ])
      )
    return []
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getLatestUserSubmissionsForSurveyBySurveyId(
  userId: Uuid,
  surveyId: number,
  tc?: TransactionClient
): Promise<SimpleSurveyResponse[]> {
  try {
    const result = await pgQueries.getLatestUserSubmissionsForSurvey.run(
      { userId, surveyId },
      tc ?? getClient()
    )
    if (result.length)
      return result.map((row) =>
        makeSomeRequired(row, [
          'displayLabel',
          'displayOrder',
          'questionId',
          'response',
          'score',
        ])
      )
    return []
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getSurveyIdForLatestImpactStudySurveySubmission(
  userId: Uuid
): Promise<number | undefined> {
  try {
    const result =
      await pgQueries.getSurveyIdForLatestImpactStudySurveySubmission.run(
        { userId },
        getClient()
      )
    if (result.length) return makeSomeRequired(result[0], ['surveyId']).surveyId
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getSurveyTypeFromSurveyTypeId(
  surveyTypeId: number
): Promise<SurveyType | undefined> {
  try {
    const result = await pgQueries.getSurveyTypeFromSurveyTypeId.run(
      { surveyTypeId },
      getClient()
    )
    if (result.length)
      return makeSomeRequired(result[0], ['surveyType'])
        .surveyType as SurveyType
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getStudentFeedbackForSession(
  sessionId: Uuid,
  tc?: TransactionClient
) {
  try {
    const result = await pgQueries.getStudentFeedbackForSession.run(
      { sessionId },
      tc ?? getClient()
    )
    if (result.length) return makeSomeRequired(result[0], ['sessionId'])
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getNewestPostsessionSurveyId(
  subjectId: number,
  surveyName: string
): Promise<number | undefined> {
  try {
    const [row] = await pgQueries.getNewestPostsessionSurveyId.run(
      {
        subjectId,
        surveyName,
      },
      getClient()
    )
    return row?.id
  } catch (err) {
    throw new RepoReadError(err)
  }
}

import expressWs from 'express-ws'
import type { Response } from 'express'
import {
  getStudentsPresessionGoal,
  getSimpleSurveyDefinition,
  getPostsessionSurveyResponse,
  getProgressReportSurveyResponse,
  getSimpleSurveyDefinitionBySurveyId,
} from '../../models/Survey'
import {
  getContextSharingForVolunteer,
  getLatestImpactStudySurveyResponses,
  parseUserRole,
  getImpactSurveyDefinition,
} from '../../services/SurveyService'
import * as SurveyService from '../../services/SurveyService'
import { asNumber, asString, asUlid } from '../../utils/type-utils'
import { extractUser } from '../extract-user'
import { resError } from '../res-error'
import type {
  GetSimpleSurveyResponse,
  PostsessionSurveyResponsePublic,
  PresessionGoalResponse,
  SurveyDefinitionResponse,
  SurveyQueryResponsePublic,
  VolunteerContextResponsePublic,
} from '@upchieve/api-contracts/surveys'
import {
  toPostsessionSurveyResponsePublic,
  toSimpleSurveyResponsePublic,
  toSurveyQueryResponsePublic,
  toVolunteerContextResponsePublic,
} from '../../contracts/surveys.mappers'

// The mobile app sends its multiselect chips both as one row per chip and as a packed row with
// responseChoiceId '' (it compares question ids as strings, so it never removes the packed one).
function withoutEmptyChoiceSubmissions(body: unknown): unknown {
  if (typeof body !== 'object' || body === null) return body
  const { submissions } = body as { submissions?: unknown }
  if (!Array.isArray(submissions)) return body
  return {
    ...body,
    submissions: submissions.filter(
      (s) => (s as { responseChoiceId?: unknown })?.responseChoiceId !== ''
    ),
  }
}

export function routeSurvey(router: expressWs.Router): void {
  router.post('/survey/save', async (req, res: Response<void>) => {
    try {
      const user = extractUser(req)
      const data = SurveyService.asSaveUserSurveyAndSubmissions(
        withoutEmptyChoiceSubmissions(req.body)
      )
      await SurveyService.saveUserSurvey(user.id, data)
      res.sendStatus(200)
    } catch (error) {
      resError(res, error)
    }
  })

  router.get(
    '/survey/presession/:sessionId/goal',
    async (req, res: Response<PresessionGoalResponse>) => {
      const { sessionId } = req.params
      try {
        const goal = await getStudentsPresessionGoal(sessionId)
        res.json({ goal })
      } catch (error) {
        resError(res, error)
      }
    }
  )

  router.get(
    '/survey/presession',
    async (req, res: Response<SurveyQueryResponsePublic>) => {
      try {
        const user = extractUser(req)
        const survey = await SurveyService.getPresessionSurveyDefinition(
          user.id,
          asString(req.query.subject)
        )
        res.json(toSurveyQueryResponsePublic(survey))
      } catch (error) {
        resError(res, error)
      }
    }
  )

  router.get(
    '/survey/presession/response/:sessionId',
    async (req, res: Response<VolunteerContextResponsePublic>) => {
      try {
        const { sessionId } = req.params
        const surveyResponse = await getContextSharingForVolunteer(
          asUlid(sessionId)
        )
        res.json(toVolunteerContextResponsePublic(surveyResponse))
      } catch (error) {
        resError(res, error)
      }
    }
  )

  router.get(
    '/survey/postsession',
    async (req, res: Response<SurveyDefinitionResponse>) => {
      try {
        const { sessionId, role } = req.query
        let parsedRole = parseUserRole(asString(role))
        const survey = await SurveyService.getPostsessionSurveyDefinition(
          asString(sessionId),
          parsedRole
        )
        res.json({
          survey: survey ? toSurveyQueryResponsePublic(survey) : undefined,
        })
      } catch (error) {
        resError(res, error)
      }
    }
  )

  router.get(
    '/survey/postsession/response',
    async (req, res: Response<PostsessionSurveyResponsePublic[]>) => {
      try {
        const { sessionId, role } = req.query
        let parsedRole = parseUserRole(asString(role))
        const surveyResponse = await getPostsessionSurveyResponse(
          asUlid(sessionId),
          parsedRole
        )
        res.json(surveyResponse.map(toPostsessionSurveyResponsePublic))
      } catch (error) {
        resError(res, error)
      }
    }
  )

  router.get(
    '/survey/progress-report',
    async function (req, res: Response<SurveyDefinitionResponse>) {
      try {
        const survey = await getSimpleSurveyDefinition('progress-report')
        res.json({
          survey: survey ? toSurveyQueryResponsePublic(survey) : undefined,
        })
      } catch (err) {
        resError(res, err)
      }
    }
  )

  router.get(
    '/survey/progress-report/:progressReportId/response',
    async function (req, res: Response<GetSimpleSurveyResponse>) {
      try {
        const user = extractUser(req)
        const progressReportId = asString(req.params.progressReportId)
        const survey = await getProgressReportSurveyResponse(
          user.id,
          progressReportId
        )
        res.json({ survey: survey.map(toSimpleSurveyResponsePublic) })
      } catch (err) {
        resError(res, err)
      }
    }
  )

  router.get(
    '/survey/impact-study',
    async (req, res: Response<SurveyQueryResponsePublic>) => {
      try {
        const survey = await getImpactSurveyDefinition()
        return res.json(toSurveyQueryResponsePublic(survey))
      } catch (err) {
        resError(res, err)
      }
    }
  )

  router.get(
    '/survey/impact-study/responses',
    async (req, res: Response<SurveyQueryResponsePublic | undefined>) => {
      try {
        const user = extractUser(req)
        const survey = await getLatestImpactStudySurveyResponses(user.id)
        return res.json(
          survey ? toSurveyQueryResponsePublic(survey) : undefined
        )
      } catch (err) {
        resError(res, err)
      }
    }
  )

  router.get(
    '/surveys/:surveyId',
    async (req, res: Response<SurveyDefinitionResponse>) => {
      try {
        const survey = await getSimpleSurveyDefinitionBySurveyId(
          asNumber(req.params.surveyId)
        )
        res.json({
          survey: survey ? toSurveyQueryResponsePublic(survey) : undefined,
        })
      } catch (err) {
        resError(res, err)
      }
    }
  )
}

/**
 * @group database/parallel
 */

import { mocked } from 'jest-mock'
import config from '../../config'
import { getClient } from '../../db'
import { getDbUlid } from '../../models/pgUtils'
import {
  getConstructsAsked,
  getSimpleSurveyDefinition,
  getSurveyIdByName,
  saveUserSurveyAndSubmissions,
  SurveyType,
} from '../../models/Survey'
import * as FeatureFlagService from '../../services/FeatureFlagService'
import {
  constructForStudent,
  getContextSharingForVolunteer,
  getPostsessionSurveyDefinition,
  getPresessionSurveyDefinition,
  saveUserSurvey,
} from '../../services/SurveyService'
import { getSubjectIdByName, insertSingleRow } from '../db-utils'
import { buildSessionRow, buildUserRole } from '../mocks/generate'
import { createTestStudent } from './seed-utils'

const mockedFeatureFlagService = mocked(FeatureFlagService)

describe('Impact construct surveys', () => {
  const dbClient = getClient()

  afterEach(() => {
    mockedFeatureFlagService.isImpactStudyPrePostEnabled.mockReset()
  })

  describe('getPresessionSurveyDefinition', () => {
    test.each([
      ['mattering', 'geometry'],
      ['belonging', 'geometry'],
      ['confidence', 'geometry'],
      ['mattering', 'essays'],
      ['belonging', 'essays'],
      ['confidence', 'essays'],
    ])(
      'asks a %s student in %s their construct question at the second step',
      async (construct, subjectName) => {
        const { survey } = await presessionFor(construct, subjectName)

        expect(survey.map((question) => question.tags)).toEqual([
          [],
          [construct],
          [],
        ])
      }
    )

    test.each(['geometry', 'essays'])(
      'asks a student while the study is off no construct question in %s',
      async (subjectName) => {
        const { survey } = await presessionFor(undefined, subjectName)

        expect(survey.map((question) => question.tags)).toEqual([[], [], []])
      }
    )

    test('draws the construct question as a scale', async () => {
      const { survey } = await presessionFor('belonging')

      expect(survey[1].display).toBe('scale')
    })

    test('offers the same confidence choices before and after the session', async () => {
      const session = await createSession('geometry')
      const before = await answerPresession(session, 'geometry', 'confidence')
      const after = await getPostsessionSurveyDefinition(
        session.sessionId,
        'student'
      )

      const afterQuestion = after?.survey.find(
        (question) => question.tags.length
      )
      expect(afterQuestion?.responses.map((r) => r.responseText)).toEqual(
        before.survey[1].responses.map((r) => r.responseText)
      )
    })

    test('asks the same construct after a session of a minute or less, and another after one that counted', async () => {
      mockedFeatureFlagService.isImpactStudyPrePostEnabled.mockResolvedValue(
        true
      )
      const studentId = (await createTestStudent(dbClient)).user_id
      const first = await constructAskedNext(studentId)
      if (!first) throw new Error('No construct asked')
      await answerTagged(
        studentId,
        await addSession(studentId, config.minSessionLength),
        first
      )
      const afterShortSession = await constructAskedNext(studentId)
      await answerTagged(
        studentId,
        await addSession(studentId, config.minSessionLength + 1),
        first
      )

      expect(afterShortSession).toBe(first)
      expect(await constructAskedNext(studentId)).not.toBe(first)
    })
  })

  describe('getConstructsAsked', () => {
    test.each([
      [config.minSessionLength + 1, ['mattering']],
      [config.minSessionLength, []],
    ])(
      'after a session tutored %i ms, lists %p',
      async (timeTutored, asked) => {
        const studentId = (await createTestStudent(dbClient)).user_id
        const sessionId = await addSession(studentId, timeTutored)
        await answerTagged(studentId, sessionId, 'mattering')

        expect(await getConstructsAsked(studentId)).toEqual(asked)
      }
    )

    test("leaves out post answers, untagged answers, a classmate's answers and answers on a classmate's session", async () => {
      const studentId = (await createTestStudent(dbClient)).user_id
      const sessionId = await addSession(studentId)
      await answerTagged(studentId, sessionId, 'mattering', 'postsession')
      await answerTagged(studentId, sessionId, undefined)
      const classmateId = (await createTestStudent(dbClient)).user_id
      const classmateSessionId = await addSession(classmateId)
      await answerTagged(classmateId, sessionId, 'mattering')
      await answerTagged(classmateId, classmateSessionId, 'mattering')
      await answerTagged(studentId, classmateSessionId, 'mattering')

      expect(await getConstructsAsked(studentId)).toEqual([])
    })
  })

  describe('getPostsessionSurveyDefinition', () => {
    test.each([
      ['mattering', 'geometry'],
      ['belonging', 'geometry'],
      ['confidence', 'geometry'],
      ['mattering', 'essays'],
      ['belonging', 'essays'],
      ['confidence', 'essays'],
    ])(
      'asks the %s question the pre asked in %s',
      async (construct, subjectName) => {
        const session = await createSession(subjectName)
        await answerPresession(session, subjectName, construct)

        expect(await constructsAskedAfter(session.sessionId)).toEqual([
          construct,
        ])
      }
    )

    test('asks only the questions every student gets after a pre that asked no construct, even with the study on', async () => {
      const session = await createSession('geometry')
      await answerPresession(session, 'geometry', undefined)
      mockedFeatureFlagService.isImpactStudyPrePostEnabled.mockResolvedValue(
        true
      )

      const postsession = await getPostsessionSurveyDefinition(
        session.sessionId,
        'student'
      )

      expect(postsession?.survey.length).toBeGreaterThan(0)
      expect(postsession?.survey.flatMap((question) => question.tags)).toEqual(
        []
      )
    })

    test('gives a college session the newest version of its survey', async () => {
      const session = await createSession('essays')

      const postsession = await getPostsessionSurveyDefinition(
        session.sessionId,
        'student'
      )

      expect(postsession?.surveyId).toBe(
        await getSurveyIdByName(
          'Student Post-Session Survey College Counseling 1.1'
        )
      )
    })
  })

  describe('getContextSharingForVolunteer', () => {
    test('returns the pre answers in the order they were asked', async () => {
      const session = await createSession('geometry')
      const presession = await answerPresession(
        session,
        'geometry',
        'belonging'
      )

      const { responses } = await getContextSharingForVolunteer(
        session.sessionId
      )

      expect(responses.map((response) => response.questionId)).toEqual(
        presession.survey.map((question) => question.questionId)
      )
    })

    test.each([
      ["hides the scale answer's image", 1, false],
      ["keeps the feeling answer's image", 2, true],
    ])('%s', async (_, index, hasImage) => {
      const session = await createSession('geometry')
      await answerPresession(session, 'geometry', 'belonging')

      const { responses } = await getContextSharingForVolunteer(
        session.sessionId
      )

      expect(Boolean(responses[index].displayImage)).toBe(hasImage)
    })
  })

  async function createSession(subjectName: string) {
    const student = await createTestStudent(dbClient)
    await insertSingleRow(
      'users_roles',
      buildUserRole(student.user_id, 'student'),
      dbClient
    )
    const session = await insertSingleRow(
      'sessions',
      await buildSessionRow(
        {
          studentId: student.user_id,
          subjectId: await getSubjectIdByName(subjectName, dbClient),
        },
        dbClient
      ),
      dbClient
    )
    return { studentId: student.user_id, sessionId: session.id }
  }

  async function presessionFor(
    construct: string | undefined,
    subjectName = 'geometry'
  ) {
    mockedFeatureFlagService.isImpactStudyPrePostEnabled.mockResolvedValue(
      construct !== undefined
    )
    const studentId = construct
      ? await newStudentIdIn(construct, subjectName)
      : getDbUlid()
    return getPresessionSurveyDefinition(studentId, subjectName)
  }

  // A new student's first pick hashes their id, so try ids until one lands in the construct.
  async function newStudentIdIn(construct: string, subjectName: string) {
    const { survey } = await getSimpleSurveyDefinition(
      'presession',
      subjectName
    )
    for (let i = 0; i < 50; i++) {
      const studentId = getDbUlid()
      if ((await constructForStudent(studentId, survey)) === construct)
        return studentId
    }
    throw new Error(`No new student lands in ${construct}`)
  }

  async function addSession(
    studentId: string,
    timeTutored = config.minSessionLength + 1
  ) {
    const session = await insertSingleRow(
      'sessions',
      await buildSessionRow({ studentId, timeTutored }, dbClient),
      dbClient
    )
    return session.id
  }

  async function constructAskedNext(studentId: string) {
    const { survey } = await getPresessionSurveyDefinition(
      studentId,
      'geometry'
    )
    return survey.flatMap(({ tags }) => tags)[0]
  }

  async function answerTagged(
    studentId: string,
    sessionId: string,
    tag: string | undefined,
    surveyType: SurveyType = 'presession'
  ) {
    const { surveyId, surveyTypeId, survey } = await getSimpleSurveyDefinition(
      surveyType,
      'geometry'
    )
    const [question] = survey.filter(({ tags }) =>
      tag ? tags.includes(tag) : !tags.length
    )
    await saveUserSurveyAndSubmissions(
      studentId,
      { surveyId, surveyTypeId, sessionId },
      [
        {
          questionId: question.questionId,
          responseChoiceId: question.responses[0].responseId,
          openResponse: '',
        },
      ],
      dbClient
    )
  }

  async function answerPresession(
    session: { studentId: string; sessionId: string },
    subjectName: string,
    construct: string | undefined
  ) {
    const presession = await presessionFor(construct, subjectName)
    await saveUserSurvey(session.studentId, {
      surveyId: presession.surveyId,
      surveyTypeId: presession.surveyTypeId,
      sessionId: session.sessionId,
      submissions: presession.survey.map((question) => ({
        questionId: question.questionId,
        responseChoiceId: question.responses[0].responseId,
        openResponse: '',
      })),
    })
    return presession
  }

  async function constructsAskedAfter(sessionId: string) {
    const postsession = await getPostsessionSurveyDefinition(
      sessionId,
      'student'
    )
    return postsession?.survey.flatMap((question) => question.tags)
  }
})

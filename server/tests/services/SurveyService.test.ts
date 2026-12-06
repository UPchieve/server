import { describe, test, it, expect, beforeEach, vi } from 'vitest'
import { countBy } from 'lodash'
import * as SurveyService from '../../services/SurveyService'
import * as UserService from '../../services/UserService'
import * as UserRolesService from '../../services/UserRolesService'
import * as SessionFlagsService from '../../services/SessionFlagsService'
import * as SurveyRepo from '../../models/Survey/queries'
import * as SubjectsRepo from '../../models/Subjects/queries'
import * as UserRepo from '../../models/User/queries'
import * as SessionRepo from '../../models/Session/queries'
import * as QueueService from '../../services/QueueService'
import * as FeatureFlagService from '../../services/FeatureFlagService'
import {
  buildPostsessionSurveyGoalResponse,
  buildSession,
  buildSimpleSurveyResponse,
  buildSubjectAndTopic,
  buildUserSurvey,
  buildUserSurveySubmission,
} from '../mocks/generate'
import { getDbUlid } from '../../models/pgUtils'
import { FEEDBACK_EVENTS } from '../../constants'
import { GetSessionByIdResult } from '../../models/Session'
import { UserContactInfo } from '../../models/User'
import { RoleContext } from '../../services/UserRolesService'
import { PostsessionSurveyGoalResponse } from '../../models/Survey'

vi.mock(import('../../models/Survey/queries'))
vi.mock(import('../../models/User/queries'))
vi.mock(import('../../models/Session/queries'))
vi.mock(import('../../models/Subjects/queries'))
vi.mock(import('../../services/UserService'))
vi.mock(import('../../services/UserRolesService'))
vi.mock(import('../../services/SessionFlagsService'))
vi.mock(import('../../services/QueueService'))

const mockedSurveyRepo = vi.mocked(SurveyRepo)
const mockedUserRepo = vi.mocked(UserRepo)
const mockedSessionRepo = vi.mocked(SessionRepo)
const mockedSubjectsRepo = vi.mocked(SubjectsRepo)
const mockedUserService = vi.mocked(UserService)
const mockedUserRolesService = vi.mocked(UserRolesService)
const mockedFeatureFlagService = vi.mocked(FeatureFlagService)

const mockedSessionFlagsService = vi.mocked(SessionFlagsService)
const mockedQueueService = vi.mocked(QueueService)

beforeEach(async () => {
  vi.resetAllMocks()
})

describe('getContextSharingForVolunteer', () => {
  test('Should get session context sharing for volunteer', async () => {
    const mockedSurveyReponse = [buildSimpleSurveyResponse()]
    const mockTotalSessions = 2
    const mockSession = await buildSession({ studentId: getDbUlid() })
    mockedSurveyRepo.getPresessionSurveyResponse.mockResolvedValueOnce(
      mockedSurveyReponse
    )
    mockedUserRepo.getTotalSessionsByUserId.mockResolvedValueOnce(
      mockTotalSessions
    )
    mockedSessionRepo.getSessionById.mockResolvedValueOnce(mockSession)

    const result =
      await SurveyService.getContextSharingForVolunteer(getDbUlid())

    const expected = {
      responses: mockedSurveyReponse,
      totalStudentSessions: mockTotalSessions,
    }
    expect(result).toEqual(expected)
  })
})

describe('saveUserSurvey', () => {
  test('Should validate and save a user survey and its submissions', async () => {
    const userSurvey = buildUserSurvey()
    const submissions = [
      buildUserSurveySubmission({ responseChoiceId: 1, questionId: 1 }),
      buildUserSurveySubmission({ responseChoiceId: 5, questionId: 5 }),
      buildUserSurveySubmission({ responseChoiceId: 10, questionId: 10 }),
    ]
    const data = { ...userSurvey, submissions }
    const userId = getDbUlid()

    mockedSurveyRepo.saveUserSurveyAndSubmissions.mockResolvedValueOnce()

    await SurveyService.saveUserSurvey(userId, data)
    const expectedUserSurvey = {
      surveyId: data.surveyId,
      sessionId: data.sessionId,
      surveyTypeId: data.surveyTypeId,
    }
    const expectedSubmissions = data.submissions
    expect(mockedSurveyRepo.saveUserSurveyAndSubmissions).toHaveBeenCalledTimes(
      1
    )
    expect(mockedSurveyRepo.saveUserSurveyAndSubmissions).toHaveBeenCalledWith(
      userId,
      expectedUserSurvey,
      expectedSubmissions,
      undefined
    )
  })

  test(`Should trigger ${FEEDBACK_EVENTS.FEEDBACK_SAVED} after saving postsession survey`, async () => {
    mockedUserRolesService.getRoleContext.mockResolvedValue({
      activeRole: 'student',
    } as any)
    const sessionId = getDbUlid()
    const userSurvey = buildUserSurvey({ sessionId })
    const submissions = [
      buildUserSurveySubmission({ responseChoiceId: 1, questionId: 1 }),
      buildUserSurveySubmission({ responseChoiceId: 5, questionId: 5 }),
      buildUserSurveySubmission({ responseChoiceId: 10, questionId: 10 }),
    ]
    const data = { ...userSurvey, submissions }
    const userId = getDbUlid()

    mockedSurveyRepo.saveUserSurveyAndSubmissions.mockResolvedValueOnce()
    mockedSurveyRepo.getSurveyTypeFromSurveyTypeId.mockResolvedValueOnce(
      'postsession'
    )

    await SurveyService.saveUserSurvey(userId, data)
    const expectedUserSurvey = {
      surveyId: data.surveyId,
      sessionId: data.sessionId,
      surveyTypeId: data.surveyTypeId,
    }
    const expectedSubmissions = data.submissions
    expect(mockedSurveyRepo.saveUserSurveyAndSubmissions).toHaveBeenCalledTimes(
      1
    )
    expect(mockedSurveyRepo.saveUserSurveyAndSubmissions).toHaveBeenCalledWith(
      userId,
      expectedUserSurvey,
      expectedSubmissions,
      undefined
    )
    expect(
      mockedSessionFlagsService.processFeedbackMetrics
    ).toHaveBeenCalledWith(expectedUserSurvey.sessionId)
    expect(mockedQueueService.default.add).toHaveBeenCalledWith(
      'MaybeSendStudentFeedbackToVolunteer',
      { delay: 300000 },
      { sessionId: expectedUserSurvey.sessionId }
    )
  })

  test(`Should send volunteer feedback to student`, async () => {
    mockedUserRolesService.getRoleContext.mockResolvedValue({
      activeRole: 'volunteer',
    } as any)

    const sessionId = getDbUlid()
    const userSurvey = buildUserSurvey({ sessionId })
    const submissions = [
      buildUserSurveySubmission({ responseChoiceId: 1, questionId: 1 }),
      buildUserSurveySubmission({ responseChoiceId: 5, questionId: 5 }),
      buildUserSurveySubmission({ responseChoiceId: 10, questionId: 10 }),
    ]
    const volunteerFeedbackForStudent =
      'Great Job!!! Keep up logging in those session buddy ole pale.'

    mockedSurveyRepo.saveUserSurveyAndSubmissions.mockResolvedValueOnce()
    mockedSurveyRepo.getSurveyTypeFromSurveyTypeId.mockResolvedValueOnce(
      'postsession'
    )

    const data = {
      ...userSurvey,
      submissions,
      volunteerFeedbackForStudent,
    }
    const userId = getDbUlid()

    await SurveyService.saveUserSurvey(userId, data)
    const expectedUserSurvey = {
      surveyId: data.surveyId,
      sessionId: data.sessionId,
      surveyTypeId: data.surveyTypeId,
    }
    const expectedSubmissions = data.submissions
    expect(mockedSurveyRepo.saveUserSurveyAndSubmissions).toHaveBeenCalledTimes(
      1
    )
    expect(mockedSurveyRepo.saveUserSurveyAndSubmissions).toHaveBeenCalledWith(
      userId,
      expectedUserSurvey,
      expectedSubmissions,
      undefined
    )

    expect(
      mockedSessionFlagsService.processFeedbackMetrics
    ).toHaveBeenCalledWith(expectedUserSurvey.sessionId)
  })

  test(`Should not send positive feedback to volunteer from student`, async () => {
    mockedUserRolesService.getRoleContext.mockResolvedValue({
      activeRole: 'volunteer',
    } as any)

    const sessionId = getDbUlid()
    const userSurvey = buildUserSurvey({ sessionId })
    const submissions = [
      buildUserSurveySubmission({ responseChoiceId: 1, questionId: 1 }),
      buildUserSurveySubmission({ responseChoiceId: 5, questionId: 5 }),
      buildUserSurveySubmission({ responseChoiceId: 10, questionId: 10 }),
    ]
    const data = { ...userSurvey, submissions }
    const userId = getDbUlid()

    mockedSurveyRepo.saveUserSurveyAndSubmissions.mockResolvedValueOnce()
    mockedSurveyRepo.getSurveyTypeFromSurveyTypeId.mockResolvedValueOnce(
      'postsession'
    )

    await SurveyService.saveUserSurvey(userId, data)

    expect(mockedQueueService.default.add).not.toHaveBeenCalledWith(
      'MaybeSendStudentFeedbackToVolunteer',
      { delay: 300000, removeOnComplete: true, removeOnFail: false },
      { sessionId: userSurvey.sessionId }
    )
  })
})

describe('getPostsessionSurveyDefinition', () => {
  beforeEach(() => {
    mockedSurveyRepo.getPresessionAnswerTags.mockResolvedValue([])
  })

  test('returns the postsession survey definition', async () => {
    const subjectAndTopic = buildSubjectAndTopic()
    mockedSessionRepo.getSessionById.mockResolvedValue({
      id: 'session-id',
      studentId: 'student-id',
      volunteerId: 'volunteer-id',
      subjectDisplayName: subjectAndTopic.subjectDisplayName,
    } as GetSessionByIdResult)
    mockedSurveyRepo.getStudentsPresessionGoal.mockResolvedValue('eat cake')
    mockedUserService.getUserContactInfo
      .mockResolvedValueOnce({
        id: 'student-id',
        firstName: 'StudentName',
        roleContext: new RoleContext(['student'], 'student', 'student'),
      } as UserContactInfo & { roleContext: RoleContext })
      .mockResolvedValueOnce({
        id: 'volunteer-id',
        firstName: 'CoachName',
        roleContext: new RoleContext(['volunteer'], 'volunteer', 'volunteer'),
      } as UserContactInfo & { roleContext: RoleContext })
    mockedSubjectsRepo.getSubjectAndTopic.mockResolvedValueOnce(subjectAndTopic)

    mockedSurveyRepo.getPostsessionSurveyDefinition.mockResolvedValue([
      {
        surveyId: 10,
        surveyTypeId: 2,
        name: 'Test Survey Name',
        questionId: 1,
        questionText: 'This is the first question %s',
        displayPriority: 10,
        questionType: 'multiple choice',
        firstReplacementColumn: 'student_name',
        secondReplacementColumn: undefined,
        tags: [],
        display: undefined,
        responses: [
          {
            responseId: 1,
            responseText: 'option 1',
          },
          {
            responseId: 2,
            responseText: 'option 2',
          },
        ],
      },
      {
        surveyId: 10,
        surveyTypeId: 2,
        name: 'Test Survey Name',
        questionId: 2,
        questionText: 'This is the second question %s %s',
        displayPriority: 10,
        questionType: 'multiple choice',
        firstReplacementColumn: 'subject_name',
        secondReplacementColumn: 'student_goal',
        tags: [],
        display: undefined,
        responses: [],
      },
      {
        surveyId: 10,
        surveyTypeId: 2,
        name: 'Test Survey Name',
        questionId: 3,
        questionText: 'This is the third question',
        displayPriority: 10,
        questionType: 'multiple choice',
        firstReplacementColumn: undefined,
        secondReplacementColumn: undefined,
        tags: [],
        display: undefined,
        responses: [
          {
            responseId: 1,
            responseText: 'option 1',
          },
        ],
      },
    ])

    const actualSurveyDefinition =
      await SurveyService.getPostsessionSurveyDefinition(
        'session-id',
        'student'
      )

    expect(actualSurveyDefinition).toBeDefined()
    expect(actualSurveyDefinition?.surveyId).toBe(10)
    expect(actualSurveyDefinition?.surveyTypeId).toBe(2)
    expect(actualSurveyDefinition?.survey.length).toBe(3)
    expect(actualSurveyDefinition?.survey).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          questionId: expect.any(Number),
          questionText: expect.any(String),
          displayPriority: expect.any(Number),
          questionType: expect.any(String),
          responses: expect.any(Array),
        }),
      ])
    )
    expect(actualSurveyDefinition?.survey[0].questionText).toBe(
      'This is the first question StudentName'
    )
    expect(actualSurveyDefinition?.survey[1].questionText).toBe(
      `This is the second question ${subjectAndTopic.subjectDisplayName} eat cake`
    )
    expect(actualSurveyDefinition?.survey[2].questionText).toBe(
      'This is the third question'
    )
  })

  test('skips the student goal question if no presession survey completed', async () => {
    const subjectAndTopic = buildSubjectAndTopic({
      subjectDisplayName: 'Reading',
    })
    mockedSessionRepo.getSessionById.mockResolvedValue({
      id: 'session-id',
      studentId: 'student-id',
      volunteerId: 'volunteer-id',
      subjectDisplayName: subjectAndTopic.subjectDisplayName,
    } as GetSessionByIdResult)
    mockedSurveyRepo.getStudentsPresessionGoal.mockResolvedValue(undefined)
    mockedUserService.getUserContactInfo
      .mockResolvedValueOnce({
        id: 'student-id',
        firstName: 'StudentName',
        roleContext: new RoleContext(['student'], 'student', 'student'),
      } as UserContactInfo & { roleContext: RoleContext })
      .mockResolvedValueOnce({
        id: 'volunteer-id',
        firstName: 'CoachName',
        roleContext: new RoleContext(['volunteer'], 'volunteer', 'volunteer'),
      } as UserContactInfo & { roleContext: RoleContext })

    mockedSurveyRepo.getPostsessionSurveyDefinition.mockResolvedValue([
      {
        surveyId: 10,
        surveyTypeId: 2,
        name: 'Test Survey Name',
        questionId: 1,
        questionText: 'This is the student_goal question %s',
        displayPriority: 10,
        questionType: 'multiple choice',
        firstReplacementColumn: 'student_goal',
        secondReplacementColumn: undefined,
        tags: [],
        display: undefined,
        responses: [],
      },
    ])

    const actualSurveyDefinition =
      await SurveyService.getPostsessionSurveyDefinition(
        'session-id',
        'student'
      )

    expect(actualSurveyDefinition?.survey.length).toBe(0)
  })
})

describe('getUserPostsessionGoalRatingsMetrics', () => {
  it('Returns the correct totals and averages', async () => {
    const userId = '123'
    const otherUserId = '456'
    mockedUserRolesService.getRoleContext.mockResolvedValue({
      legacyRole: 'student',
    } as any)
    const surveyResponses: PostsessionSurveyGoalResponse[] = [
      // self-reported
      // user was the student
      buildPostsessionSurveyGoalResponse({
        roleInSession: 'student',
        submitterUserId: userId,
        score: 3,
      }),
      buildPostsessionSurveyGoalResponse({
        roleInSession: 'student',
        submitterUserId: userId,
        score: 3,
      }),
      // user was the volunteer
      buildPostsessionSurveyGoalResponse({
        roleInSession: 'volunteer',
        submitterUserId: userId,
        score: 4,
      }),

      // partner submissions
      // partner was the volunteer
      buildPostsessionSurveyGoalResponse({
        roleInSession: 'volunteer',
        submitterUserId: otherUserId,
        score: 5,
      }),
    ]
    mockedSurveyRepo.getUserPostsessionSurveyResponses.mockResolvedValue(
      surveyResponses
    )

    const result =
      await SurveyService.getUserPostsessionGoalRatingsMetrics(userId)
    expect(result).toEqual({
      selfReportedStudentRating: {
        total: 2,
        average: 3,
      },
      selfReportedVolunteerRating: {
        total: 1,
        average: 4,
      },
      partnerReportedStudentRating: {
        total: 1,
        average: 5,
      },
      partnerReportedVolunteerRating: {
        total: 0,
        average: 0,
      },
      // Legacy values
      selfReportedRating: {
        total: 2,
        average: 3,
      },
      partnerReportedRating: {
        total: 1,
        average: 5,
      },
    })
  })
})

describe('questionsForConstruct', () => {
  const question = (
    questionId: number,
    displayPriority: number,
    tags: string[] = []
  ) => ({ questionId, displayPriority, tags })
  const goal = question(1, 10)
  const understanding = question(2, 20)
  const cares = question(3, 20, ['mattering'])
  const belongs = question(4, 20, ['belonging'])
  const alsoBelongs = question(5, 20, ['belonging'])
  const feeling = question(6, 30)

  const asked = (construct?: string) =>
    SurveyService.questionsForConstruct(
      [goal, understanding, cares, belongs, alsoBelongs, feeling],
      construct
    ).map((q) => q.questionId)

  test("asks every question of the student's construct in place of the step's untagged one", () => {
    expect(asked('belonging')).toEqual([1, 4, 5, 6])
  })

  test('asks a student without a construct only the untagged questions', () => {
    expect(asked(undefined)).toEqual([1, 2, 6])
  })

  test("asks nothing at a step that only has other constructs' questions", () => {
    expect(
      SurveyService.questionsForConstruct(
        [question(7, 40, ['confidence']), question(8, 50, ['mattering'])],
        'mattering'
      ).map((q) => q.questionId)
    ).toEqual([8])
  })
})

describe('constructForStudent', () => {
  const survey = [
    [],
    ['mattering'],
    ['belonging'],
    ['belonging'],
    ['confidence'],
  ].map((tags) => ({ tags }))
  const studentIds = Array.from({ length: 300 }, (_, i) => `student-${i}`)
  const firstPicks = (questions = survey) =>
    Promise.all(
      studentIds.map((id) => SurveyService.constructForStudent(id, questions))
    )

  beforeEach(() => {
    mockedFeatureFlagService.isImpactStudyPrePostEnabled.mockResolvedValue(true)
    mockedSurveyRepo.getConstructsAsked.mockResolvedValue([])
  })

  test("spreads new students evenly over the survey's constructs", async () => {
    const counts = countBy(await firstPicks())

    expect(
      Math.min(
        ...['belonging', 'confidence', 'mattering'].map((c) => counts[c] ?? 0)
      )
    ).toBeGreaterThan(85)
  })

  test("picks the same construct whatever the order of the survey's questions", async () => {
    expect(await firstPicks([...survey].reverse())).toEqual(await firstPicks())
  })
})

describe('nextConstruct', () => {
  const CONSTRUCTS = ['belonging', 'confidence', 'mattering']
  const studentIds = Array.from({ length: 2000 }, (_, i) => `student-${i}`)
  const sessions = (studentId: string, count: number) => {
    const asked: string[] = []
    for (let i = 0; i < count; i++) {
      const construct = SurveyService.nextConstruct(asked, {
        studentId,
        constructs: CONSTRUCTS,
      })
      if (!construct) throw new Error(`Nothing to ask at session ${i + 1}`)
      asked.push(construct)
    }
    return asked
  }

  test('asks every construct once in each round of three sessions', () => {
    const uneven = studentIds.filter((id) => {
      const asked = sessions(id, 6)
      return [asked.slice(0, 3), asked.slice(3)].some(
        (round) => [...round].sort().join() !== CONSTRUCTS.join()
      )
    })
    expect(uneven).toEqual([])
  })

  test('never asks the same construct twice in a row', () => {
    const repeated = studentIds.filter((id) =>
      sessions(id, 7).some((construct, i, asked) => construct === asked[i - 1])
    )
    expect(repeated).toEqual([])
  })

  test('keeps asking the only construct a survey has', () => {
    expect(
      SurveyService.nextConstruct(['mattering'], {
        studentId: 'student-a',
        constructs: ['mattering'],
      })
    ).toBe('mattering')
  })
})

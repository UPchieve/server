import { describe, test, it, expect, beforeEach, vi } from 'vitest'
import type { UserTrainingCourseProgress } from '../../types/training'
import * as VolunteerService from '../../services/VolunteerService'
import * as VolunteerRepo from '../../models/Volunteer'
import * as UsersSchoolsRepo from '../../models/UsersSchools'
import QueueService from '../../services/QueueService'
import * as AnalyticsService from '../../services/AnalyticsService'
import * as UserActionRepo from '../../models/UserAction'
import { TransactionClient } from '../../db'
import {
  ACCOUNT_USER_ACTIONS,
  EVENTS,
  GRADES,
  TRAINING,
  TRAINING_QUIZZES,
  USER_BAN_TYPES,
} from '../../constants'
import { VolunteerOccupations } from '../../models/Volunteer'
import { hasCompletedVolunteerTraining } from '../../services/VolunteerService'
import { buildVolunteerContactInfo } from '../mocks/generate'
import * as ReferralService from '../../services/ReferralService'
import * as FeatureFlagService from '../../services/FeatureFlagService'
import * as UsersGradeLevelRepo from '../../models/UsersGradeLevels'
import { getDbUlid } from '../../models/pgUtils'

vi.mock(import('../../services/ReferralService'))
const mockedReferralService = vi.mocked(ReferralService)
vi.mock(import('../../models/Volunteer'))
vi.mock(import('../../models/Session'))
vi.mock(import('../../models/UsersSchools'))
vi.mock<{
  default: Pick<typeof import('../../services/QueueService').default, 'add'>
}>(import('../../services/QueueService'), () => {
  const mod = {
    add: vi.fn(),
  }
  return { ...mod, default: mod }
})
vi.mock(import('../../services/AnalyticsService'), () => ({
  captureEvent: vi.fn(),
}))
vi.mock(import('../../models/UserAction'))
vi.mock(import('../../models/UsersGradeLevels'))

const mockedVolunteerRepo = vi.mocked(VolunteerRepo)
const mockedUsersGradeLevelRepo = vi.mocked(UsersGradeLevelRepo)
const mockedUsersSchoolsRepo = vi.mocked(UsersSchoolsRepo)
const mockedUserActionsRepo = vi.mocked(UserActionRepo)
const mockVolunteer = {
  id: 'volunteer123',
  firstName: 'Volunteer',
  email: 'volunteer@email.com',
  onboarded: false,
  approved: false,
  subjects: ['algebraOne'],
  availabilityLastModifiedAt: new Date(),
}
const COMPLETED_TRAINING_COURSE: Omit<
  UserTrainingCourseProgress,
  'trainingCourse'
> = {
  userId: mockVolunteer.id,
  complete: true,
  progress: 100,
  completedMaterials: [],
  createdAt: new Date(),
}
const mockIp = 'mock-ip'
const tc = {} as TransactionClient

beforeEach(() => {
  vi.clearAllMocks()

  mockedVolunteerRepo.getVolunteerTrainingCourses.mockResolvedValue({
    [TRAINING.UPCHIEVE_101]: {
      userId: mockVolunteer.id,
      complete: true,
      trainingCourse: TRAINING.UPCHIEVE_101,
      progress: 100,
      completedMaterials: [],
      createdAt: new Date(),
    },
  })
  mockedVolunteerRepo.getQuizzesForVolunteers.mockResolvedValue({
    [mockVolunteer.id]: {
      [TRAINING_QUIZZES.LEGACY_UPCHIEVE_101]: {
        passed: true,
        tries: 1,
      },
    },
  })
})

describe('isReadyToCoach', () => {
  const readyStatus = {
    isOnboarded: true,
    isApproved: true,
    banType: undefined,
  }

  it.each([
    ['unbanned', undefined],
    ['a ban type that is not complete or shadow', USER_BAN_TYPES.LIVE_MEDIA],
  ])('is true when onboarded, approved, and %s', (_label, banType) => {
    expect(VolunteerService.isReadyToCoach({ ...readyStatus, banType })).toBe(
      true
    )
  })

  it.each([
    ['not onboarded', { ...readyStatus, isOnboarded: false }],
    ['not approved', { ...readyStatus, isApproved: false }],
    ['complete-banned', { ...readyStatus, banType: USER_BAN_TYPES.COMPLETE }],
    ['shadow-banned', { ...readyStatus, banType: USER_BAN_TYPES.SHADOW }],
  ])('is false when %s', (_label, status) => {
    expect(VolunteerService.isReadyToCoach(status)).toBe(false)
  })
})

describe('getVolunteersReadyToCoachStatus', () => {
  it('marks a banned volunteer not ready to coach', async () => {
    mockedVolunteerRepo.getVolunteersReadyToCoachStatus.mockResolvedValue([
      {
        id: mockVolunteer.id,
        isOnboarded: true,
        isApproved: true,
        banType: USER_BAN_TYPES.COMPLETE,
      },
    ])

    const result = await VolunteerService.getVolunteersReadyToCoachStatus([
      mockVolunteer.id,
    ])

    expect(result).toEqual([
      {
        id: mockVolunteer.id,
        isOnboarded: true,
        isApproved: true,
        banType: USER_BAN_TYPES.COMPLETE,
        isReadyToCoach: false,
      },
    ])
  })
})

describe('hasCompletedVolunteerTraining', () => {
  const passedQuiz = {
    passed: true,
    tries: 1,
  }

  beforeEach(() => {
    mockedVolunteerRepo.getQuizzesForVolunteers.mockResolvedValue({
      [mockVolunteer.id]: {
        [TRAINING_QUIZZES.LEGACY_UPCHIEVE_101]: {
          passed: false,
          tries: 1,
        },
      },
    })
  })

  test('Is true if the legacy training quiz is passed', async () => {
    mockedVolunteerRepo.getVolunteerTrainingCourses.mockResolvedValue({
      [TRAINING.UPCHIEVE_101]: {
        ...COMPLETED_TRAINING_COURSE,
        complete: false,
        trainingCourse: TRAINING.UPCHIEVE_101,
      },
    })
    mockedVolunteerRepo.getQuizzesForVolunteers.mockResolvedValue({
      [mockVolunteer.id]: {
        [TRAINING_QUIZZES.LEGACY_UPCHIEVE_101]: {
          passed: true,
          tries: 1,
        },
      },
    })

    const actual = await hasCompletedVolunteerTraining(mockVolunteer.id)
    expect(actual).toEqual(true)
  })

  test('Is false if missing some of the certs', async () => {
    mockedVolunteerRepo.getCertificationsForVolunteer.mockResolvedValue({
      [mockVolunteer.id]: {
        [TRAINING_QUIZZES.ACADEMIC_INTEGRITY]: { ...passedQuiz },
      },
    })
    const actual = await hasCompletedVolunteerTraining(mockVolunteer.id)
    expect(actual).toEqual(false)
    vi.resetAllMocks()
  })

  test('Is true if they have all the required certifications', async () => {
    // Incomplete legacy training
    mockedVolunteerRepo.getVolunteerTrainingCourses.mockResolvedValue({
      [TRAINING.UPCHIEVE_101]: {
        ...COMPLETED_TRAINING_COURSE,
        complete: false,
        progress: 50,
        trainingCourse: TRAINING.UPCHIEVE_101,
      },
    })
    mockedVolunteerRepo.getCertificationsForVolunteer.mockResolvedValue({
      [mockVolunteer.id]: {
        [TRAINING_QUIZZES.ACADEMIC_INTEGRITY]: { ...passedQuiz },
        [TRAINING_QUIZZES.COACHING_STRATEGIES]: { ...passedQuiz },
        [TRAINING_QUIZZES.COMMUNITY_SAFETY]: { ...passedQuiz },
        [TRAINING_QUIZZES.DEI]: { ...passedQuiz },
      },
    })
    const actual = await hasCompletedVolunteerTraining(mockVolunteer.id)
    expect(actual).toEqual(true)
  })
})

describe('onboardVolunteer', () => {
  beforeEach(() => {
    mockedVolunteerRepo.getVolunteerTrainingCourses.mockResolvedValue({
      [TRAINING.UPCHIEVE_101]: {
        ...COMPLETED_TRAINING_COURSE,
        trainingCourse: TRAINING.UPCHIEVE_101,
      },
    })
    mockedVolunteerRepo.getQuizzesForVolunteers.mockResolvedValue({
      [mockVolunteer.id]: {
        [TRAINING_QUIZZES.LEGACY_UPCHIEVE_101]: {
          passed: true,
          tries: 1,
        },
      },
    })
  })

  test('should call all functions in the if block when conditions are met', async () => {
    mockedVolunteerRepo.getVolunteerForOnboardingById.mockResolvedValue(
      mockVolunteer
    )
    await VolunteerService.onboardVolunteer(mockVolunteer.id, mockIp, tc)

    expect(VolunteerRepo.updateVolunteerOnboarded).toHaveBeenCalledWith(
      mockVolunteer.id,
      tc
    )
    expect(QueueService.add).toHaveBeenCalledTimes(1)
    expect(mockedUserActionsRepo.createAccountAction).toHaveBeenCalledWith(
      {
        action: expect.any(String),
        userId: mockVolunteer.id,
        ipAddress: mockIp,
      },
      tc
    )
    expect(AnalyticsService.captureEvent).toHaveBeenCalledWith(
      mockVolunteer.id,
      EVENTS.ACCOUNT_ONBOARDED,
      {
        event: EVENTS.ACCOUNT_ONBOARDED,
      }
    )
  })

  test('should not call functions in the if block if volunteer is missing subjects', async () => {
    const modifiedVolunteer = { ...mockVolunteer, subjects: [] }
    mockedVolunteerRepo.getVolunteerForOnboardingById.mockResolvedValue(
      modifiedVolunteer
    )
    await VolunteerService.onboardVolunteer(modifiedVolunteer.id, mockIp, tc)

    expect(VolunteerRepo.updateVolunteerOnboarded).not.toHaveBeenCalled()
    expect(QueueService.add).not.toHaveBeenCalled()
    expect(mockedUserActionsRepo.createAccountAction).not.toHaveBeenCalled()
    expect(AnalyticsService.captureEvent).not.toHaveBeenCalled()
  })

  test('should not call functions in the if block if volunteer has not completed training', async () => {
    mockedVolunteerRepo.getVolunteerTrainingCourses.mockResolvedValue({
      [TRAINING.UPCHIEVE_101]: {
        userId: mockVolunteer.id,
        complete: false,
        trainingCourse: TRAINING.UPCHIEVE_101,
        progress: 50,
        completedMaterials: [],
        createdAt: new Date(),
      },
    })
    await VolunteerService.onboardVolunteer(mockVolunteer.id, mockIp, tc)

    expect(VolunteerRepo.updateVolunteerOnboarded).not.toHaveBeenCalled()
    expect(QueueService.add).not.toHaveBeenCalled()
    expect(mockedUserActionsRepo.createAccountAction).not.toHaveBeenCalled()
    expect(AnalyticsService.captureEvent).not.toHaveBeenCalled()
  })

  test('should not call partner-specific functions if volunteerPartnerOrg is undefined', async () => {
    await VolunteerService.onboardVolunteer(mockVolunteer.id, mockIp, tc)

    expect(QueueService.add).toHaveBeenCalledTimes(0)
  })

  test('It does NOT require the volunteer to have set availability', async () => {
    const testVolunteerWithNoAvailability = {
      ...mockVolunteer,
      availabilityLastModifiedAt: undefined,
    }
    mockedVolunteerRepo.getVolunteerForOnboardingById.mockResolvedValue(
      testVolunteerWithNoAvailability
    )
    await VolunteerService.onboardVolunteer(
      testVolunteerWithNoAvailability.id,
      mockIp,
      tc
    )
    expect(VolunteerRepo.updateVolunteerOnboarded).toHaveBeenCalled()
    expect(mockedUserActionsRepo.createAccountAction).toHaveBeenCalledWith(
      expect.objectContaining({
        action: ACCOUNT_USER_ACTIONS.ONBOARDED,
        ipAddress: mockIp,
        userId: testVolunteerWithNoAvailability.id,
      }),
      expect.anything()
    )
    expect(AnalyticsService.captureEvent).toHaveBeenCalledWith(
      expect.anything(),
      EVENTS.ACCOUNT_ONBOARDED,
      expect.anything()
    )
  })
})

describe('submitBackgroundInfo', () => {
  const update = {
    approved: undefined,
    occupations: ['Unemployed', 'Caretaker'],
    languages: [],
    city: 'Boston',
    state: 'Massachusetts',
    country: 'United States',
    experience: { collegeCounseling: '1', mentoring: '1', tutoring: '1' },
    company: undefined,
    college: undefined,
    linkedInUrl: undefined,
    phoneNumber: undefined,
    signupSourceId: undefined,
    otherSignupSource: undefined,
    highSchoolId: null,
    gradeLevel: GRADES.NINTH,
  }

  describe('User action', () => {
    test('Records a user action on success', async () => {
      const volunteer = buildVolunteerContactInfo()
      mockedVolunteerRepo.getVolunteerContactInfoById.mockResolvedValue(
        volunteer
      )
      await VolunteerService.submitVolunteerBackgroundInfo(volunteer.id, update)
      expect(mockedUserActionsRepo.createAccountAction).toHaveBeenCalledWith(
        {
          userId: volunteer.id,
          action: ACCOUNT_USER_ACTIONS.COMPLETED_BACKGROUND_INFO,
          ipAddress: undefined,
        },
        expect.anything()
      )
    })

    test('Does not record the user action on failure', async () => {
      mockedVolunteerRepo.getVolunteerContactInfoById.mockResolvedValue(
        undefined
      )
      await expect(() =>
        VolunteerService.submitVolunteerBackgroundInfo(
          'some volunteer id',
          update
        )
      ).rejects.toThrow()
      expect(mockedUserActionsRepo.createAccountAction).not.toHaveBeenCalled()
    })
  })

  describe('Records grade level', () => {
    it('Infers COLLEGE grade level based on occupation', async () => {
      const volunteer = buildVolunteerContactInfo()
      mockedVolunteerRepo.getVolunteerContactInfoById.mockResolvedValue(
        volunteer
      )
      await VolunteerService.submitVolunteerBackgroundInfo(volunteer.id, {
        ...update,
        occupations: [VolunteerOccupations.UNDERGRAD_STUDENT],
        gradeLevel: undefined,
      })
      expect(
        mockedUsersGradeLevelRepo.upsertUserGradeLevel
      ).toHaveBeenCalledTimes(1)
      expect(
        mockedUsersGradeLevelRepo.upsertUserGradeLevel
      ).toHaveBeenCalledWith(volunteer.id, GRADES.COLLEGE, expect.anything())
    })

    it.each([GRADES.COLLEGE, GRADES.NINTH])(
      'Records grade level',
      async (gradeLevel: GRADES) => {
        const volunteer = buildVolunteerContactInfo()
        mockedVolunteerRepo.getVolunteerContactInfoById.mockResolvedValue(
          volunteer
        )
        await VolunteerService.submitVolunteerBackgroundInfo(volunteer.id, {
          ...update,
          occupations: [VolunteerOccupations.HIGH_SCHOOL_STUDENT],
          gradeLevel,
        })
        expect(
          mockedUsersGradeLevelRepo.upsertUserGradeLevel
        ).toHaveBeenCalledTimes(1)
        expect(
          mockedUsersGradeLevelRepo.upsertUserGradeLevel
        ).toHaveBeenCalledWith(volunteer.id, gradeLevel, expect.anything())
      }
    )
  })

  it('Throws an error if the volunteer cannot be found', async () => {
    const volunteer = buildVolunteerContactInfo()
    mockedVolunteerRepo.getVolunteerContactInfoById.mockResolvedValue(undefined)
    await expect(() =>
      VolunteerService.submitVolunteerBackgroundInfo(volunteer.id, update)
    ).rejects.toThrow('Volunteer for background info not found')
  })

  it('Marks the volunteer as approved if they are a volunteer partner', async () => {
    const partnerVolunteer = await buildVolunteerContactInfo({
      volunteerPartnerOrg: 'some-vpo-id',
    })
    const nonPartnerVolunteer = await buildVolunteerContactInfo({
      volunteerPartnerOrg: undefined,
    })
    mockedVolunteerRepo.getVolunteerContactInfoById.mockResolvedValueOnce(
      partnerVolunteer
    )
    await VolunteerService.submitVolunteerBackgroundInfo(
      partnerVolunteer.id,
      update
    )
    expect(mockedVolunteerRepo.updateVolunteerApproved).toHaveBeenNthCalledWith(
      1,
      partnerVolunteer.id,
      true,
      expect.anything()
    )
    expect(mockedUserActionsRepo.createAccountAction).toHaveBeenCalledWith(
      {
        userId: partnerVolunteer.id,
        action: ACCOUNT_USER_ACTIONS.APPROVED,
        ipAddress: undefined,
      },
      expect.anything()
    )

    mockedVolunteerRepo.getVolunteerContactInfoById.mockResolvedValueOnce(
      nonPartnerVolunteer
    )
    await VolunteerService.submitVolunteerBackgroundInfo(
      nonPartnerVolunteer.id,
      update
    )
    expect(mockedVolunteerRepo.updateVolunteerApproved).toHaveBeenCalledTimes(1) // Should not have been called again
  })

  it('Upserts the high school if present, does not if no high school ID', async () => {
    const volunteer = buildVolunteerContactInfo()
    const updateNullHS = {
      ...update,
      highSchoolId: null,
    }
    const updateUndefinedHS = {
      ...update,
      highSchoolId: undefined,
    }
    const updateWithHS = {
      ...update,
      highSchoolId: '123',
    }
    mockedVolunteerRepo.getVolunteerContactInfoById.mockResolvedValue(volunteer)

    await VolunteerService.submitVolunteerBackgroundInfo(
      volunteer.id,
      updateNullHS
    )
    expect(mockedUsersSchoolsRepo.upsertUsersSchool).not.toHaveBeenCalled()

    await VolunteerService.submitVolunteerBackgroundInfo(
      volunteer.id,
      updateUndefinedHS
    )
    expect(mockedUsersSchoolsRepo.upsertUsersSchool).not.toHaveBeenCalled()

    await VolunteerService.submitVolunteerBackgroundInfo(
      volunteer.id,
      updateWithHS
    )
    expect(mockedUsersSchoolsRepo.upsertUsersSchool).toHaveBeenCalledTimes(1)
    expect(mockedUsersSchoolsRepo.upsertUsersSchool).toHaveBeenCalledWith(
      volunteer.id,
      updateWithHS.highSchoolId,
      'student_at_school',
      expect.anything()
    )
  })

  test('totalReferralMinutes calculate the number of minutes per referral', async () => {
    const count = 2
    mockedReferralService.getReferredUsersCount.mockResolvedValue(count)
    const result = await VolunteerService.totalReferralMinutes('random-id')
    expect(result).toBe(
      count * VolunteerService.VOLUNTEER_MINUTES_EARNED_PER_REFERRAL
    )
  })
})

describe('canRequestSubjectWithVolunteer', () => {
  test('returns active subjects the volunteer is certified in', async () => {
    mockedVolunteerRepo.getVolunteerSubjects.mockResolvedValue([
      { name: 'algebraOne', active: true },
      { name: 'reading', active: false },
    ])
    expect(
      await VolunteerService.getVolunteerSubjectNames(getDbUlid())
    ).toEqual(['algebraOne'])
  })

  test('returns true when the volunteer is certified in the subject', async () => {
    mockedVolunteerRepo.getVolunteerSubjects.mockResolvedValue([
      { name: 'algebraOne', active: true },
    ])
    expect(
      await VolunteerService.canRequestSubjectWithVolunteer(
        getDbUlid(),
        'algebraOne'
      )
    ).toBe(true)
  })

  test('returns false when the volunteer is not certified in the subject', async () => {
    mockedVolunteerRepo.getVolunteerSubjects.mockResolvedValue([])
    expect(
      await VolunteerService.canRequestSubjectWithVolunteer(
        getDbUlid(),
        'physics'
      )
    ).toBe(false)
  })
})

describe('getPastStudentsByVolunteerId', () => {
  const volunteerId = getDbUlid()
  const buildPastStudent = (
    studentBanType?: USER_BAN_TYPES
  ): VolunteerRepo.VolunteerPastStudent => ({
    studentId: getDbUlid(),
    sessionId: getDbUlid(),
    subjectDisplayName: 'Algebra 1',
    subjectName: 'algebraOne',
    createdAt: new Date(),
    firstName: 'Student',
    timeTutored: 1000,
    studentBanType,
  })

  beforeEach(() => {
    vi.spyOn(FeatureFlagService, 'isDirectMessagesEnabled').mockResolvedValue(
      true
    )
  })

  test.each([USER_BAN_TYPES.SHADOW, USER_BAN_TYPES.COMPLETE])(
    'marks %s banned students as unavailable without checking the flag',
    async (banType) => {
      const student = buildPastStudent(banType)
      mockedVolunteerRepo.getPastStudentsByVolunteerId.mockResolvedValue([
        student,
      ])

      const result =
        await VolunteerService.getPastStudentsByVolunteerId(volunteerId)

      expect(result).toEqual([
        {
          ...student,
          canDirectMessage: false,
          directMessageUnavailableReason: 'UNAVAILABLE',
        },
      ])
      expect(FeatureFlagService.isDirectMessagesEnabled).not.toHaveBeenCalled()
    }
  )

  test('lets volunteers message students who are not banned or only live media banned', async () => {
    const students = [
      buildPastStudent(),
      buildPastStudent(USER_BAN_TYPES.LIVE_MEDIA),
    ]
    mockedVolunteerRepo.getPastStudentsByVolunteerId.mockResolvedValue(students)

    const result =
      await VolunteerService.getPastStudentsByVolunteerId(volunteerId)

    expect(result).toEqual(
      students.map((student) => ({
        ...student,
        canDirectMessage: true,
        directMessageUnavailableReason: undefined,
      }))
    )
  })
})

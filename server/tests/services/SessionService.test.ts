import {
  describe,
  test,
  it,
  expect,
  beforeEach,
  afterEach,
  vi,
  type MockInstance,
} from 'vitest'
import * as SessionService from '../../services/SessionService'
import * as AwsService from '../../services/AwsService'
import * as FeatureFlagService from '../../services/FeatureFlagService'
import * as AnalyticsService from '../../services/AnalyticsService'
import * as SessionRepo from '../../models/Session/queries'
import * as SessionAudioRepo from '../../models/SessionAudio'
import * as SubjectsRepo from '../../models/Subjects'
import * as TeacherRepo from '../../models/Teacher'
import * as UserRepo from '../../models/User'
import {
  SESSION_REPORT_REASON,
  USER_BAN_TYPES,
  USER_BAN_REASONS,
  UserSessionFlags,
} from '../../constants'
import * as PresenceService from '../../services/PresenceService'
import {
  buildCurrentSession,
  buildRecapSession,
  buildSession,
  buildStudent,
  buildUserContactInfo,
  buildVolunteer,
  buildWaitingCurrentSession,
  buildCurrentSessionUser,
} from '../mocks/generate'
import * as AssignmentsService from '../../services/AssignmentsService'
import * as SessionMeetingService from '../../services/SessionMeetingService'
import {
  LookupError,
  NotAllowedError,
  UnauthorizedFeature,
} from '../../models/Errors'
import { getDbUlid } from '../../models/pgUtils'
import { GetSessionByIdResult, SessionActivity } from '../../models/Session'
import {
  DmIneligibilityReason,
  ensureCanJoinSession,
} from '../../services/SessionService'
import { CurrentSession } from '../../types/session'
import { InputError, SessionJoinError } from '../../models/Errors'
import { ReportSessionError } from '../../utils/session-utils'
import { RoleContext } from '../../services/UserRolesService'
import * as cache from '../../cache'
import QueueService from '../../services/QueueService'
import * as PhotoDnaService from '../../services/PhotoDnaService'
import * as NotifyVolunteerService from '../../services/NotifyVolunteerService'
import SocketService from '../../services/SocketService'
import * as SessionFlagsService from '../../services/SessionFlagsService'
import * as SessionOfferService from '../../services/SessionOfferService'
import * as SessionTranslationService from '../../services/SessionTranslationService'
import { minutesInMs } from '../../utils/time-utils'
import * as VolunteerService from '../../services/VolunteerService'
import * as VolunteerRepo from '../../models/Volunteer'
import { buildVolunteerContactInfo } from '../mocks/generate'

vi.mock(import('../../models/Session/queries'))
vi.mock(import('../../models/Student/queries'))
vi.mock(import('../../models/User'))
vi.mock(import('../../models/UserAction/queries'))
vi.mock(import('../../models/SessionAudio'))
vi.mock(import('../../models/Subjects'))
vi.mock(import('../../models/Teacher'))
vi.mock(import('../../services/UserService'))
vi.mock(import('../../services/SessionFlagsService'))
vi.mock(import('../../services/QueueService'))
vi.mock(import('../../services/PhotoDnaService'))
vi.mock(import('../../services/NotifyVolunteerService'))
vi.mock(import('../../services/SocketService'))
vi.mock(import('../../services/SessionHoldsService'))
vi.mock(import('../../services/SessionOfferService'))
vi.mock(import('../../services/SessionTranslationService'))
vi.mock(import('../../services/PresenceService'))
vi.mock(import('../../cache'))
vi.mock(import('../../services/VolunteerService'))
vi.mock(import('../../models/Volunteer'))

describe('SessionService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.resetAllMocks()
  })

  const mockSessionRepo = vi.mocked(SessionRepo)
  const mockedSessionAudioRepo = vi.mocked(SessionAudioRepo)
  const mockFeatureFlagService = vi.mocked(FeatureFlagService)
  const mockedTeacherRepo = vi.mocked(TeacherRepo)
  const mockedUserRepo = vi.mocked(UserRepo)
  const mockedCache = vi.mocked(cache)
  const mockedQueueService = vi.mocked(QueueService)
  const mockedPhotoDnaService = vi.mocked(PhotoDnaService)
  const mockedNotifyVolunteerService = vi.mocked(NotifyVolunteerService)
  const mockedSubjectsRepo = vi.mocked(SubjectsRepo)
  const mockedAnalyticsService = vi.mocked(AnalyticsService)
  const mockedSessionFlagsService = vi.mocked(SessionFlagsService)
  const mockedVolunteerService = vi.mocked(VolunteerService)
  const mockedVolunteerRepo = vi.mocked(VolunteerRepo)
  const mockedSocketService = vi.mocked(SocketService)

  describe('reportSession', () => {
    test('should ban the user with ban_type of COMPLETE when reported for STUDENT_RUDE', async () => {
      const reportReason = SESSION_REPORT_REASON.STUDENT_RUDE
      const reportMessage = 'User was rude'
      const source = 'recap'
      const user = buildVolunteer()
      const session = buildSession({
        studentId: 'studentId',
        volunteerId: user.id,
      })

      mockSessionRepo.getSessionById.mockImplementation(async () => session)
      const sessionId = session.id
      mockSessionRepo.updateSessionReported.mockResolvedValue()

      const data = {
        sessionId,
        reportReason,
        reportMessage,
        source,
      }

      await SessionService.reportSession(user, data)

      //Verify that the user was banned with the COMPLETE type
      expect(UserRepo.banUserById).toHaveBeenCalledWith(
        'studentId',
        USER_BAN_TYPES.COMPLETE,
        USER_BAN_REASONS.SESSION_REPORTED
      )
    })

    test.each([
      { source: 'recap' }, // DMs
      { source: 'session' },
    ])(
      'should not ban the user if the ban reason is STUDENT_SAFETY',
      async (args) => {
        const reportReason = SESSION_REPORT_REASON.STUDENT_SAFETY
        const reportMessage = 'Abc123'
        const source = args.source
        const user = buildVolunteer()
        const session = buildSession({
          studentId: 'studentId',
          volunteerId: user.id,
        })

        mockSessionRepo.getSessionById.mockImplementation(async () => session)
        const sessionId = session.id
        mockSessionRepo.updateSessionReported.mockResolvedValue()

        await SessionService.reportSession(user, {
          sessionId,
          reportReason,
          reportMessage,
          source,
        })

        // Student was NOT banned
        expect(UserRepo.banUserById).not.toHaveBeenCalled()
        expect(mockSessionRepo.updateSessionReported).toHaveBeenCalledTimes(1)
      }
    )

    test.each([
      {
        filer: 'coach',
        reporterIsCoach: true,
        reason: SESSION_REPORT_REASON.STUDENT_RUDE,
        dmFlag: UserSessionFlags.coachReportedStudentDm,
      },
      {
        filer: 'student',
        reporterIsCoach: false,
        reason:
          SESSION_REPORT_REASON.COACH_DM_TO_STUDENT_INAPPROPRIATE_LANGUAGE,
        dmFlag: UserSessionFlags.studentReportedCoachDm,
      },
    ])(
      'stores, flags and alerts with the $filer as reporter and the other participant as reported',
      async ({ reporterIsCoach, reason, dmFlag }) => {
        const coach = buildVolunteer()
        const student = buildStudent()
        const session = buildSession({
          studentId: student.id,
          volunteerId: coach.id,
        })
        const reportedUserId = reporterIsCoach ? student.id : coach.id
        mockSessionRepo.getSessionById.mockResolvedValue(session)
        mockSessionRepo.updateSessionReported.mockResolvedValue()

        await SessionService.reportSession(reporterIsCoach ? coach : student, {
          sessionId: session.id,
          reportReason: reason,
          reportMessage: 'message',
          source: 'recap',
        })

        expect(mockSessionRepo.updateSessionReported).toHaveBeenCalledWith(
          session.id,
          reason,
          'message',
          reporterIsCoach ? coach.id : student.id,
          reportedUserId
        )
        expect(mockSessionRepo.updateSessionFlagsById).toHaveBeenCalledWith(
          session.id,
          [dmFlag],
          expect.anything()
        )
        const [cacheKey, emailData] = mockedCache.save.mock.calls[0]
        expect(cacheKey).toBe(`${session.id}-reported`)
        expect(JSON.parse(emailData as string).userId).toBe(reportedUserId)
      }
    )

    test('rejects an unknown reportReason before writing a report or banning', async () => {
      const user = buildVolunteer()

      await expect(
        SessionService.reportSession(user, {
          sessionId: 'sessionId',
          reportReason: 'reason',
          reportMessage: 'message',
          source: 'recap',
        })
      ).rejects.toThrow(InputError)

      expect(mockSessionRepo.updateSessionReported).not.toHaveBeenCalled()
      expect(UserRepo.banUserById).not.toHaveBeenCalled()
    })

    test('rejects a report from someone outside the session', async () => {
      const session = buildSession({
        studentId: buildStudent().id,
        volunteerId: buildVolunteer().id,
      })
      mockSessionRepo.getSessionById.mockResolvedValue(session)

      await expect(
        SessionService.reportSession(buildVolunteer(), {
          sessionId: session.id,
          reportReason: SESSION_REPORT_REASON.STUDENT_RUDE,
          reportMessage: 'message',
          source: 'recap',
        })
      ).rejects.toThrow(ReportSessionError)

      expect(mockSessionRepo.updateSessionReported).not.toHaveBeenCalled()
      expect(UserRepo.banUserById).not.toHaveBeenCalled()
    })
  })

  describe('Session audio', () => {
    describe('updateSessionAudio', () => {
      it('Throws a LookupError if the session audio does not exist', async () => {
        mockedSessionAudioRepo.updateSessionAudio.mockResolvedValue(undefined)
        await expect(() =>
          SessionService.updateSessionAudio('123', {})
        ).rejects.toThrow(LookupError)
      })

      it('Returns the updated SessionAudio', async () => {
        const sessionId = '123'
        const volunteerJoinedAt = new Date()
        const sessionAudio = {
          id: '123',
          sessionId,
          studentJoinedAt: new Date(),
          volunteerJoinedAt,
          resourceUri: 'resource-uri',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
        mockedSessionAudioRepo.updateSessionAudio.mockResolvedValue(
          sessionAudio
        )
        const result = await SessionService.updateSessionAudio(sessionId, {
          volunteerJoinedAt,
        })
        expect(result).toEqual(sessionAudio)
      })
    })
  })

  describe('ensureCanJoinSession', () => {
    describe('Complete bans', () => {
      it('Throws an error if a volunteer is joining while the student is complete-banned', async () => {
        const student = buildUserContactInfo()
        const session = buildWaitingCurrentSession({
          studentId: student.id,
          student: buildCurrentSessionUser({ id: student.id }),
        })
        mockSessionRepo.getCurrentSessionBySessionId.mockResolvedValue(session)
        const joiningUser = buildUserContactInfo({
          banType: undefined,
          roleContext: new RoleContext(
            ['volunteer', 'admin'],
            'volunteer',
            'volunteer'
          ),
        })
        mockedUserRepo.getUsersBanStatuses.mockResolvedValue([
          { id: joiningUser.id, banType: null },
          { id: student.id, banType: 'complete' },
        ])

        await expect(() =>
          ensureCanJoinSession(joiningUser, session.id)
        ).rejects.toThrow(
          'Attempting to join session with complete-banned user'
        )
      })

      it('Throws an error if the volunteer joining the session is complete-banned', async () => {
        const student = buildUserContactInfo()
        const session = buildWaitingCurrentSession({
          studentId: student.id,
          student: buildCurrentSessionUser({ id: student.id }),
        })
        mockSessionRepo.getCurrentSessionBySessionId.mockResolvedValue(session)
        const joiningUser = buildUserContactInfo({
          banType: 'complete',
          roleContext: new RoleContext(['volunteer'], 'volunteer', 'volunteer'),
        })
        mockedUserRepo.getUsersBanStatuses.mockResolvedValue([
          { id: joiningUser.id, banType: 'complete' },
          { id: student.id, banType: null },
        ])

        await expect(() =>
          ensureCanJoinSession(joiningUser, session.id)
        ).rejects.toThrow(
          'Attempting to join session with complete-banned user'
        )
      })
    })

    describe('Shadow bans', () => {
      it('Throws an error if the volunteer is shadow-banned', async () => {
        const student = buildUserContactInfo()
        const session = buildWaitingCurrentSession({
          studentId: student.id,
          student: buildCurrentSessionUser({ id: student.id }),
        })
        mockSessionRepo.getCurrentSessionBySessionId.mockResolvedValue(session)
        const joiningUser = buildUserContactInfo({
          banType: 'shadow',
          roleContext: new RoleContext(['volunteer'], 'volunteer', 'volunteer'),
        })
        mockedUserRepo.getUsersBanStatuses.mockResolvedValue([
          { id: joiningUser.id, banType: 'shadow' },
          { id: student.id, banType: null },
        ])

        await expect(() =>
          ensureCanJoinSession(joiningUser, session.id)
        ).rejects.toThrow('Shadow-banned volunteer attempting to join session')
      })

      it('Throws an error if the student is shadow-banned and the volunteer is NOT an admin', async () => {
        const student = buildUserContactInfo()
        const session = buildWaitingCurrentSession({
          studentId: student.id,
          student: buildCurrentSessionUser({ id: student.id }),
        })
        mockSessionRepo.getCurrentSessionBySessionId.mockResolvedValue(session)
        const joiningUser = buildUserContactInfo({
          banType: undefined,
          roleContext: new RoleContext(['volunteer'], 'volunteer', 'volunteer'),
        })
        mockedUserRepo.getUsersBanStatuses.mockResolvedValue([
          { id: joiningUser.id, banType: null },
          { id: student.id, banType: 'shadow' },
        ])

        await expect(() =>
          ensureCanJoinSession(joiningUser, session.id)
        ).rejects.toThrow(
          'Volunteer attempting to join session of shadow-banned student'
        )
      })

      it('Allows an admin volunteer to join even if the student is shadow-banned', async () => {
        const student = buildUserContactInfo()
        const session = buildWaitingCurrentSession({
          studentId: student.id,
          student: buildCurrentSessionUser({ id: student.id }),
        })
        mockSessionRepo.getCurrentSessionBySessionId.mockResolvedValue(session)
        const joiningUser = buildUserContactInfo({
          approved: true,
          banType: undefined,
          roleContext: new RoleContext(
            ['volunteer', 'admin'],
            'volunteer',
            'volunteer'
          ),
        })
        mockedUserRepo.getUsersBanStatuses.mockResolvedValue([
          { id: joiningUser.id, banType: null },
          { id: student.id, banType: 'shadow' },
        ])

        const actual = await ensureCanJoinSession(joiningUser, session.id)
        expect(actual).toEqual(session)
      })
    })

    describe('Ended sessions', () => {
      const studentId = getDbUlid()
      const volunteerId = getDbUlid()

      it.each([
        ['student', studentId, 'student', 'SESSION_ENDED'],
        ['volunteer', volunteerId, 'volunteer', 'SESSION_ENDED'],
        ['another student', getDbUlid(), 'student', undefined],
        ['another volunteer', getDbUlid(), 'volunteer', undefined],
      ] as const)(
        'Refuses the %s with code %s',
        async (_, joiningUserId, role, code) => {
          const session = buildCurrentSession({
            studentId,
            volunteerId,
            endedAt: new Date(),
          })
          mockSessionRepo.getCurrentSessionBySessionId.mockResolvedValue(
            session
          )
          mockedUserRepo.getUsersBanStatuses.mockResolvedValue([])
          const joiningUser = buildUserContactInfo({
            id: joiningUserId,
            roleContext: new RoleContext([role], role, role),
          })

          await expect(
            ensureCanJoinSession(joiningUser, session.id)
          ).rejects.toMatchObject({
            message: 'Attempting to join ended session',
            code,
          })
        }
      )
    })
  })

  describe('joinSession', () => {
    const setup = (openSessionId: string | undefined) => {
      const volunteer = buildUserContactInfo({
        approved: true,
        roleContext: new RoleContext(['volunteer'], 'volunteer', 'volunteer'),
      })
      const session = buildWaitingCurrentSession({
        volunteerId: undefined,
        studentId: getDbUlid(),
      })
      mockSessionRepo.getCurrentSessionBySessionId.mockResolvedValue(session)
      mockedUserRepo.getUsersBanStatuses.mockResolvedValue([])
      mockSessionRepo.getCurrentSessionIdByVolunteerId.mockResolvedValue(
        openSessionId
      )
      mockedSocketService.getInstance.mockReturnValue({
        emitSessionChange: vi.fn(),
      } as any)
      mockSessionRepo.getSessionById.mockResolvedValue(
        buildSession({
          id: session.id,
          studentId: session.studentId,
          volunteerId: volunteer.id,
        })
      )
      return { volunteer, session }
    }

    test('refuses a coach who has an open session and leaves the session without a coach', async () => {
      const { volunteer, session } = setup(getDbUlid())

      await expect(
        SessionService.joinSession(volunteer, session.id, {})
      ).rejects.toThrow(SessionJoinError)
      expect(mockSessionRepo.updateSessionFailedJoinsById).toHaveBeenCalledWith(
        session.id,
        volunteer.id,
        'VOLUNTEER_IN_ANOTHER_SESSION'
      )
      expect(mockSessionRepo.updateSessionVolunteerById).not.toHaveBeenCalled()
      expect(
        mockSessionRepo.getCurrentSessionIdByVolunteerId
      ).toHaveBeenCalledWith(volunteer.id, expect.anything())
    })

    test('does not refuse a coach already assigned to the session they reload', async () => {
      const { volunteer, session } = setup(getDbUlid())
      session.volunteerId = volunteer.id

      await SessionService.joinSession(volunteer, session.id, {})

      expect(
        mockSessionRepo.updateSessionFailedJoinsById
      ).not.toHaveBeenCalled()
    })

    test('does not refuse a coach whose open session is the one being joined', async () => {
      const { volunteer, session } = setup(undefined)
      mockSessionRepo.getCurrentSessionIdByVolunteerId.mockResolvedValue(
        session.id
      )

      await SessionService.joinSession(volunteer, session.id, {})

      expect(
        mockSessionRepo.updateSessionFailedJoinsById
      ).not.toHaveBeenCalled()
    })

    test('assigns a coach who has no open session', async () => {
      const { volunteer, session } = setup(undefined)

      await SessionService.joinSession(volunteer, session.id, {})

      expect(mockSessionRepo.updateSessionVolunteerById).toHaveBeenCalledWith(
        session.id,
        volunteer.id
      )
      expect(
        mockSessionRepo.updateSessionFailedJoinsById
      ).not.toHaveBeenCalled()
    })

    test('refuses a coach when another coach was saved first', async () => {
      const { volunteer, session } = setup(undefined)
      mockSessionRepo.getSessionById.mockResolvedValue(
        buildSession({
          id: session.id,
          studentId: session.studentId,
          volunteerId: getDbUlid(),
        })
      )

      await expect(
        SessionService.joinSession(volunteer, session.id, {})
      ).rejects.toThrow(SessionJoinError)
      expect(
        vi.mocked(SessionOfferService).onSessionJoined
      ).not.toHaveBeenCalled()
    })

    describe('translating what the student wrote before the coach joined', () => {
      const translation = {
        sessionId: 'session',
        user: 'student',
        contents: 'hola',
        translation: 'hello',
        outcome: 'translated' as const,
      }

      // TODO: Review test.
      test('sends the translations once, on the first join', async () => {
        const { volunteer, session } = setup(undefined)
        const emitSessionTranslation = vi.fn()
        mockedSocketService.getInstance.mockReturnValue({
          emitSessionChange: vi.fn(),
          emitSessionTranslation,
        } as any)
        vi.mocked(
          SessionTranslationService.translateEarlierMessages
        ).mockResolvedValue([translation])

        await SessionService.joinSession(volunteer, session.id, {})
        await SessionService.joinSession(volunteer, session.id, {})

        expect(emitSessionTranslation).toHaveBeenCalledTimes(1)
        expect(emitSessionTranslation).toHaveBeenCalledWith(translation)
      })

      // TODO: Review test.
      test("doesn't hold up the join", async () => {
        const { volunteer, session } = setup(undefined)
        vi.mocked(
          SessionTranslationService.translateEarlierMessages
        ).mockReturnValue(new Promise(() => {}))

        expect(
          await SessionService.joinSession(volunteer, session.id, {})
        ).toMatchObject({ id: session.id })
      })
    })

    describe('scheduling the coach to rejoin the queue', () => {
      // onSessionJoined takes the coach out of the queue and, if they were in it,
      // writes the rejoin key (covered in SessionOfferService/index.test.ts)
      test('hands the first join to SessionOfferService, which writes the rejoin key', async () => {
        const { volunteer, session } = setup(undefined)

        await SessionService.joinSession(volunteer, session.id, {})

        expect(
          vi.mocked(SessionOfferService).onSessionJoined
        ).toHaveBeenCalledTimes(1)
        expect(
          vi.mocked(SessionOfferService).onSessionJoined
        ).toHaveBeenCalledWith(session.id, volunteer.id)

        // Now join the session again and make sure onSessionJoined still only called once
        await SessionService.joinSession(volunteer, session.id, {})

        expect(
          vi.mocked(SessionOfferService).onSessionJoined
        ).toHaveBeenCalledTimes(1)
      })
    })
  })

  describe('endSession', () => {
    beforeEach(() => {
      vi.spyOn(
        AssignmentsService,
        'updateStudentAssignmentAfterSession'
      ).mockResolvedValue()
      vi.spyOn(SessionMeetingService, 'endMeeting').mockResolvedValue()
    })

    afterEach(() => {
      vi.restoreAllMocks()
    })

    async function endSession(session: CurrentSession) {
      mockSessionRepo.getCurrentSessionBySessionId.mockResolvedValue(session)
      mockSessionRepo.updateSessionToEnd.mockResolvedValue({
        ...session,
        endedAt: new Date(),
      })
      await SessionService.endSession(session.id, session.studentId)
    }

    test('tries to put the coach back in the queue when a matched session ends', async () => {
      const session = buildCurrentSession()

      await endSession(session)

      expect(
        vi.mocked(SessionOfferService).maybeRejoinQueue
      ).toHaveBeenCalledTimes(1)
      expect(
        vi.mocked(SessionOfferService).maybeRejoinQueue
      ).toHaveBeenCalledWith(session.volunteerId)
    })

    test('does not try to put anyone back in the queue when an unmatched session ends', async () => {
      const session = buildWaitingCurrentSession()

      await endSession(session)

      expect(
        vi.mocked(SessionOfferService).maybeRejoinQueue
      ).not.toHaveBeenCalled()
    })
  })

  describe('isRecapDmsAvailable', () => {
    let session: GetSessionByIdResult

    beforeEach(() => {
      session = buildSession({
        studentId: getDbUlid(),
        volunteerId: getDbUlid(),
      })
      mockSessionRepo.getSessionById.mockResolvedValue(session)
      mockSessionRepo.sessionHasBannedParticipant.mockResolvedValue(false)
    })

    const getActual = async () =>
      await SessionService.isRecapDmsAvailable(session.id, session.volunteerId!)

    it('Is available while neither user is complete-banned', async () => {
      mockSessionRepo.sessionHasBannedParticipant.mockResolvedValue(false)
      expect(await getActual()).toEqual({ eligible: true })
      // Now if one of them is banned, DMs shouldn't be available
      mockSessionRepo.sessionHasBannedParticipant.mockResolvedValue(true)
      expect(await getActual()).toEqual({
        eligible: false,
        ineligibleReason: DmIneligibilityReason.SessionHasBannedParticipant,
      })
    })

    it.each([
      ['the volunteer', { eligible: true }, () => session.volunteerId!],
      ['the student', { eligible: true }, () => session.studentId],
      [
        'an outsider',
        {
          eligible: false,
          ineligibleReason: DmIneligibilityReason.NotSessionParticipant,
        },
        () => getDbUlid(),
      ],
    ])('For %s, answers %j', async (_who, expected, getUserId) => {
      expect(
        await SessionService.isRecapDmsAvailable(session.id, getUserId())
      ).toEqual(expected)
    })
  })

  describe('isEligibleForSessionRecap', () => {
    const tutoredMs = minutesInMs(2)
    let session: GetSessionByIdResult

    beforeEach(() => {
      const volunteerJoinedAt = new Date(Date.now() - minutesInMs(5))
      session = buildSession({
        studentId: getDbUlid(),
        volunteerId: getDbUlid(),
        volunteerJoinedAt,
        endedAt: new Date(volunteerJoinedAt.getTime() + minutesInMs(3)),
      })
      mockSessionRepo.getSessionById.mockResolvedValue(session)
      mockSessionRepo.sessionHasBannedParticipant.mockResolvedValue(false)
      mockSessionRepo.getSessionActivity.mockResolvedValue([
        {
          user: session.studentId,
          createdAt: new Date(volunteerJoinedAt.getTime() + tutoredMs),
        } as SessionActivity,
      ])
      mockedSessionFlagsService.computeSessionFlags.mockResolvedValue([])
      mockSessionRepo.isInSessionHistory.mockResolvedValue(true)
    })

    it('Is not eligible when a participant is banned', async () => {
      mockSessionRepo.sessionHasBannedParticipant.mockResolvedValue(true)

      expect(await SessionService.isEligibleForSessionRecap(session.id)).toBe(
        false
      )
      expect(mockSessionRepo.isInSessionHistory).not.toHaveBeenCalled()
    })

    it.each([true, false])(
      'Checks Session History with the stored time tutored, answering %s',
      async (inSessionHistory) => {
        session.timeTutored = tutoredMs
        mockSessionRepo.isInSessionHistory.mockResolvedValue(inSessionHistory)

        expect(await SessionService.isEligibleForSessionRecap(session.id)).toBe(
          inSessionHistory
        )
        expect(mockSessionRepo.isInSessionHistory).toHaveBeenCalledWith(
          session.id,
          session.studentId,
          undefined
        )
        expect(
          mockedSessionFlagsService.computeSessionFlags
        ).not.toHaveBeenCalled()
        expect(mockSessionRepo.getSessionActivity).not.toHaveBeenCalled()
      }
    )

    it.each([
      ['no absence', [], [], tutoredMs],
      ['a computed absence', [], [UserSessionFlags.absentStudent], 0],
      ['a stored absence', [UserSessionFlags.absentVolunteer], [], 0],
    ])(
      'Before time tutored is stored, checks Session History with the time the job will store given %s',
      async (_, storedFlags, computedFlags, expected) => {
        session.flags = storedFlags
        mockedSessionFlagsService.computeSessionFlags.mockResolvedValue(
          computedFlags
        )

        await SessionService.isEligibleForSessionRecap(session.id)
        expect(mockSessionRepo.isInSessionHistory).toHaveBeenCalledWith(
          session.id,
          session.studentId,
          expected
        )

        session.flags = [...storedFlags, ...computedFlags]
        await SessionService.processCalculateMetrics(session.id)
        expect(mockSessionRepo.updateSessionTimeTutored).toHaveBeenCalledWith(
          session.id,
          expected
        )
      }
    )
  })

  describe('processSessionReported', () => {
    function buildCachedReport(sessionId: string) {
      return {
        userId: getDbUlid(),
        reportedBy: 'volunteer1@upchieve.org',
        reportReason: SESSION_REPORT_REASON.STUDENT_RUDE,
        reportMessage: 'Student made a your mom joke',
        isBanReason: true,
        sessionId,
      }
    }

    test('should queue job to send emails for reported session from cache', async () => {
      const sessionId = getDbUlid()
      const jobData = buildCachedReport(sessionId)
      mockedCache.get.mockResolvedValueOnce(JSON.stringify(jobData))

      await SessionService.processSessionReported(sessionId)

      expect(mockedQueueService.add).toHaveBeenLastCalledWith(
        'EmailSessionReported',
        { delay: 0 },
        jobData
      )
      expect(mockedCache.remove).toHaveBeenCalledWith(`${sessionId}-reported`)
    })

    test('should queue the job with userId and sessionId in the job data', async () => {
      const sessionId = getDbUlid()
      const jobData = buildCachedReport(sessionId)
      mockedCache.get.mockResolvedValueOnce(JSON.stringify(jobData))

      await SessionService.processSessionReported(sessionId)

      const [, , data] = mockedQueueService.add.mock.calls[0]
      expect(data).toMatchObject({ userId: jobData.userId, sessionId })
    })

    test('should not queue a job when the session was never reported', async () => {
      const sessionId = getDbUlid()
      mockedCache.get.mockRejectedValueOnce(
        new cache.KeyNotFoundError(`${sessionId}-reported`)
      )

      await expect(
        SessionService.processSessionReported(sessionId)
      ).resolves.toBeUndefined()

      expect(mockedQueueService.add).not.toHaveBeenCalled()
      expect(mockedCache.remove).not.toHaveBeenCalled()
    })

    test('should throw error if error is not an instance of cache.KeyNotFound', async () => {
      const sessionId = getDbUlid()
      mockedCache.get.mockRejectedValueOnce(new Error('test error'))

      await expect(
        SessionService.processSessionReported(sessionId)
      ).rejects.toThrow('test error')
    })
  })

  describe('saveSessionImage', () => {
    test('does not save a session image rejected by PhotoDNA', async () => {
      const sessionId = getDbUlid()
      const userId = getDbUlid()
      const image = {
        buffer: Buffer.from('fake-image-data'),
        mimetype: 'image/png',
      } as Express.Multer.File
      mockedPhotoDnaService.checkAgainstPhotoDNA.mockRejectedValueOnce(
        new Error('PhotoDNA match')
      )

      await expect(
        SessionService.saveSessionImage({
          sessionId,
          userId,
          isVolunteer: false,
          image,
        })
      ).rejects.toThrow('PhotoDNA match')
      expect(mockedPhotoDnaService.checkAgainstPhotoDNA).toHaveBeenCalledWith(
        image,
        userId,
        sessionId
      )
      expect(mockSessionRepo.updateSessionPhotoKey).not.toHaveBeenCalled()
    })

    test('should reject the upload when the blockSessionImageUpload flag is enabled', async () => {
      const sessionId = getDbUlid()
      const userId = getDbUlid()
      mockFeatureFlagService.blockSessionImageUpload.mockResolvedValue(true)

      await expect(
        SessionService.saveSessionImage({
          sessionId,
          image: {
            originalname: 'test.png',
            buffer: Buffer.from('fake-image-data'),
          } as unknown as Express.Multer.File,
          userId,
          isVolunteer: false,
        })
      ).rejects.toThrow(UnauthorizedFeature)

      expect(
        mockFeatureFlagService.blockSessionImageUpload
      ).toHaveBeenCalledWith(userId)
      expect(mockSessionRepo.getSessionById).not.toHaveBeenCalled()
      expect(mockSessionRepo.updateSessionPhotoKey).not.toHaveBeenCalled()
    })
  })

  describe('getImageAndUploadUrl', () => {
    afterEach(() => {
      vi.restoreAllMocks()
    })

    test('rejects when the blockSessionImageUpload flag is enabled', async () => {
      const sessionId = getDbUlid()
      const userId = getDbUlid()
      mockFeatureFlagService.blockSessionImageUpload.mockResolvedValue(true)

      await expect(
        SessionService.getImageAndUploadUrl(sessionId, userId)
      ).rejects.toThrow(UnauthorizedFeature)

      expect(
        mockFeatureFlagService.blockSessionImageUpload
      ).toHaveBeenCalledWith(userId)
      expect(mockSessionRepo.updateSessionPhotoKey).not.toHaveBeenCalled()
    })

    test('signs an upload URL for the image URL it returns', async () => {
      const sessionId = getDbUlid()
      mockFeatureFlagService.blockSessionImageUpload.mockResolvedValue(false)
      const getUploadUrl = vi
        .spyOn(AwsService, 'getSessionPhotoUploadUrl')
        .mockResolvedValue('https://example.com/upload')

      const result = await SessionService.getImageAndUploadUrl(
        sessionId,
        getDbUlid()
      )

      const photoKey = mockSessionRepo.updateSessionPhotoKey.mock.calls[0][1]
      expect(mockSessionRepo.updateSessionPhotoKey).toHaveBeenCalledWith(
        sessionId,
        photoKey
      )
      expect(getUploadUrl).toHaveBeenCalledWith(photoKey)
      expect(result).toEqual({
        uploadUrl: 'https://example.com/upload',
        imageUrl: `https://session-photo-bucket.s3.amazonaws.com/${photoKey}`,
      })
    })
  })

  describe('startSession', () => {
    const mockedSessionOfferService = vi.mocked(SessionOfferService)

    async function startNewSession() {
      const student = buildUserContactInfo()
      const newSession = buildCurrentSession({ studentId: student.id })
      mockedSubjectsRepo.getSubjectAndTopic.mockResolvedValue({
        subjectName: 'algebraOne',
        subjectId: 1,
        subjectDisplayName: 'Algebra 1',
        topicName: 'math',
        topicId: 1,
        topicDisplayName: 'Math',
        toolType: 'whiteboard',
      })
      mockSessionRepo.createSession.mockResolvedValue(newSession)

      await SessionService.startSession(student, {
        subject: 'algebraOne',
        topic: 'math',
        sessionSubTopic: 'linearEquations',
        sessionType: 'math',
        userAgent: 'jest',
      })
      return newSession
    }

    let random: MockInstance

    beforeEach(() => {
      // draws the session for offering
      random = vi.spyOn(Math, 'random').mockReturnValue(0)
    })

    afterEach(() => {
      random.mockRestore()
    })

    test('begins regular notifications for a new session with no requested coach', async () => {
      const newSession = await startNewSession()

      expect(
        mockedNotifyVolunteerService.beginRegularNotifications
      ).toHaveBeenCalledWith(newSession)
      expect(
        vi.mocked(PresenceService).expectPassiveCoachesToRespondTo
      ).toHaveBeenCalledWith(newSession)
      expect(
        mockedSessionOfferService.hideFromSessionList
      ).not.toHaveBeenCalled()
      expect(mockedSessionOfferService.makeInitialOffer).not.toHaveBeenCalled()
    })

    test('offers the session without regular notifications when session offers are enabled', async () => {
      mockFeatureFlagService.isSessionOffersEnabled.mockResolvedValue(true)
      mockedSessionOfferService.hideFromSessionList.mockResolvedValue(true)

      const newSession = await startNewSession()

      expect(
        mockFeatureFlagService.isSessionOffersEnabled
      ).toHaveBeenCalledWith(newSession.studentId)
      expect(
        mockedSessionOfferService.hideFromSessionList
      ).toHaveBeenCalledWith(newSession)
      expect(mockedSessionOfferService.makeInitialOffer).toHaveBeenCalledWith(
        newSession
      )
      expect(
        mockedNotifyVolunteerService.beginRegularNotifications
      ).not.toHaveBeenCalled()
      expect(
        vi.mocked(PresenceService).expectPassiveCoachesToRespondTo
      ).not.toHaveBeenCalled()
    })

    test('begins regular notifications when offering the session cannot start', async () => {
      mockFeatureFlagService.isSessionOffersEnabled.mockResolvedValue(true)
      mockedSessionOfferService.hideFromSessionList.mockResolvedValue(false)

      const newSession = await startNewSession()

      expect(mockedSessionOfferService.makeInitialOffer).not.toHaveBeenCalled()
      expect(
        mockedNotifyVolunteerService.beginRegularNotifications
      ).toHaveBeenCalledWith(newSession)
    })

    test('should not create a session when the requested volunteer is not certified in the subject', async () => {
      const student = buildUserContactInfo()
      mockedSubjectsRepo.getSubjectAndTopic.mockResolvedValue({
        subjectName: 'algebraOne',
        subjectId: 1,
        subjectDisplayName: 'Algebra 1',
        topicName: 'math',
        topicId: 1,
        topicDisplayName: 'Math',
        toolType: 'whiteboard',
      })
      mockedVolunteerRepo.getVolunteerContactInfoById.mockResolvedValue(
        buildVolunteerContactInfo()
      )
      mockedVolunteerService.canRequestSubjectWithVolunteer.mockResolvedValue(
        false
      )

      await expect(
        SessionService.startSession(student, {
          subject: 'algebraOne',
          topic: 'math',
          sessionSubTopic: 'linearEquations',
          sessionType: 'math',
          userAgent: 'test',
          requestedVolunteerId: getDbUlid(),
        })
      ).rejects.toThrow('Requested volunteer cannot tutor this subject')
      expect(mockSessionRepo.createSession).not.toHaveBeenCalled()
    })
  })

  describe('openSessionToAll', () => {
    test(`rejects opening another student's session`, async () => {
      const student = buildUserContactInfo()
      const session = buildSession({ studentId: getDbUlid() })
      mockSessionRepo.getSessionById.mockResolvedValue(session)

      await expect(
        SessionService.openSessionToAll(session.id, student)
      ).rejects.toThrow(NotAllowedError)

      expect(mockSessionRepo.openSessionToAll).not.toHaveBeenCalled()
      expect(
        mockedNotifyVolunteerService.beginRegularNotifications
      ).not.toHaveBeenCalled()
    })

    test('returns the matched session without notifying other volunteers', async () => {
      const student = buildUserContactInfo()
      const session = buildSession({ studentId: student.id })
      mockSessionRepo.getSessionById.mockResolvedValue(session)
      const currentSession = buildCurrentSession({
        id: session.id,
        studentId: student.id,
        volunteerId: getDbUlid(),
      })
      mockSessionRepo.openSessionToAll.mockResolvedValue(false)
      mockSessionRepo.getCurrentSessionBySessionId.mockResolvedValue(
        currentSession
      )

      expect(
        await SessionService.openSessionToAll(currentSession.id, student)
      ).toEqual(currentSession)
      expect(
        mockedNotifyVolunteerService.beginRegularNotifications
      ).not.toHaveBeenCalled()
      expect(mockedSocketService.getInstance).not.toHaveBeenCalled()
    })

    test('begins regular notifications when the request is opened in the database', async () => {
      const student = buildUserContactInfo()
      const session = buildSession({ studentId: student.id })
      const currentSession = buildCurrentSession({
        id: session.id,
        studentId: student.id,
        openedToAllAt: new Date(),
      })
      mockSessionRepo.getSessionById.mockResolvedValue(session)
      mockSessionRepo.openSessionToAll.mockResolvedValue(true)
      mockSessionRepo.getCurrentSessionBySessionId.mockResolvedValue(
        currentSession
      )
      mockedSocketService.getInstance.mockReturnValue({
        emitSessionChange: vi.fn(),
      } as unknown as SocketService)

      const result = await SessionService.openSessionToAll(session.id, student)

      expect(result).toEqual(currentSession)
      expect(mockSessionRepo.openSessionToAll).toHaveBeenCalledWith(session.id)

      expect(
        mockedNotifyVolunteerService.beginRegularNotifications
      ).toHaveBeenCalledWith(currentSession, 0)
      expect(
        vi.mocked(PresenceService).expectPassiveCoachesToRespondTo
      ).toHaveBeenCalledWith(currentSession)
    })
  })

  describe('session recap access', () => {
    const studentId = getDbUlid()
    const volunteerId = getDbUlid()
    const otherId = getDbUlid()

    const cases = [
      {
        who: 'a participant',
        userId: studentId,
        isTeacher: false,
        classStudents: [],
        allowed: true,
      },
      {
        who: 'the volunteer participant',
        userId: volunteerId,
        isTeacher: false,
        classStudents: [],
        allowed: true,
      },
      {
        who: 'a non-participant',
        userId: otherId,
        isTeacher: false,
        classStudents: [],
        allowed: false,
      },
      {
        who: 'a teacher of the student',
        userId: otherId,
        isTeacher: true,
        classStudents: [studentId],
        allowed: true,
      },
      {
        who: 'a teacher of another student',
        userId: otherId,
        isTeacher: true,
        classStudents: [getDbUlid()],
        allowed: false,
      },
    ]

    test.each(cases)(
      'getSessionRecap for $who, allowed is $allowed',
      async ({ userId, isTeacher, classStudents, allowed }) => {
        mockedTeacherRepo.getAllStudentsForTeacher.mockResolvedValue(
          classStudents
        )
        mockSessionRepo.getSessionRecap.mockResolvedValue(
          buildRecapSession({ studentId, volunteerId })
        )
        const result = SessionService.getSessionRecap(
          getDbUlid(),
          userId,
          isTeacher
        )
        if (allowed) await expect(result).resolves.toBeDefined()
        else await expect(result).rejects.toThrow(NotAllowedError)
      }
    )

    test.each([
      {
        who: 'a participant',
        userId: studentId,
        isTeacher: false,
        allowed: true,
      },
      {
        who: 'a non-participant',
        userId: otherId,
        isTeacher: false,
        allowed: false,
      },
      {
        who: 'a teacher of the student',
        userId: otherId,
        isTeacher: true,
        allowed: true,
      },
    ])(
      'getRecapSessionForDms for $who, allowed is $allowed',
      async ({ userId, isTeacher, allowed }) => {
        mockedTeacherRepo.getAllStudentsForTeacher.mockResolvedValue([
          studentId,
        ])
        mockSessionRepo.getCurrentSessionBySessionId.mockResolvedValue(
          buildCurrentSession({ studentId, volunteerId })
        )
        const result = SessionService.getRecapSessionForDms(
          getDbUlid(),
          userId,
          isTeacher
        )
        if (allowed) await expect(result).resolves.toBeDefined()
        else await expect(result).rejects.toThrow(NotAllowedError)
      }
    )
  })

  describe('processSessionEndedAnalytics', () => {
    test('sends SESSION_CLOSED for both the student and the volunteer', async () => {
      const studentId = getDbUlid()
      const volunteerId = getDbUlid()
      const session = buildSession({
        studentId,
        volunteerId,
        timeTutored: 1200000,
      })
      mockSessionRepo.getSessionById.mockResolvedValue(session)

      await SessionService.processSessionEndedAnalytics(session.id)

      const expectedProperties = {
        sessionId: session.id,
        studentId,
        volunteerId,
        subject: session.subject,
        topic: session.topic,
        timeTutoredMs: 1200000,
      }
      expect(mockedAnalyticsService.captureEvent).toHaveBeenCalledTimes(2)
      expect(mockedAnalyticsService.captureEvent).toHaveBeenCalledWith(
        studentId,
        'SESSION_CLOSED',
        {
          ...expectedProperties,
          role: 'student',
        }
      )
      expect(mockedAnalyticsService.captureEvent).toHaveBeenCalledWith(
        volunteerId,
        'SESSION_CLOSED',
        { ...expectedProperties, role: 'volunteer' }
      )
    })

    test('sends only the student event for an unmatched session', async () => {
      const studentId = getDbUlid()
      const session = buildSession({ studentId })
      mockSessionRepo.getSessionById.mockResolvedValue(session)

      await SessionService.processSessionEndedAnalytics(session.id)

      expect(mockedAnalyticsService.captureEvent).toHaveBeenCalledTimes(1)
      expect(mockedAnalyticsService.captureEvent).toHaveBeenCalledWith(
        studentId,
        'SESSION_CLOSED',
        expect.objectContaining({
          volunteerId: null,
          timeTutoredMs: 0,
          role: 'student',
        })
      )
    })
  })
})

import { describe, test, it, expect, beforeAll, beforeEach } from 'vitest'
import {
  buildSessionAudioTranscriptMessageRow,
  buildSessionEditorActivityRow,
  buildSessionMessageRow,
  buildSessionRow,
  buildSessionVoiceMessage,
} from '../mocks/generate'
import { getClient } from '../../db'
import {
  getFilteredSessionHistoryTotalCount,
  getLastSessionEndedAtByVolunteerIds,
  getLatestSession,
  getSessionCountsSinceByVolunteerIds,
  getMessagesForFrontend,
  getSessionActivity,
  getSessionTranscriptItems,
  getVolunteerFirstSessionDate,
  getVolunteersInSessions,
  getVolunteersInOrRequestedForSessions,
  isInSessionHistory,
  isSessionFulfilled,
  updateSessionFlagsById,
  updateSessionReported,
  updateSessionReviewReasonsById,
  updateSessionToEnd,
  getSessionUsers,
} from '../../models/Session'
import { camelCaseKeys, insertSingleRow } from '../db-utils'
import { range } from 'lodash'
import moment from 'moment'
import {
  SESSION_REPORT_REASON,
  USER_SESSION_METRICS,
  UserSessionFlags,
} from '../../constants'
import {
  createTestStudent,
  createTestUser,
  createTestVolunteer,
} from './seed-utils'
import config from '../../config'

describe('Session repo', () => {
  const dbClient = getClient()
  const studentId = '01919662-885c-d39a-1749-5aaf18cf5d3b'
  const volunteerId = '01919662-8804-8772-ecf7-b08dfa28c6e4'

  describe('Session history', () => {
    describe('getTotalSessionHistory', () => {
      it('Reports the correct number of total sessions for the user', async () => {
        const timeTutored = 100000
        const endedAt = new Date()
        const createdAt = moment().subtract(1, 'hours').toDate()
        for (const _ in range(0, 5)) {
          const sessionRow = await buildSessionRow({
            studentId,
            volunteerId,
            timeTutored,
            createdAt,
            endedAt,
          })
          await insertSingleRow('sessions', sessionRow, dbClient)
        }

        const total = await getFilteredSessionHistoryTotalCount(studentId)
        expect(total).toEqual(5)
      })
    })
  })

  describe('getMessagesForFrontend', () => {
    let sessionId: string

    beforeAll(async () => {
      const sessionRow = await buildSessionRow(
        {
          studentId,
          volunteerId,
          volunteerJoinedAt: new Date(),
        },
        dbClient
      )
      sessionId = (await insertSingleRow('sessions', sessionRow, dbClient)).id
    })

    it('Returns all session messages', async () => {
      const t1 = moment().subtract(5, 'minute').toDate()
      const t2 = moment().subtract(4, 'minutes').toDate()
      const t3 = moment().subtract(3, 'minutes').toDate()
      const t4 = moment().subtract(2, 'minutes').toDate()

      // A regular chat/text message
      const firstMessage = buildSessionMessageRow(studentId, sessionId, {
        contents: '1',
        createdAt: t1,
      })
      // Audio transcript message
      const secondMessage = buildSessionAudioTranscriptMessageRow(
        studentId,
        sessionId,
        {
          message: '2',
          saidAt: t2,
        }
      )
      const thirdMessage = buildSessionMessageRow(volunteerId, sessionId, {
        contents: '3',
        createdAt: t3,
      })
      const fourthMessage = buildSessionVoiceMessage(volunteerId, sessionId, {
        transcript: '4',
        createdAt: t4,
      })

      await insertSingleRow('session_messages', firstMessage, dbClient)
      await insertSingleRow(
        'session_audio_transcript_messages',
        secondMessage,
        dbClient
      )
      await insertSingleRow('session_messages', thirdMessage, dbClient)
      const voiceMessageId = (
        await insertSingleRow('session_voice_messages', fourthMessage, dbClient)
      ).id

      const messagesInOrder = await getMessagesForFrontend(sessionId, dbClient)
      expect(messagesInOrder.length).toEqual(4)
      expect(messagesInOrder.map((message) => message.createdAt)).toEqual([
        t1,
        t2,
        t3,
        t4,
      ])
      expect(messagesInOrder.map((message) => message.contents)).toEqual([
        '1',
        '2',
        '3',
        voiceMessageId, // for voice messages, the id is returned as the message
      ])
    })
  })

  describe('getSessionActivity', () => {
    let sessionId: string

    beforeEach(async () => {
      const sessionRow = await buildSessionRow(
        {
          studentId,
          volunteerId,
          volunteerJoinedAt: new Date(),
        },
        dbClient
      )
      sessionId = (await insertSingleRow('sessions', sessionRow, dbClient)).id
    })

    it('Returns messages and editor activity interleaved in chronological order', async () => {
      const t1 = moment().subtract(5, 'minutes').toDate()
      const t2 = moment().subtract(4, 'minutes').toDate()
      const t3 = moment().subtract(3, 'minutes').toDate()
      const t4 = moment().subtract(2, 'minutes').toDate()

      await insertSingleRow(
        'session_editor_activity',
        buildSessionEditorActivityRow(volunteerId, sessionId, {
          source: 'quill',
          createdAt: t4,
        }),
        dbClient
      )
      await insertSingleRow(
        'session_messages',
        buildSessionMessageRow(studentId, sessionId, {
          contents: 'first',
          createdAt: t1,
        }),
        dbClient
      )
      await insertSingleRow(
        'session_audio_transcript_messages',
        buildSessionAudioTranscriptMessageRow(volunteerId, sessionId, {
          message: 'third',
          saidAt: t3,
        }),
        dbClient
      )
      await insertSingleRow(
        'session_editor_activity',
        buildSessionEditorActivityRow(studentId, sessionId, {
          source: 'whiteboard',
          createdAt: t2,
        }),
        dbClient
      )

      const activity = await getSessionActivity(sessionId, dbClient)

      expect(activity.length).toEqual(4)
      expect(activity.map((a) => a.createdAt)).toEqual([t1, t2, t3, t4])
      expect(activity.map((a) => a.user)).toEqual([
        studentId,
        studentId,
        volunteerId,
        volunteerId,
      ])
    })

    it('Returns editor activity with the source preserved', async () => {
      await insertSingleRow(
        'session_editor_activity',
        buildSessionEditorActivityRow(studentId, sessionId, {
          source: 'whiteboard',
          createdAt: moment().subtract(2, 'minutes').toDate(),
        }),
        dbClient
      )
      await insertSingleRow(
        'session_editor_activity',
        buildSessionEditorActivityRow(volunteerId, sessionId, {
          source: 'quill',
          createdAt: moment().subtract(1, 'minutes').toDate(),
        }),
        dbClient
      )

      const activity = await getSessionActivity(sessionId, dbClient)

      expect(activity.length).toEqual(2)
      expect(
        activity.map((a) => ('source' in a ? a.source : undefined))
      ).toEqual(['whiteboard', 'quill'])
    })

    it('Returns an empty array for a session with no messages or editor activity', async () => {
      const activity = await getSessionActivity(sessionId, dbClient)
      expect(activity).toEqual([])
    })
  })

  describe('getSessionTranscript', () => {
    it('Returns the correct message type for each type of message', async () => {
      const endedAt = moment().add(5, 'hours')
      const sessionObject = await buildSessionRow({
        studentId,
        volunteerId,
        endedAt: endedAt.toDate(),
      })
      const session = await insertSingleRow('sessions', sessionObject, dbClient)
      // Student text message
      const studentTextMessage = 'Hi, can you help me with homework?'
      await insertSingleRow(
        'session_messages',
        buildSessionMessageRow(studentId, session.id, {
          senderId: studentId,
          contents: studentTextMessage,
          createdAt: moment().subtract(6, 'minutes').toDate(),
        }),
        dbClient
      )

      // Volunteer text message
      const volunteerTextMessage = 'Sure, what are you working on?'
      await insertSingleRow(
        'session_messages',
        buildSessionMessageRow(volunteerId, session.id, {
          senderId: volunteerId,
          contents: volunteerTextMessage,
          createdAt: moment().subtract(5, 'minutes').toDate(),
        }),
        dbClient
      )

      // Volunteer voice transcription
      const volunteerVoiceTranscription = 'Can you hear me on the mic?'
      await insertSingleRow(
        'session_audio_transcript_messages',
        buildSessionAudioTranscriptMessageRow(volunteerId, session.id, {
          message: volunteerVoiceTranscription,
          saidAt: moment().subtract(4, 'minutes').toDate(),
        }),
        dbClient
      )

      // Student voice transcription
      const studentVoiceTranscription = 'Yup'
      await insertSingleRow(
        'session_audio_transcript_messages',
        buildSessionAudioTranscriptMessageRow(studentId, session.id, {
          message: studentVoiceTranscription,
          saidAt: moment().subtract(3, 'minutes').toDate(),
        }),
        dbClient
      )

      // Volunteer DM
      const volunteerDm = 'Do you still need help with this?'
      await insertSingleRow(
        'session_messages',
        buildSessionMessageRow(volunteerId, session.id, {
          contents: volunteerDm,
          createdAt: endedAt.add(1, 'minute').toDate(),
        }),
        dbClient
      )

      // Student DM
      const studentDm = 'No thanks'
      await insertSingleRow(
        'session_messages',
        buildSessionMessageRow(studentId, session.id, {
          contents: studentDm,
          createdAt: endedAt.add(2, 'minutes').toDate(),
        }),
        dbClient
      )

      const actualTranscript = await getSessionTranscriptItems(session.id) // DMs happen after the session is over
      const expectedTranscript = [
        {
          messageType: 'session_message',
          message: studentTextMessage,
          userId: studentId,
          role: 'student',
        },
        {
          messageType: 'session_message',
          message: volunteerTextMessage,
          userId: volunteerId,
          role: 'volunteer',
        },
        {
          messageType: 'transcription',
          message: volunteerVoiceTranscription,
          userId: volunteerId,
          role: 'volunteer',
        },
        {
          messageType: 'transcription',
          message: studentVoiceTranscription,
          userId: studentId,
          role: 'student',
        },
        {
          messageType: 'direct_message',
          message: volunteerDm,
          userId: volunteerId,
          role: 'volunteer',
        },
        {
          messageType: 'direct_message',
          message: studentDm,
          userId: studentId,
          role: 'student',
        },
      ]

      expect(actualTranscript.length).toEqual(6)
      expect(
        actualTranscript.map((item) => ({
          messageType: item.messageType,
          message: item.message,
          userId: item.userId,
          role: item.role,
        }))
      ).toEqual(expectedTranscript)
    })
  })

  describe('getSessionUsers', () => {
    const VOLUNTEER_ROLE_ID = 2

    it('Returns sessions by the role the user took in each - S2V', async () => {
      // A single role volunteer
      const testVolunteer = await createTestUser(dbClient)
      await createTestVolunteer(dbClient, testVolunteer.id)
      // A student-volunteer
      const studentVolunteer = await createTestStudent(dbClient)
      // A single role student
      const testStudent = await createTestStudent(dbClient)
      const userId = studentVolunteer.user_id
      await dbClient.query(
        'INSERT INTO volunteer_profiles (user_id, photo_id_s3_key) VALUES ($1, $2)',
        [studentVolunteer.user_id, null]
      )
      await dbClient.query(
        'INSERT INTO users_roles (user_id, role_id) VALUES ($1, $2)',
        [userId, VOLUNTEER_ROLE_ID]
      )

      // First check: No prior sessions exist
      // Session where userId is the student
      const firstSession = await insertSingleRow(
        'sessions',
        await buildSessionRow({
          studentId: userId,
          volunteerId: testVolunteer.id,
        }),
        dbClient
      )
      const actual1 = await getSessionUsers(
        firstSession.id,
        firstSession.studentId,
        firstSession.volunteerId,
        dbClient
      )
      expect(actual1.student.id).toEqual(userId)
      expect(actual1.student.pastSessions).toEqual([firstSession.id])
      expect(actual1.student.pastSessionsByRole).toEqual({
        asStudent: [firstSession.id],
        asVolunteer: [],
      })

      // Session where userId is the student (again)
      const secondSession = await insertSingleRow(
        'sessions',
        await buildSessionRow({
          studentId: userId,
          volunteerId: testVolunteer.id,
        }),
        dbClient
      )
      const actual2 = await getSessionUsers(
        secondSession.id,
        secondSession.studentId,
        secondSession.volunteerId,
        dbClient
      )
      expect(actual2.student.id).toEqual(userId)
      expect(actual2.student.pastSessions).toEqual([
        firstSession.id,
        secondSession.id,
      ])
      expect(actual2.student.pastSessionsByRole).toEqual({
        asStudent: [firstSession.id, secondSession.id],
        asVolunteer: [],
      })

      // Session where userId is the volunteer
      const thirdSession = await insertSingleRow(
        'sessions',
        await buildSessionRow({
          studentId: testStudent.user_id,
          volunteerId: userId,
        }),
        dbClient
      )
      const actual3 = await getSessionUsers(
        thirdSession.id,
        thirdSession.studentId,
        thirdSession.volunteerId,
        dbClient
      )
      expect(actual3.student.id).toEqual(testStudent.user_id)
      expect(actual3.volunteer?.id).toEqual(userId)
      expect(actual3.volunteer?.pastSessions).toEqual([
        firstSession.id,
        secondSession.id,
        thirdSession.id,
      ])
      expect(actual3.volunteer?.pastSessionsByRole).toEqual({
        asStudent: [firstSession.id, secondSession.id],
        asVolunteer: [thirdSession.id],
      })
    })

    it('Returns session by the role the user took in each - single role users', async () => {
      const testStudent = await createTestStudent(dbClient)
      const testVolunteer = await createTestUser(dbClient)
      await createTestVolunteer(dbClient, testVolunteer.id)

      const firstSession = await insertSingleRow(
        'sessions',
        await buildSessionRow({
          studentId: testStudent.user_id,
          volunteerId: testVolunteer.id,
        }),
        dbClient
      )
      const actual1 = await getSessionUsers(
        firstSession.id,
        firstSession.studentId,
        firstSession.volunteerId,
        dbClient
      )
      expect(actual1.student.pastSessions).toEqual([firstSession.id])
      expect(actual1.volunteer?.pastSessions).toEqual([firstSession.id])
      expect(actual1.student.pastSessionsByRole).toEqual({
        asStudent: [firstSession.id],
        asVolunteer: [],
      })
      expect(actual1.volunteer?.pastSessionsByRole).toEqual({
        asStudent: [],
        asVolunteer: [firstSession.id],
      })

      const secondSession = await insertSingleRow(
        'sessions',
        await buildSessionRow({
          studentId: testStudent.user_id,
          volunteerId: testVolunteer.id,
        }),
        dbClient
      )
      const actual2 = await getSessionUsers(
        secondSession.id,
        secondSession.studentId,
        secondSession.volunteerId,
        dbClient
      )
      expect(actual2.student.pastSessions).toEqual([
        firstSession.id,
        secondSession.id,
      ])
      expect(actual2.volunteer?.pastSessions).toEqual([
        firstSession.id,
        secondSession.id,
      ])
      expect(actual2.student.pastSessionsByRole).toEqual({
        asStudent: [firstSession.id, secondSession.id],
        asVolunteer: [],
      })
      expect(actual2.volunteer?.pastSessionsByRole).toEqual({
        asStudent: [],
        asVolunteer: [firstSession.id, secondSession.id],
      })
    })
  })

  const getFlagId = (flag: UserSessionFlags | USER_SESSION_METRICS) => {
    switch (flag) {
      case UserSessionFlags.safetyConcern:
        return 30
      case UserSessionFlags.generalModerationIssue:
        return 29
      case UserSessionFlags.coachReportedStudentDm:
        return 17
      default:
        throw new Error(
          'getFlagId has no entry for this session flag - add one!'
        )
    }
  }

  describe('updateSessionFlagsById', () => {
    const getFlagsForSession = async (sessionId: string) => {
      return dbClient.query(
        'SELECT * FROM sessions_session_flags WHERE session_id = $1',
        [sessionId]
      )
    }

    it('Inserts the flags for session', async () => {
      const sessionObj = await buildSessionRow({ studentId }, dbClient)
      const session = await insertSingleRow('sessions', sessionObj, dbClient)
      const initialFlags = await getFlagsForSession(session.id)
      expect(initialFlags.rows.length).toEqual(0)
      const flags = [
        UserSessionFlags.generalModerationIssue,
        UserSessionFlags.safetyConcern,
      ]
      await updateSessionFlagsById(session.id, flags, dbClient)
      const updatedFlags = await getFlagsForSession(session.id)
      expect(updatedFlags.rows.length).toEqual(2)
      expect(updatedFlags.rows[0].session_flag_id).toEqual(getFlagId(flags[0]))
      expect(updatedFlags.rows[1].session_flag_id).toEqual(getFlagId(flags[1]))
    })

    it('Does not insert a flag if it already exists for the session', async () => {
      const sessionObj = await buildSessionRow({ studentId }, dbClient)
      const session = await insertSingleRow('sessions', sessionObj, dbClient)
      const flags = [
        UserSessionFlags.generalModerationIssue,
        UserSessionFlags.safetyConcern,
      ]
      await updateSessionFlagsById(session.id, flags, dbClient)
      const initialFlags = await getFlagsForSession(session.id)
      expect(initialFlags.rows.length).toEqual(2)
      expect(initialFlags.rows[0].session_flag_id).toEqual(getFlagId(flags[0]))
      expect(initialFlags.rows[1].session_flag_id).toEqual(getFlagId(flags[1]))

      // Now insert 2 more flags, 1 of them being a repeat
      const nextFlags = [
        UserSessionFlags.coachReportedStudentDm,
        UserSessionFlags.generalModerationIssue,
      ]
      await updateSessionFlagsById(session.id, nextFlags, dbClient)
      const updatedFlags = await getFlagsForSession(session.id)
      expect(updatedFlags.rows.length).toEqual(3)
      // existing flags
      expect(updatedFlags.rows[0].session_flag_id).toEqual(getFlagId(flags[0]))
      expect(updatedFlags.rows[1].session_flag_id).toEqual(getFlagId(flags[1]))
      // new flag
      expect(updatedFlags.rows[2].session_flag_id).toEqual(
        getFlagId(nextFlags[0])
      )
    })
  })

  describe('updateSessionReviewReasonsById', () => {
    const getReviewReasonsForSession = async (sessionId: string) => {
      return dbClient.query(
        'SELECT * FROM session_review_reasons WHERE session_id = $1',
        [sessionId]
      )
    }

    it('Inserts review reasons based on the flags', async () => {
      const sessionObj = await buildSessionRow({ studentId }, dbClient)
      const session = await insertSingleRow('sessions', sessionObj, dbClient)
      const reviewReasons = [
        UserSessionFlags.generalModerationIssue,
        UserSessionFlags.safetyConcern,
      ]
      await updateSessionReviewReasonsById(
        session.id,
        reviewReasons,
        false,
        dbClient
      )
      const actualReviewReasons = await getReviewReasonsForSession(session.id)
      expect(actualReviewReasons.rows.length).toEqual(2)
      expect(actualReviewReasons.rows[0].session_flag_id).toEqual(
        getFlagId(reviewReasons[0])
      )
      expect(actualReviewReasons.rows[1].session_flag_id).toEqual(
        getFlagId(reviewReasons[1])
      )
    })

    it('Does not insert duplicate review reason', async () => {
      const sessionObj = await buildSessionRow({ studentId }, dbClient)
      const session = await insertSingleRow('sessions', sessionObj, dbClient)
      const reviewReasons = [
        UserSessionFlags.generalModerationIssue,
        UserSessionFlags.safetyConcern,
      ]
      await updateSessionReviewReasonsById(
        session.id,
        reviewReasons,
        false,
        dbClient
      )
      const actualReviewReasons = await getReviewReasonsForSession(session.id)
      expect(actualReviewReasons.rows.length).toEqual(2)
      expect(actualReviewReasons.rows[0].session_flag_id).toEqual(
        getFlagId(reviewReasons[0])
      )
      expect(actualReviewReasons.rows[1].session_flag_id).toEqual(
        getFlagId(reviewReasons[1])
      )

      // Now insert 2 more review reasons, 1 of them being a duplicate
      const nextReviewReasons = [
        UserSessionFlags.generalModerationIssue,
        UserSessionFlags.coachReportedStudentDm,
      ]
      await updateSessionReviewReasonsById(
        session.id,
        nextReviewReasons,
        false,
        dbClient
      )
      const secondActualReviewReasons = await getReviewReasonsForSession(
        session.id
      )
      expect(secondActualReviewReasons.rows.length).toEqual(3)
      expect(secondActualReviewReasons.rows[0].session_flag_id).toEqual(
        getFlagId(reviewReasons[0])
      )
      expect(secondActualReviewReasons.rows[1].session_flag_id).toEqual(
        getFlagId(reviewReasons[1])
      )
      expect(secondActualReviewReasons.rows[2].session_flag_id).toEqual(
        getFlagId(nextReviewReasons[1])
      )
    })
  })

  describe('updateSessionFlagsById', () => {
    let session: any

    beforeEach(async () => {
      const sessionObj = await buildSessionRow({ studentId }, dbClient)
      session = await insertSingleRow('sessions', sessionObj, dbClient)
    })

    const getSessionFlagNameById = (id: number): UserSessionFlags => {
      let flag: UserSessionFlags | null = null
      switch (id) {
        case 17:
          flag = UserSessionFlags.coachReportedStudentDm
          break
        case 18:
          flag = UserSessionFlags.studentReportedCoachDm
          break
        case 25:
          flag = UserSessionFlags.hateSpeech
          break
        case 26:
          flag = UserSessionFlags.inappropriateConversation
          break
        case 27:
          flag = UserSessionFlags.platformCircumvention
          break
        case 28:
          flag = UserSessionFlags.pii
          break
        case 29:
          flag = UserSessionFlags.safetyConcern
          break
        case 30:
          flag = UserSessionFlags.generalModerationIssue
          break
      }
      if (!flag) throw new Error(`Unknown flag with id ${id}`)
      return flag
    }

    it('Inserts a single flag', async () => {
      const flagsToInsert = [UserSessionFlags.pii]
      await updateSessionFlagsById(session.id, flagsToInsert)
      const actualFlags = await dbClient.query(
        'SELECT * FROM sessions_session_flags WHERE session_id = $1',
        [session.id]
      )
      expect(actualFlags.rows.length).toEqual(1)
      expect(
        getSessionFlagNameById(actualFlags.rows[0].session_flag_id)
      ).toEqual(flagsToInsert[0])
    })

    it('Inserts multiple flags', async () => {
      const flagsToInsert = [
        UserSessionFlags.pii,
        UserSessionFlags.safetyConcern,
        UserSessionFlags.coachReportedStudentDm,
      ]
      await updateSessionFlagsById(session.id, flagsToInsert)
      const actualFlags = await dbClient.query(
        'SELECT * FROM sessions_session_flags WHERE session_id = $1',
        [session.id]
      )
      expect(actualFlags.rows.length).toEqual(3)
      const actualFlagNames = actualFlags.rows.map((flagRow) =>
        getSessionFlagNameById(flagRow.session_flag_id)
      )
      expect(new Set(actualFlagNames)).toEqual(new Set(flagsToInsert))
    })

    it('If the flag already exists, does not insert a new one', async () => {
      const flag = UserSessionFlags.pii
      await updateSessionFlagsById(session.id, [flag])
      const firstResult = await dbClient.query(
        'SELECT * FROM sessions_session_flags WHERE session_id = $1',
        [session.id]
      )
      expect(firstResult.rows.length).toEqual(1)
      expect(
        getSessionFlagNameById(firstResult.rows[0].session_flag_id)
      ).toEqual(flag)

      const nextFlagsToInsert = [
        UserSessionFlags.safetyConcern,
        UserSessionFlags.pii,
        UserSessionFlags.generalModerationIssue,
      ]
      await updateSessionFlagsById(session.id, nextFlagsToInsert)
      const secondResult = await dbClient.query(
        'SELECT * FROM sessions_session_flags WHERE session_id = $1',
        [session.id]
      )
      expect(secondResult.rows.length).toEqual(3)
      const insertedFlagNames = secondResult.rows.map((row) =>
        getSessionFlagNameById(row.session_flag_id)
      )
      expect(new Set(insertedFlagNames)).toEqual(new Set(nextFlagsToInsert))
    })
  })

  describe('updateSessionReviewReasonsById', () => {
    let session: any

    beforeEach(async () => {
      const sessionObj = await buildSessionRow({ studentId }, dbClient)
      session = await insertSingleRow('sessions', sessionObj, dbClient)
    })

    it('Inserts a single review reason', async () => {
      const reviewReason = UserSessionFlags.absentVolunteer
      const reviewReasonId = 2
      await updateSessionReviewReasonsById(session.id, [reviewReason])
      const actualReviewReasons = await dbClient.query(
        'SELECT * FROM session_review_reasons WHERE session_id = $1',
        [session.id]
      )
      expect(actualReviewReasons.rows.length).toEqual(1)
      expect(actualReviewReasons.rows[0].session_flag_id).toEqual(
        reviewReasonId
      )
    })

    it('Inserts multiple review reasons', async () => {
      const reviewReasons = [
        UserSessionFlags.absentVolunteer,
        UserSessionFlags.pii,
      ]
      const reviewReasonIds = [2, 28]
      await updateSessionReviewReasonsById(session.id, reviewReasons)
      const actualReviewReasons = await dbClient.query(
        'SELECT * FROM session_review_reasons WHERE session_id = $1',
        [session.id]
      )
      expect(actualReviewReasons.rows.length).toEqual(2)
      const flagIds = actualReviewReasons.rows.map((row) => row.session_flag_id)
      expect(new Set(flagIds)).toEqual(new Set(reviewReasonIds))
    })

    it('If the review reason already exists, does not insert a new one', async () => {
      const initialFlag = UserSessionFlags.hateSpeech
      const initialFlagId = 25
      const nextFlagsToInsert = [
        UserSessionFlags.pii,
        UserSessionFlags.absentStudent,
      ]
      const nextFlagsToInsertIds = [1, 28]

      // Insert one flag
      await updateSessionReviewReasonsById(session.id, [initialFlag])
      const initialResult = await dbClient.query(
        'SELECT * FROM session_review_reasons WHERE session_id = $1',
        [session.id]
      )
      expect(initialResult.rows.length).toEqual(1)
      expect(initialResult.rows[0].session_flag_id).toEqual(initialFlagId)

      // Insert multiple flags including the existing
      await updateSessionReviewReasonsById(session.id, [
        ...nextFlagsToInsert,
        initialFlag,
      ])
      const nextResult = await dbClient.query(
        'SELECT * FROM session_review_reasons WHERE session_id = $1',
        [session.id]
      )
      expect(nextResult.rows.length).toEqual(3)
      const finalFlagIds = nextResult.rows.map((row) => row.session_flag_id)
      expect(new Set(finalFlagIds)).toEqual(
        new Set([initialFlagId, ...nextFlagsToInsertIds])
      )
    })
  })

  describe('updateSessionToEnd', () => {
    const getSessionRow = async (sessionId: string) => {
      const rows = (
        await dbClient.query('SELECT * FROM sessions WHERE id = $1', [
          sessionId,
        ])
      ).rows
      return camelCaseKeys(rows[0])
    }

    it('Sets endedBy to null when none is provided', async () => {
      const session = await insertSingleRow(
        'sessions',
        await buildSessionRow({
          studentId,
          volunteerId,
        }),
        dbClient
      )
      const initialRow = await getSessionRow(session.id)
      expect(initialRow.endedByUserId).toBeNull()

      const endedAt = new Date()
      await updateSessionToEnd(session.id, endedAt, null, dbClient)
      const updatedRow = await getSessionRow(session.id)
      expect(updatedRow.id).toEqual(session.id)
      expect(updatedRow.endedByUserId).toBeNull()
      expect(updatedRow.endedAt).toEqual(endedAt)
    })

    it('Sets endedBy to the provided value', async () => {
      const session = await insertSingleRow(
        'sessions',
        await buildSessionRow({
          studentId,
          volunteerId,
        }),
        dbClient
      )
      const initialRow = await getSessionRow(session.id)
      expect(initialRow.endedByUserId).toBeNull()

      const endedAt = new Date()
      await updateSessionToEnd(session.id, endedAt, volunteerId, dbClient)
      const updatedRow = await getSessionRow(session.id)
      expect(updatedRow.id).toEqual(session.id)
      expect(updatedRow.endedByUserId).toEqual(volunteerId)
      expect(updatedRow.endedAt).toEqual(endedAt)
    })
  })

  describe('getLatestSession', () => {
    it('Returns the correct session, or none if there is none', async () => {
      const session = await insertSingleRow(
        'sessions',
        await buildSessionRow({
          volunteerId,
          studentId,
          endedAt: new Date(),
          endedByUserId: volunteerId,
        }),
        dbClient
      )
      const asStudent = await getLatestSession(volunteerId, 'student')
      expect(asStudent).toBeUndefined()
      const asVolunteer = await getLatestSession(volunteerId, 'volunteer')
      expect(asVolunteer?.id).toEqual(session.id)
      expect(asVolunteer?.endedByUserId).toEqual(volunteerId)
    })
  })

  describe('isInSessionHistory', () => {
    const longEnough = config.minSessionLength + 1

    beforeAll(async () => {
      // Another listed session for the same student, so a check that ignored
      // the session id would answer true.
      await insertSingleRow(
        'sessions',
        await buildSessionRow({
          studentId,
          volunteerId,
          endedAt: new Date(),
          timeTutored: longEnough,
        }),
        dbClient
      )
    })

    it.each([
      ['a stored time over the minimum', longEnough, undefined, true],
      [
        'a stored time at the minimum',
        config.minSessionLength,
        undefined,
        false,
      ],
      ['an unsaved time over the minimum', 0, longEnough, true],
      ['an unsaved time at the minimum', 0, config.minSessionLength, false],
    ])(
      'Matches Session History for %s',
      async (_, timeTutored, unsavedTimeTutored, expected) => {
        const session = await insertSingleRow(
          'sessions',
          await buildSessionRow({
            studentId,
            volunteerId,
            endedAt: new Date(),
            timeTutored,
          }),
          dbClient
        )

        expect(
          await isInSessionHistory(session.id, studentId, unsavedTimeTutored)
        ).toBe(expected)
      }
    )

    it.each([
      ['has not ended', { volunteerId, endedAt: undefined }],
      ['has no coach', { volunteerId: undefined, endedAt: new Date() }],
    ])('Excludes a session that %s', async (_, overrides) => {
      const session = await insertSingleRow(
        'sessions',
        await buildSessionRow({ studentId, timeTutored: 0, ...overrides }),
        dbClient
      )

      expect(await isInSessionHistory(session.id, studentId, longEnough)).toBe(
        false
      )
    })
  })

  describe('isSessionFulfilled', () => {
    test('returns false if the session has not ended and has no volunteer', async () => {
      const session = await buildSessionRow({
        studentId,
        endedAt: undefined,
        volunteerJoinedAt: undefined,
      })
      await insertSingleRow('sessions', session, getClient())

      const result = await isSessionFulfilled(session.id)
      expect(result).toBe(false)
    })

    test('returns true if the session has ended', async () => {
      const session = await buildSessionRow({
        studentId,
        endedAt: new Date(),
        volunteerJoinedAt: undefined,
      })
      await insertSingleRow('sessions', session, getClient())

      const result = await isSessionFulfilled(session.id)
      expect(result).toBe(true)
    })

    test('returns true if a volunteer has joined', async () => {
      const session = await buildSessionRow({
        studentId,
        endedAt: undefined,
        volunteerJoinedAt: new Date(),
      })
      await insertSingleRow('sessions', session, getClient())

      const result = await isSessionFulfilled(session.id)
      expect(result).toBe(true)
    })

    test('returns true if session has ended and a volunteer has joined', async () => {
      const session = await buildSessionRow({
        studentId,
        endedAt: new Date(),
        volunteerJoinedAt: new Date(),
      })
      await insertSingleRow('sessions', session, getClient())

      const result = await isSessionFulfilled(session.id)
      expect(result).toBe(true)
    })
  })

  describe('getVolunteerFirstSessionDate', () => {
    const longEnough = config.minSessionLength + 1

    test('returns the earliest created_at of a qualifying session for the volunteer', async () => {
      const testVolunteerId = (await createTestUser(getClient())).id
      await createTestVolunteer(getClient(), testVolunteerId)

      const earlier = moment().subtract(3, 'days').toDate()
      const later = moment().subtract(1, 'day').toDate()

      await insertSingleRow(
        'sessions',
        await buildSessionRow({
          studentId,
          volunteerId: testVolunteerId,
          createdAt: earlier,
          endedAt: earlier,
          timeTutored: longEnough,
        }),
        getClient()
      )
      await insertSingleRow(
        'sessions',
        await buildSessionRow({
          studentId,
          volunteerId: testVolunteerId,
          createdAt: later,
          endedAt: later,
          timeTutored: longEnough,
        }),
        getClient()
      )

      const result = await getVolunteerFirstSessionDate(testVolunteerId)
      expect(result).toEqual(earlier)
    })

    test('ignores sessions that have not ended or are too short', async () => {
      const testVolunteerId = (await createTestUser(getClient())).id
      await createTestVolunteer(getClient(), testVolunteerId)

      const notEnded = moment().subtract(5, 'days').toDate()
      const tooShort = moment().subtract(4, 'days').toDate()
      const qualifying = moment().subtract(2, 'days').toDate()

      await insertSingleRow(
        'sessions',
        await buildSessionRow({
          studentId,
          volunteerId: testVolunteerId,
          createdAt: notEnded,
          endedAt: undefined,
          timeTutored: longEnough,
        }),
        getClient()
      )
      await insertSingleRow(
        'sessions',
        await buildSessionRow({
          studentId,
          volunteerId: testVolunteerId,
          createdAt: tooShort,
          endedAt: new Date(),
          timeTutored: config.minSessionLength,
        }),
        getClient()
      )
      await insertSingleRow(
        'sessions',
        await buildSessionRow({
          studentId,
          volunteerId: testVolunteerId,
          createdAt: qualifying,
          endedAt: new Date(),
          timeTutored: longEnough,
        }),
        getClient()
      )

      const result = await getVolunteerFirstSessionDate(testVolunteerId)
      expect(result).toEqual(qualifying)
    })

    test('returns undefined when the volunteer has no qualifying sessions', async () => {
      const testVolunteerId = (await createTestUser(getClient())).id
      await createTestVolunteer(getClient(), testVolunteerId)

      const result = await getVolunteerFirstSessionDate(testVolunteerId)
      expect(result).toBeUndefined()
    })
  })

  describe('getVolunteersInSessions', () => {
    test('returns the ids of volunteers in an active session', async () => {
      const id1 = (await createTestUser(getClient())).id
      await createTestVolunteer(getClient(), id1)
      const id2 = (await createTestUser(getClient())).id
      await createTestVolunteer(getClient(), id2)
      const id3 = (await createTestUser(getClient())).id
      await createTestVolunteer(getClient(), id3)
      const id4 = (await createTestUser(getClient())).id
      await createTestVolunteer(getClient(), id4)

      const activeSession1 = await buildSessionRow({
        studentId,
        volunteerId: id1,
        volunteerJoinedAt: new Date(),
      })
      await insertSingleRow('sessions', activeSession1, getClient())
      const endedSession = await buildSessionRow({
        studentId,
        endedAt: new Date(),
        volunteerId: id2,
        volunteerJoinedAt: new Date(),
      })
      await insertSingleRow('sessions', endedSession, getClient())
      const activeSession2 = await buildSessionRow({
        studentId,
        volunteerId: id3,
        volunteerJoinedAt: new Date(),
      })
      await insertSingleRow('sessions', activeSession2, getClient())

      const result = await getVolunteersInSessions()

      expect(result).toContain(id1)
      expect(result).toContain(id3)
      expect(result).not.toContain(id2)
      expect(result).not.toContain(id4)
    })
  })

  describe('getVolunteersInOrRequestedForSessions', () => {
    test('returns volunteers in a session or requested by a student still waiting for them', async () => {
      const [
        inSession,
        requested,
        openedToAll,
        requestEnded,
        sessionEnded,
        uninvolved,
      ] = await Promise.all(
        range(6).map(async () => {
          const id = (await createTestUser(getClient())).id
          await createTestVolunteer(getClient(), id)
          return id
        })
      )

      for (const row of [
        { volunteerId: inSession, volunteerJoinedAt: new Date() },
        { requestedVolunteerId: requested },
        { requestedVolunteerId: openedToAll, openedToAllAt: new Date() },
        { requestedVolunteerId: requestEnded, endedAt: new Date() },
        {
          volunteerId: sessionEnded,
          volunteerJoinedAt: new Date(),
          endedAt: new Date(),
        },
      ]) {
        await insertSingleRow(
          'sessions',
          await buildSessionRow({ studentId, ...row }),
          getClient()
        )
      }

      const result = await getVolunteersInOrRequestedForSessions()

      expect(result).toContain(inSession)
      expect(result).toContain(requested)
      expect(result).not.toContain(openedToAll)
      expect(result).not.toContain(requestEnded)
      expect(result).not.toContain(sessionEnded)
      expect(result).not.toContain(uninvolved)
    })
  })

  describe('updateSessionReported', () => {
    it.each([
      { filer: 'student', studentFiled: true },
      { filer: 'coach', studentFiled: false },
    ])(
      'Stores the passed reporter and reported user when the $filer files',
      async ({ studentFiled }) => {
        const student = await createTestStudent(dbClient)
        const coach = await createTestUser(dbClient)
        await createTestVolunteer(dbClient, coach.id)
        const session = await insertSingleRow(
          'sessions',
          await buildSessionRow({
            studentId: student.user_id,
            volunteerId: coach.id,
          }),
          dbClient
        )
        const [reportingUserId, reportedUserId] = studentFiled
          ? [student.user_id, coach.id]
          : [coach.id, student.user_id]

        await updateSessionReported(
          session.id,
          SESSION_REPORT_REASON.STUDENT_SAFETY,
          'message',
          reportingUserId,
          reportedUserId
        )

        const { rows } = await dbClient.query(
          'SELECT reporting_user_id, reported_user_id FROM session_reports WHERE session_id = $1',
          [session.id]
        )
        expect(rows).toEqual([
          {
            reporting_user_id: reportingUserId,
            reported_user_id: reportedUserId,
          },
        ])
      }
    )
  })

  describe('getLastSessionEndedAtByVolunteerIds', () => {
    const minSessionLength = config.minSessionLength

    async function insertSessionLasting(
      volunteerId: string,
      endedAt: Date,
      lengthMs: number,
      overrides: Partial<Parameters<typeof buildSessionRow>[0]> = {}
    ) {
      await insertSingleRow(
        'sessions',
        await buildSessionRow({
          studentId,
          volunteerId,
          volunteerJoinedAt: moment(endedAt)
            .subtract(lengthMs, 'milliseconds')
            .toDate(),
          endedAt,
          ...overrides,
        }),
        getClient()
      )
    }

    test('returns the most recent ended_at for each volunteer with an ended session', async () => {
      const multipleSessionsId = (await createTestUser(getClient())).id
      await createTestVolunteer(getClient(), multipleSessionsId)
      const activeOnlyId = (await createTestUser(getClient())).id
      await createTestVolunteer(getClient(), activeOnlyId)
      const noSessionsId = (await createTestUser(getClient())).id
      await createTestVolunteer(getClient(), noSessionsId)

      const olderEndedAt = moment().subtract(2, 'hours').toDate()
      const latestEndedAt = moment().subtract(1, 'hours').toDate()
      for (const endedAt of [latestEndedAt, olderEndedAt]) {
        await insertSessionLasting(
          multipleSessionsId,
          endedAt,
          minSessionLength + 1
        )
      }
      await insertSingleRow(
        'sessions',
        await buildSessionRow({
          studentId,
          volunteerId: activeOnlyId,
          volunteerJoinedAt: new Date(),
        }),
        getClient()
      )

      const result = await getLastSessionEndedAtByVolunteerIds(
        [multipleSessionsId, activeOnlyId, noSessionsId],
        minSessionLength
      )

      expect(result).toEqual([
        { volunteerId: multipleSessionsId, endedAt: latestEndedAt },
      ])
    })

    test('skips sessions the volunteer was in for minSessionLength or less', async () => {
      const volunteerId = (await createTestUser(getClient())).id
      await createTestVolunteer(getClient(), volunteerId)

      const longEndedAt = moment().subtract(2, 'hours').toDate()
      await insertSessionLasting(volunteerId, longEndedAt, minSessionLength + 1)
      await insertSessionLasting(
        volunteerId,
        moment().subtract(1, 'hours').toDate(),
        minSessionLength
      )

      expect(
        await getLastSessionEndedAtByVolunteerIds(
          [volunteerId],
          minSessionLength
        )
      ).toEqual([{ volunteerId, endedAt: longEndedAt }])
    })

    test('counts a long enough session before time_tutored is stored', async () => {
      const volunteerId = (await createTestUser(getClient())).id
      await createTestVolunteer(getClient(), volunteerId)

      const endedAt = moment().subtract(1, 'minute').toDate()
      await insertSessionLasting(volunteerId, endedAt, minSessionLength + 1, {
        timeTutored: 0,
      })

      expect(
        await getLastSessionEndedAtByVolunteerIds(
          [volunteerId],
          minSessionLength
        )
      ).toEqual([{ volunteerId, endedAt }])
    })

    test('returns an empty array when given no volunteer ids', async () => {
      expect(
        await getLastSessionEndedAtByVolunteerIds([], minSessionLength)
      ).toEqual([])
    })
  })

  describe('getSessionCountsSinceByVolunteerIds', () => {
    const minSessionLength = config.minSessionLength
    const since = moment().subtract(30, 'days').toDate()

    async function insertEndedSession(
      overrides: Parameters<typeof buildSessionRow>[0]
    ) {
      await insertSingleRow(
        'sessions',
        await buildSessionRow({
          volunteerJoinedAt: new Date(),
          timeTutored: minSessionLength + 1,
          ...overrides,
        }),
        getClient()
      )
    }

    test('counts ended sessions since the given date that were long enough with a student', async () => {
      const coachId = (await createTestUser(getClient())).id
      await createTestVolunteer(getClient(), coachId)
      const otherCoachId = (await createTestUser(getClient())).id
      await createTestVolunteer(getClient(), otherCoachId)
      const realStudentId = (await createTestStudent(getClient())).user_id

      const included = moment().subtract(1, 'days').toDate()
      const otherCoachIncluded = moment().subtract(2, 'days').toDate()
      await insertEndedSession({
        studentId: realStudentId,
        volunteerId: coachId,
        endedAt: included,
      })
      await insertEndedSession({
        studentId: realStudentId,
        volunteerId: coachId,
        endedAt: since,
      })
      await insertEndedSession({
        studentId: realStudentId,
        volunteerId: otherCoachId,
        endedAt: otherCoachIncluded,
      })
      // before since
      await insertEndedSession({
        studentId: realStudentId,
        volunteerId: coachId,
        endedAt: moment(since).subtract(1, 'minute').toDate(),
      })
      // too short
      await insertEndedSession({
        studentId: realStudentId,
        volunteerId: coachId,
        endedAt: included,
        timeTutored: minSessionLength,
      })
      // not ended
      await insertEndedSession({
        studentId: realStudentId,
        volunteerId: coachId,
      })

      const result = await getSessionCountsSinceByVolunteerIds(
        [coachId, otherCoachId],
        since,
        minSessionLength
      )

      expect(result).toEqual(
        expect.arrayContaining([
          { volunteerId: coachId, sessionCount: 2 },
          { volunteerId: otherCoachId, sessionCount: 1 },
        ])
      )
      expect(result).toHaveLength(2)
    })

    test('leaves out volunteers with no matching sessions', async () => {
      const coachId = (await createTestUser(getClient())).id
      await createTestVolunteer(getClient(), coachId)

      expect(
        await getSessionCountsSinceByVolunteerIds(
          [coachId],
          since,
          minSessionLength
        )
      ).toEqual([])
    })

    test('returns an empty array when given no volunteer ids', async () => {
      expect(
        await getSessionCountsSinceByVolunteerIds([], since, minSessionLength)
      ).toEqual([])
    })
  })
})

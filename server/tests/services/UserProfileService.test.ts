import { describe, it, expect, beforeEach, vi } from 'vitest'
import * as UserRepo from '../../models/User/queries'
import { buildStudent, buildVolunteer } from '../mocks/generate'
import { updateUserProfile } from '../../services/UserProfileService'
import * as StudentService from '../../services/UserCreationService'
import * as UsersSchoolsRepo from '../../models/UsersSchools'
import { createAccountAction } from '../../models/UserAction'
import { ACCOUNT_USER_ACTIONS, GRADES } from '../../constants'
import { deleteContactByEmail } from '../../services/MailService'
import QueueService from '../../services/QueueService'
import SocketService from '../../services/SocketService'
import { VolunteerPublicInfo } from '../../models/Volunteer/types'

vi.mock(import('../../models/UserAction'))
vi.mock(import('../../services/MailService'))
vi.mock(import('../../services/UserCreationService'))
vi.mock(import('../../models/UsersSchools'))
vi.mock(import('../../models/UsersGradeLevels'))
vi.mock(import('../../services/QueueService'))
vi.mock(import('../../services/SocketService'))
vi.mock(import('../../services/VolunteerService'))
// Factories: automocking loads a module, and the models' import cycle leaves these two half-loaded here.
vi.mock(import('../../models/User/queries'), () => ({
  updateSubjectAlerts: vi.fn(),
  updateUserProfileById: vi.fn(),
}))
vi.mock(import('../../models/Volunteer/queries'), () => ({
  updateVolunteerPublicProfileInfoShared: vi.fn(),
}))

const mockUserRepo = vi.mocked(UserRepo)
const mockedStudentService = vi.mocked(StudentService)
const mockedQueueService = vi.mocked(QueueService)
const mockedSocketService = vi.mocked(SocketService)
const mockGetStudentUser = () => buildStudent()
const mockedStudent = mockGetStudentUser()
const mockedVolunteer = buildVolunteer()

const DEFAULT_VOLUNTEER_REQUEST = {
  deactivated: false,
  smsConsent: true,
  mutedSubjectAlerts: ['subject1', 'subject2'],
  schoolId: 'asdfkajsdfk',
  phone: '23234234',
}

const DEFAULT_REQUEST = {
  deactivated: false,
  smsConsent: true,
}

describe('User Profile', () => {
  describe('updateUserProfile', () => {
    beforeEach(async () => {
      vi.resetAllMocks()
    })

    it.each([
      DEFAULT_VOLUNTEER_REQUEST,
      {
        deactivated: false,
        smsConsent: true,
      },
    ])('Should call the user repo with the correct data', async (req) => {
      await updateUserProfile(mockedStudent, '123', req)

      expect(mockUserRepo.updateUserProfileById).toHaveBeenCalledWith(
        mockedStudent.id,
        req,
        expect.anything()
      )
    })

    it('Volunteer should call update subject alerts', async () => {
      await updateUserProfile(mockedVolunteer, '123', DEFAULT_VOLUNTEER_REQUEST)

      expect(mockUserRepo.updateSubjectAlerts).toHaveBeenCalledWith(
        mockedVolunteer.id,
        DEFAULT_VOLUNTEER_REQUEST.mutedSubjectAlerts,
        expect.anything()
      )
    })

    it("Student shouldn't call update subject alerts", async () => {
      await updateUserProfile(mockedStudent, '123', DEFAULT_REQUEST)

      expect(mockUserRepo.updateSubjectAlerts).toHaveBeenCalledTimes(0)
    })

    it('Student should update school', async () => {
      const schoolId = '1235'
      await updateUserProfile(mockedStudent, '123', {
        ...DEFAULT_REQUEST,
        schoolId,
      })
      expect(mockedStudentService.upsertStudent).toHaveBeenCalledWith(
        { userId: mockedStudent.id, schoolId },
        expect.anything()
      )
    })

    it("Volunteer shouldn't update school", async () => {
      await updateUserProfile(mockedVolunteer, '123', DEFAULT_REQUEST)
      expect(mockedStudentService.upsertStudent).toHaveBeenCalledTimes(0)
    })

    it('removes a school association when schoolId is null', async () => {
      await updateUserProfile(mockedVolunteer, '123', {
        ...DEFAULT_REQUEST,
        schoolId: null,
      })

      expect(UsersSchoolsRepo.deleteUsersSchoolsByUserId).toHaveBeenCalledWith(
        mockedVolunteer.id,
        expect.anything()
      )
    })

    it('deletes SendGrid contact when user is deactivated', async () => {
      await updateUserProfile(mockedVolunteer, '123', {
        ...DEFAULT_REQUEST,
        deactivated: true,
      })

      expect(deleteContactByEmail).toHaveBeenCalledWith(mockedVolunteer.email)
      expect(createAccountAction).toHaveBeenCalledWith({
        action: ACCOUNT_USER_ACTIONS.DEACTIVATED,
        userId: mockedVolunteer.id,
        ipAddress: '123',
      })
    })

    it('queues a SendGrid contact sync job when gradeLevel is present in the update', async () => {
      await updateUserProfile(mockedStudent, '123', {
        ...DEFAULT_REQUEST,
        gradeLevel: GRADES.NINTH,
      })

      expect(mockedQueueService.add).toHaveBeenCalledWith(
        'SyncSendGridContact',
        { delay: 0 },
        { userId: mockedStudent.id }
      )
    })

    describe('coach status sharing', () => {
      const emitVolunteerStatusChanged = vi.fn()

      beforeEach(() => {
        mockedSocketService.getInstance.mockReturnValue({
          emitVolunteerStatusChanged,
        } as unknown as SocketService)
      })

      it.each([
        ['on', [VolunteerPublicInfo.ONLINE_STATUS]],
        ['off', []],
      ])(
        'tells students to re-fetch coach status when sharing is saved with online status %s',
        async (_, publicProfileKeys) => {
          await updateUserProfile(mockedVolunteer, '123', {
            ...DEFAULT_REQUEST,
            publicProfileKeys,
          })

          expect(emitVolunteerStatusChanged).toHaveBeenCalledWith(
            mockedVolunteer.id
          )
        }
      )

      it("doesn't emit a status change when sharing choices aren't part of the update", async () => {
        await updateUserProfile(mockedVolunteer, '123', DEFAULT_REQUEST)

        expect(emitVolunteerStatusChanged).not.toHaveBeenCalled()
      })

      it("doesn't emit a status change for a student", async () => {
        await updateUserProfile(mockedStudent, '123', {
          ...DEFAULT_REQUEST,
          publicProfileKeys: [VolunteerPublicInfo.ONLINE_STATUS],
        })

        expect(emitVolunteerStatusChanged).not.toHaveBeenCalled()
      })

      it('still saves the profile when the status change fails to emit', async () => {
        emitVolunteerStatusChanged.mockImplementationOnce(() => {
          throw new Error('socket server unavailable')
        })

        await expect(
          updateUserProfile(mockedVolunteer, '123', {
            ...DEFAULT_REQUEST,
            publicProfileKeys: [VolunteerPublicInfo.ONLINE_STATUS],
          })
        ).resolves.not.toThrow()
      })
    })

    it("doesn't queue a SendGrid sync job when gradeLevel is absent and user isn't (de)activating", async () => {
      await updateUserProfile(mockedStudent, '123', DEFAULT_REQUEST)

      expect(mockedQueueService.add).toHaveBeenCalledTimes(0)
    })
  })
})

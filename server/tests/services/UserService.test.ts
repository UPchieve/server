import { describe, test, it, expect, beforeEach, vi } from 'vitest'
import { PhotoDnaServiceError } from '../../models/Errors'
import { mockApp, mockPassportMiddleware } from '../mock-app'
import * as UserRepo from '../../models/User/queries'
import { buildStudent } from '../mocks/generate'
import * as UserService from '../../services/UserService'
import * as UserRolesService from '../../services/UserRolesService'
import { getDbUlid } from '../../models/pgUtils'
import type { PrimaryUserRole } from '../../types/users'
import * as StudentRepo from '../../models/Student'
import * as UsersSchoolsRepo from '../../models/UsersSchools'
import * as AwsService from '../../services/AwsService'
import * as PhotoDnaService from '../../services/PhotoDnaService'
import * as VolunteerModel from '../../models/Volunteer'
import { updateStudentPartnerOrgInstance } from '../../services/UserService'

vi.mock(import('../../services/UserRolesService'))
vi.mock(import('../../models/Student/queries'))
vi.mock(import('../../models/UsersSchools/queries'))
vi.mock(import('../../models/UserAction'))
vi.mock(import('../../services/AwsService'))
vi.mock(import('../../services/PhotoDnaService'))
// Factories: automocking loads a module, and the models' import cycle leaves these two half-loaded here.
vi.mock(import('../../models/User/queries'), () => ({
  deleteUserPhoneInfo: vi.fn(),
  getUserForAdminDetail: vi.fn(),
}))
vi.mock(import('../../models/Volunteer'), () => ({
  updateVolunteerForAdmin: vi.fn(),
  updateVolunteerPhotoIdById: vi.fn(),
}))
vi.mock(import('../../models/EmailDomainBlocklist'), () => ({
  getEmailDomainBlocklistEntry: vi.fn().mockResolvedValue(undefined),
}))

const mockUserRepo = vi.mocked(UserRepo)
const mockedUserRolesService = vi.mocked(UserRolesService)
const mockedStudentRepo = vi.mocked(StudentRepo)
const mockedUsersSchoolsRepo = vi.mocked(UsersSchoolsRepo)
const mockedAwsService = vi.mocked(AwsService)
const mockedPhotoDnaService = vi.mocked(PhotoDnaService)
const mockedVolunteerModel = vi.mocked(VolunteerModel)
const mockGetUser = () => buildStudent()
const app = mockApp()
app.use(mockPassportMiddleware(mockGetUser))

beforeEach(() => {
  vi.resetAllMocks()
})

describe('User Service', () => {
  describe('deletePhoneFromAccount', () => {
    it('Should throw an error if it is a volunteer account', async () => {
      const userId = getDbUlid()
      const mockRoleContext = {
        roles: ['volunteer'] as UserRole[],
        activeRole: 'volunteer' as PrimaryUserRole,
        legacyRole: 'volunteer' as PrimaryUserRole,
        hasRole: vi.fn().mockReturnValue(true),
        isActiveRole: vi.fn(),
        isAdmin: vi.fn(),
      }
      mockedUserRolesService.getRoleContext.mockResolvedValue(mockRoleContext)
      await expect(UserService.deletePhoneFromAccount(userId)).rejects.toThrow(
        'Phone information is required for UPchieve volunteers'
      )
    })

    it('Should throw an error if the account has the volunteer role', async () => {
      const userId = getDbUlid()
      const mockRoleContext = {
        roles: ['volunteer'] as UserRole[],
        activeRole: 'volunteer' as PrimaryUserRole,
        legacyRole: 'volunteer' as PrimaryUserRole,
        hasRole: vi.fn().mockReturnValue(true),
        isActiveRole: vi.fn(),
        isAdmin: vi.fn(),
      }
      mockedUserRolesService.getRoleContext.mockResolvedValue(mockRoleContext)
      await expect(UserService.deletePhoneFromAccount(userId)).rejects.toThrow(
        'Phone information is required for UPchieve volunteers'
      )
    })

    it('Should call deleteUserPhoneInfo', async () => {
      const userId = getDbUlid()
      const mockRoleContext = {
        roles: ['student'] as UserRole[],
        activeRole: 'student' as PrimaryUserRole,
        legacyRole: 'student' as PrimaryUserRole,
        hasRole: vi.fn().mockReturnValue(false),
        isActiveRole: vi.fn(),
        isAdmin: vi.fn(),
      }
      mockedUserRolesService.getRoleContext.mockResolvedValue(mockRoleContext)
      await UserService.deletePhoneFromAccount(userId)
      expect(mockUserRepo.deleteUserPhoneInfo).toHaveBeenCalledWith(userId)
    })
  })

  describe('updateStudentPartnerOrgInstance', () => {
    const userId = '123'
    const mockPartnerOrg = {
      partnerId: 'mock-partner-org',
      partnerKey: 'Partner Org',
      partnerName: 'Partner Org',
    }
    const mockPartnerSchool = {
      partnerId: 'mock-partner-school',
      partnerKey: 'Partner School',
      partnerName: 'Partner School',
      schoolId: 'school-0',
    }
    it('Throws an error if the partner org or school does not exist', async () => {
      const newStudentPartnerOrgKey = 'some-partner-org-key'
      const newSchoolPartnerOrgKey = 'some-school-partner-org-key'
      async function test() {
        return UserService.updateStudentPartnerOrgInstance(
          userId,
          newStudentPartnerOrgKey,
          'some-site',
          newSchoolPartnerOrgKey
        )
      }

      // Throws if the partner org does not exist
      mockedStudentRepo.getStudentPartnerOrgByKey.mockResolvedValue(undefined)
      await expect(() => test()).rejects.toThrow(
        `New partner org ${newStudentPartnerOrgKey} does not exist`
      )

      // Throws if the school org does not exist
      vi.resetAllMocks()
      mockedStudentRepo.getStudentPartnerOrgByKey.mockResolvedValueOnce(
        mockPartnerOrg
      )
      mockedStudentRepo.getStudentPartnerOrgByKey.mockResolvedValueOnce(
        undefined
      )
      await expect(() => test()).rejects.toThrow(
        `New school org ${newSchoolPartnerOrgKey} does not exist`
      )
    })

    it('Deactivates old partnerships', async () => {
      const existingStuPartnerOrg = { ...mockPartnerOrg }
      const existingPartnerSchool = { ...mockPartnerSchool }
      const newPartnerSchool = {
        name: 'existing partner school',
        id: 'existing-school',
        schoolId: 'school-1',
        siteName: 'Boston',
      }
      mockedStudentRepo.getStudentPartnerOrgByKey.mockResolvedValueOnce(
        undefined
      )
      mockedStudentRepo.getStudentPartnerOrgByKey.mockResolvedValueOnce({
        partnerId: newPartnerSchool.id,
        partnerKey: 'school key',
        partnerName: newPartnerSchool.name,
        schoolId: newPartnerSchool.schoolId,
      })

      // Same as existingStuPartnerOrg, existingStuPartnerSchool but using different property names
      mockedStudentRepo.getPartnerOrgsByStudent.mockResolvedValueOnce([
        {
          name: existingStuPartnerOrg.partnerName,
          id: existingStuPartnerOrg.partnerId,
          siteName: '',
          schoolId: null,
        },
        {
          name: existingPartnerSchool.partnerName,
          id: existingPartnerSchool.partnerId,
          schoolId: existingPartnerSchool.schoolId,
          siteName: '',
        },
      ])

      // Unset partner org partnership
      // Change school partnership (meaning, deactivate the old one and activate a new one)
      await UserService.updateStudentPartnerOrgInstance(
        userId,
        undefined,
        undefined,
        'school-2'
      )
      expect(
        mockedStudentRepo.deactivateStudentPartnershipInstance
      ).toHaveBeenNthCalledWith(
        1,
        userId,
        existingStuPartnerOrg.partnerId,
        expect.anything()
      )
      expect(
        mockedStudentRepo.deactivateStudentPartnershipInstance
      ).toHaveBeenNthCalledWith(
        2,
        userId,
        existingPartnerSchool.partnerId,
        expect.anything()
      )

      // New school partnership should have been activated
      expect(mockedUsersSchoolsRepo.deleteUsersSchool).not.toHaveBeenCalled()
      expect(mockedUsersSchoolsRepo.upsertUsersSchool).toHaveBeenCalledTimes(1)
      expect(mockedUsersSchoolsRepo.upsertUsersSchool).toHaveBeenCalledWith(
        userId,
        newPartnerSchool.schoolId,
        'student_at_school',
        expect.anything()
      )
    })

    it('Activates new partnerships', async () => {
      mockedStudentRepo.getStudentPartnerOrgByKey.mockResolvedValueOnce({
        ...mockPartnerOrg,
      })
      mockedStudentRepo.getStudentPartnerOrgByKey.mockResolvedValueOnce({
        ...mockPartnerSchool,
      })
      mockedStudentRepo.getPartnerOrgsByStudent.mockResolvedValue([])

      await UserService.updateStudentPartnerOrgInstance(
        userId,
        mockPartnerOrg.partnerKey,
        undefined,
        mockPartnerSchool.partnerKey
      )
      expect(
        mockedStudentRepo.deactivateStudentPartnershipInstance
      ).not.toHaveBeenCalled()
      expect(
        mockedStudentRepo.activateStudentPartnershipInstance
      ).toHaveBeenCalledTimes(2)
      expect(
        mockedStudentRepo.activateStudentPartnershipInstance
      ).toHaveBeenNthCalledWith(
        1,
        userId,
        mockPartnerOrg.partnerId,
        undefined,
        expect.anything()
      )
      expect(
        mockedStudentRepo.activateStudentPartnershipInstance
      ).toHaveBeenNthCalledWith(
        2,
        userId,
        mockPartnerSchool.partnerId,
        undefined,
        expect.anything()
      )
      expect(mockedUsersSchoolsRepo.deleteUsersSchool).not.toHaveBeenCalled()
    })

    it('When the partner org stays the same but the site changes, it deactivates the partnership for the old site and activates a partnership for the new site', async () => {
      const existingPartnerOrg = {
        ...mockPartnerOrg,
        siteName: 'site-1',
      }
      const newPartnerOrg = {
        partnerId: existingPartnerOrg.partnerId,
        partnerKey: existingPartnerOrg.partnerKey,
        partnerName: existingPartnerOrg.partnerName,
        siteId: 'site-2-id',
        siteName: 'site-2',
      }

      mockedStudentRepo.getStudentPartnerOrgByKey.mockResolvedValueOnce(
        newPartnerOrg
      )
      mockedStudentRepo.getStudentPartnerOrgByKey.mockResolvedValueOnce(
        undefined
      )
      mockedStudentRepo.getPartnerOrgsByStudent.mockResolvedValue([
        {
          id: existingPartnerOrg.partnerId,
          name: existingPartnerOrg.partnerName,
          siteName: existingPartnerOrg.siteName,
          schoolId: null,
        },
      ])

      await UserService.updateStudentPartnerOrgInstance(
        userId,
        newPartnerOrg.partnerKey,
        undefined,
        undefined
      )
      expect(
        mockedStudentRepo.deactivateStudentPartnershipInstance
      ).toHaveBeenCalledTimes(1)
      expect(
        mockedStudentRepo.deactivateStudentPartnershipInstance
      ).toHaveBeenNthCalledWith(
        1,
        userId,
        existingPartnerOrg.partnerId,
        expect.anything()
      )
      expect(
        mockedStudentRepo.activateStudentPartnershipInstance
      ).toHaveBeenCalledTimes(1)
      expect(
        mockedStudentRepo.activateStudentPartnershipInstance
      ).toHaveBeenNthCalledWith(
        1,
        userId,
        newPartnerOrg.partnerId,
        newPartnerOrg.siteId,
        expect.anything()
      )
    })
  })

  describe('uploadVolunteerPhoto', () => {
    const userId = getDbUlid()
    const image = {
      buffer: Buffer.from('fake-image-bytes'),
      mimetype: 'image/png',
    } as Express.Multer.File

    test('does not save an ID photo rejected by PhotoDNA format validation', async () => {
      mockedPhotoDnaService.checkAgainstPhotoDNA.mockResolvedValueOnce(
        'unsupported'
      )
      await expect(
        UserService.uploadVolunteerPhoto(userId, image)
      ).rejects.toThrow('Please upload a JPEG, PNG, GIF, BMP, or TIFF image.')
      expect(mockedAwsService.putObject).not.toHaveBeenCalled()
      expect(
        mockedVolunteerModel.updateVolunteerPhotoIdById
      ).not.toHaveBeenCalled()
    })

    test('rejects an oversized ID photo before calling PhotoDNA', async () => {
      const oversized = { ...image, buffer: Buffer.alloc(4000001), size: 1 }

      await expect(
        UserService.uploadVolunteerPhoto(userId, oversized, '127.0.0.1')
      ).rejects.toThrow('Photo must be 4 MB or smaller.')

      expect(mockedPhotoDnaService.checkAgainstPhotoDNA).not.toHaveBeenCalled()
      expect(mockedAwsService.putObject).not.toHaveBeenCalled()
      expect(
        mockedVolunteerModel.updateVolunteerPhotoIdById
      ).not.toHaveBeenCalled()
    })

    test.each([3999999, 4000000])(
      'accepts an ID photo of %i bytes',
      async (size) => {
        const allowed = { ...image, buffer: Buffer.alloc(size) }
        mockedAwsService.putObject.mockResolvedValueOnce({
          response: {} as any,
          location: 'https://example.com/photo.png',
        })

        await UserService.uploadVolunteerPhoto(userId, allowed, '127.0.0.1')

        expect(mockedPhotoDnaService.checkAgainstPhotoDNA).toHaveBeenCalledWith(
          allowed,
          userId
        )
        expect(mockedAwsService.putObject).toHaveBeenCalled()
        expect(
          mockedVolunteerModel.updateVolunteerPhotoIdById
        ).toHaveBeenCalled()
      }
    )

    test('stores the volunteer photo id under the same key the image was actually uploaded to', async () => {
      mockedAwsService.putObject.mockResolvedValueOnce({
        response: {} as any,
        location: 'https://example.com/photo.png',
      })

      await UserService.uploadVolunteerPhoto(userId, image, '127.0.0.1')

      const uploadedKey = mockedAwsService.putObject.mock.calls[0][1]
      expect(
        mockedVolunteerModel.updateVolunteerPhotoIdById
      ).toHaveBeenCalledWith(userId, uploadedKey, expect.anything())
    })

    test('checks the image with PhotoDNA before uploading anything', async () => {
      mockedPhotoDnaService.checkAgainstPhotoDNA.mockRejectedValueOnce(
        new Error('PhotoDNA match')
      )

      await expect(
        UserService.uploadVolunteerPhoto(userId, image, '127.0.0.1')
      ).rejects.toThrow('PhotoDNA match')

      expect(mockedPhotoDnaService.checkAgainstPhotoDNA).toHaveBeenCalledWith(
        image,
        userId
      )
      expect(mockedAwsService.putObject).not.toHaveBeenCalled()
      expect(
        mockedVolunteerModel.updateVolunteerPhotoIdById
      ).not.toHaveBeenCalled()
    })

    test('does not save the ID photo when PhotoDNA is unavailable', async () => {
      const error = new PhotoDnaServiceError({
        message: 'PhotoDNA request failed',
      })
      mockedPhotoDnaService.checkAgainstPhotoDNA.mockRejectedValueOnce(error)

      await expect(
        UserService.uploadVolunteerPhoto(userId, image, '127.0.0.1')
      ).rejects.toBe(error)

      expect(mockedAwsService.putObject).not.toHaveBeenCalled()
      expect(
        mockedVolunteerModel.updateVolunteerPhotoIdById
      ).not.toHaveBeenCalled()
    })
  })

  describe('adminUpdateUser', () => {
    const update = {
      userId: '123',
      email: 'user@email.org',
      isVerified: true,
      isDeactivated: false,
      banType: null,
      partnerOrg: 'Partner',
    }

    let mockRoleContext

    const baseUser = {
      id: '123',
      createdAt: new Date(),
      email: update.email,
      firstName: 'Test',
      isDeactivated: false,
      isDeleted: false,
      isTestUser: false,
      verified: true,
    }

    beforeEach(() => {
      mockUserRepo.getUserForAdminDetail.mockResolvedValue(baseUser)
      mockedStudentRepo.getPartnerOrgsByStudent.mockResolvedValue([
        {
          name: 'spo',
          id: '123',
        },
      ])
    })

    it('Updates the partner org for single role users', async () => {
      mockRoleContext = {
        roles: ['volunteer'] as UserRole[],
        activeRole: 'volunteer' as PrimaryUserRole,
        legacyRole: 'volunteer' as PrimaryUserRole,
        hasRole: (role: string) => role === 'volunteer',
        isActiveRole: vi.fn(),
        isAdmin: vi.fn(),
      }
      mockedUserRolesService.getRoleContext.mockReturnValue(mockRoleContext)
      await UserService.adminUpdateUser(update)
      expect(VolunteerModel.updateVolunteerForAdmin).toHaveBeenCalledTimes(1)
      expect(mockedVolunteerModel.updateVolunteerForAdmin).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          volunteerPartnerOrg: 'Partner',
        })
      )
    })

    it("Updates S2V's partner org based off the oldest role", async () => {
      mockedStudentRepo.getStudentPartnerOrgByKey.mockResolvedValueOnce({
        name: 'spo',
        id: '123',
      })
      const roleContext = {
        roles: ['student', 'volunteer'] as UserRole[],
        activeRole: 'volunteer' as PrimaryUserRole,
        legacyRole: 'student' as PrimaryUserRole,
        hasRole: (role) => ['student', 'volunteer'].includes(role),
        isActiveRole: vi.fn(),
        isAdmin: vi.fn(),
      }
      mockedUserRolesService.getRoleContext.mockReturnValue(roleContext)
      await UserService.adminUpdateUser(update)
      expect(VolunteerModel.updateVolunteerForAdmin).toHaveBeenCalledTimes(1)
      expect(mockedVolunteerModel.updateVolunteerForAdmin).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          studentPartnerOrg: 'Partner',
        })
      )
    })
  })
})

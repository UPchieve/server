import { describe, it, expect, beforeEach, vi } from 'vitest'
import * as UserRepo from '../../models/User/queries'
import * as VerificationService from '../../services/VerificationService'
import { VERIFICATION_METHOD, VERIFICATION_TYPE } from '../../constants'
import * as TwilioClient from '../../clients/twilio'
import * as MailService from '../../services/MailService'
import * as UserService from '../../services/UserService'
import * as NTHSGroupsRepo from '../../models/NTHSGroups'
import logger from '../../logger'
import {
  AlreadyInUseError,
  InputError,
  LookupError,
  TwilioError,
} from '../../models/Errors'
import { buildUserContactInfo } from '../mocks/generate'
import { RoleContext } from '../../services/UserRolesService'
import { initiateVerification } from '../../services/VerificationService'
import { faker } from '@faker-js/faker'
import { UserContactInfo } from '../../models/User'

vi.mock(import('../../models/User/queries'))
vi.mock(import('../../clients/twilio'))
vi.mock(import('../../services/MailService'))
vi.mock(import('../../services/StudentService'))
vi.mock(import('../../services/UserService'))
vi.mock(import('../../models/NTHSGroups'))
vi.mock(import('../../logger'))

const mockedTwilioClient = vi.mocked(TwilioClient)
const mockedUserRepo = vi.mocked(UserRepo)
const mockedUserService = vi.mocked(UserService)
const mockedMailService = vi.mocked(MailService)
const mockLogger = vi.mocked(logger)

describe('VerificationService', () => {
  const userId = '123'
  let user: UserContactInfo

  beforeEach(async () => {
    vi.resetAllMocks()
    user = buildUserContactInfo({ id: userId, firstName: 'Louise' })
    mockedUserRepo.getUserIdByEmail.mockResolvedValue({ id: userId, email: '' })
    mockedUserRepo.getUserIdByPhone.mockResolvedValue(userId)
  })

  describe('sendVerification', () => {
    it.each([
      {
        sendTo: '+18608885555',
        verificationMethod: VERIFICATION_METHOD.SMS,
      },
      {
        sendTo: 'louisebelcher@bobsburgers.com',
        verificationMethod: VERIFICATION_METHOD.EMAIL,
      },
    ])(
      'Should call Twilio to initiate verification when given valid data',
      async (data) => {
        await VerificationService.initiateVerification(user, data)
        expect(mockedTwilioClient.sendVerification).toHaveBeenCalledWith(
          data.sendTo,
          data.verificationMethod,
          user.firstName,
          user.id
        )
      }
    )

    it.each([
      '8608885555', // no country code
      '1860888555', // no +
      '123', // not enough digits
      'abc', // not numbers
      '123123123123123', // too long
    ])(
      'Should throw an InputError when given an invalid phone number',
      async (phoneNumber) => {
        const expectedErrorMsg = 'Must supply a valid phone number'
        const req = {
          verificationMethod: VERIFICATION_METHOD.SMS,
          sendTo: phoneNumber,
        }

        await expect(async () =>
          VerificationService.initiateVerification(user, req)
        ).rejects.toThrow(
          expect.objectContaining({
            constructor: InputError,
            message: expectedErrorMsg,
          })
        )
        expect(mockLogger.warn).toHaveBeenCalledWith(
          'Invalid phone number provided for verification.',
          {
            userId: user.id,
            verificationMethod: req.verificationMethod,
          }
        )
      }
    )

    it('Should throw an AlreadyInUseError if the user ID from in DB does not match the one in the request', async () => {
      user = buildUserContactInfo({ id: '456', firstName: 'Louise' })
      const req = {
        verificationMethod: VERIFICATION_METHOD.EMAIL,
        sendTo: 'louisebelcher@bobsburgers.com',
      }
      await expect(async () =>
        VerificationService.initiateVerification(user, req)
      ).rejects.toThrow(AlreadyInUseError)
      expect(mockLogger.warn).toHaveBeenCalledWith(
        'Cannot complete verification - phone or email is already in use',
        {
          userId: user.id,
          verificationMethod: req.verificationMethod,
        }
      )
    })

    it('Should throw a LookupError if the sendTo email does not match the email in DB', async () => {
      mockedUserRepo.getUserIdByEmail.mockResolvedValue(undefined)
      const req = {
        verificationMethod: VERIFICATION_METHOD.EMAIL,
        sendTo: 'tinabelcher@bobsburgers.com',
      }
      await expect(async () =>
        VerificationService.initiateVerification(user, req)
      ).rejects.toThrow(LookupError)
      expect(mockLogger.warn).toHaveBeenCalledWith(
        'Email addresses in verify did not match.',
        {
          userId: user.id,
          verificationMethod: req.verificationMethod,
        }
      )
    })

    it('Should throw a TwilioError if one is thrown by the TwilioService', async () => {
      const expectedErr = new TwilioError('Too many requests', 429)
      mockedTwilioClient.sendVerification.mockRejectedValue(expectedErr)
      const req = {
        verificationMethod: VERIFICATION_METHOD.SMS,
        sendTo: '+18187764450',
      }
      await expect(() =>
        VerificationService.initiateVerification(user, req)
      ).rejects.toThrow(expectedErr)
      expect(mockLogger.error).toHaveBeenCalledWith(
        'Failed to send Twilio verification code.',
        {
          userId: user.id,
          verificationMethod: req.verificationMethod,
          err: expectedErr,
        }
      )
    })

    it('Should throw an InputError if doing proxy email verification and the proxy email is the same as the regular email', async () => {
      const email = faker.internet.email()
      mockedUserRepo.getUserIdByEmail.mockResolvedValue({
        id: userId,
        email: email.toUpperCase(),
      })
      await expect(() =>
        initiateVerification(buildUserContactInfo({ id: userId }), {
          sendTo: email,
          verificationMethod: VERIFICATION_METHOD.EMAIL,
          verificationType: VERIFICATION_TYPE.EMAIL_FOR_PROXY_EMAIL,
        })
      ).rejects.toThrow(
        expect.objectContaining({
          constructor: InputError,
          message:
            'Your secondary email cannot be the same as your primary email',
        })
      )
    })

    describe('SMS Verification flag', () => {
      let req: any
      beforeEach(() => {
        req = {
          verificationMethod: VERIFICATION_METHOD.SMS,
          sendTo: '+18187764450',
        }
      })

      it('Should succeed an email verification request when the SMS verification flag is off', async () => {
        req.verificationMethod = VERIFICATION_METHOD.EMAIL
        req.sendTo = 'bobsburgers@burger.com'
        await expect(
          VerificationService.initiateVerification(user, req)
        ).resolves.not.toThrow()
      })
    })
  })

  describe('confirmVerification', () => {
    beforeEach(async () => {
      mockedTwilioClient.confirmVerification.mockResolvedValue(true)
    })

    it("Should update the user's phone number if it has changed, and user is doing SMS verification", async () => {
      const req = {
        sendTo: '+18603334444',
        verificationMethod: VERIFICATION_METHOD.SMS,
        verificationCode: '123456',
      }
      const oldNumber = '+14137779999'
      mockedUserRepo.updateUserVerifiedInfoById.mockResolvedValue({
        contact: oldNumber,
      })

      await VerificationService.confirmVerification(user, req)
      expect(mockedUserRepo.updateUserVerifiedInfoById).toHaveBeenCalledWith(
        user.id,
        req.sendTo,
        true
      )
    })

    describe('Sending emails at the end of verification', () => {
      beforeEach(async () => {
        mockedUserService.getUserContactInfo.mockResolvedValue({
          ...buildUserContactInfo(),
          roleContext: new RoleContext(['student'], 'student', 'student'),
        })
        mockedUserRepo.getUserRolesById.mockResolvedValue(['student'])
      })

      it('Should send emails if forSignup = true', async () => {
        const req = {
          sendTo: 'tinabelcher@bobsburgers.com',
          verificationMethod: VERIFICATION_METHOD.EMAIL,
          verificationCode: '123456',
          forSignup: true,
        }
        await VerificationService.confirmVerification(user, req)
        expect(
          mockedMailService.sendStudentOnboardingWelcomeEmail
        ).toHaveBeenCalled()
      })

      it('Should default to forSignup = true if undefined', async () => {
        const req = {
          sendTo: 'tinabelcher@bobsburgers.com',
          verificationMethod: VERIFICATION_METHOD.EMAIL,
          verificationCode: '123456',
          forSignup: undefined,
        }
        await VerificationService.confirmVerification(user, req)
        expect(
          mockedMailService.sendStudentOnboardingWelcomeEmail
        ).toHaveBeenCalled()
      })

      it('Should send emails by default is forSignup is not present in the request', async () => {
        const req = {
          sendTo: 'tinabelcher@bobsburgers.com',
          verificationMethod: VERIFICATION_METHOD.EMAIL,
          verificationCode: '123456',
        }
        await VerificationService.confirmVerification(user, req)
        expect(
          mockedMailService.sendStudentOnboardingWelcomeEmail
        ).toHaveBeenCalled()
      })

      it('Should NOT send emails when forSignup = false', async () => {
        const req = {
          sendTo: 'tinabelcher@bobsburgers.com',
          verificationMethod: VERIFICATION_METHOD.EMAIL,
          verificationCode: '123456',
          forSignup: false,
        }
        await VerificationService.confirmVerification(user, req)
        expect(
          mockedMailService.sendStudentOnboardingWelcomeEmail
        ).not.toHaveBeenCalled()
      })
    })

    describe('volunteer welcome email', () => {
      const req = {
        sendTo: 'member@example.com',
        verificationMethod: VERIFICATION_METHOD.EMAIL,
        verificationCode: '123456',
        forSignup: true,
      }
      const volunteer = buildUserContactInfo({
        id: userId,
        email: 'member@example.com',
        firstName: 'Alex',
        roleContext: new RoleContext(['volunteer'], 'volunteer', 'volunteer'),
      })

      beforeEach(() => {
        mockedUserService.getUserContactInfo.mockResolvedValue(volunteer)
      })

      it('sends the NTHS welcome instead of the open-volunteer welcome', async () => {
        vi.mocked(NTHSGroupsRepo.getNTHSWelcomeEmailContext).mockResolvedValue({
          chapterName: 'Maple Chapter',
          presidentFirstName: 'Jordan',
        })

        await VerificationService.confirmVerification(user, req)

        expect(
          mockedMailService.sendNTHSMemberWelcomeEmail
        ).toHaveBeenCalledWith(
          'member@example.com',
          'Alex',
          'Maple Chapter',
          'Jordan'
        )
        expect(
          mockedMailService.sendOpenVolunteerWelcomeEmail
        ).not.toHaveBeenCalled()
      })

      it('uses a fallback when the chapter has no active president', async () => {
        vi.mocked(NTHSGroupsRepo.getNTHSWelcomeEmailContext).mockResolvedValue({
          chapterName: 'Maple Chapter',
          presidentFirstName: null,
        })
        await VerificationService.confirmVerification(user, req)
        expect(
          mockedMailService.sendNTHSMemberWelcomeEmail
        ).toHaveBeenCalledWith(
          'member@example.com',
          'Alex',
          'Maple Chapter',
          'your chapter president'
        )
      })

      it('keeps the regular welcome for an open volunteer without a chapter', async () => {
        vi.mocked(NTHSGroupsRepo.getNTHSWelcomeEmailContext).mockResolvedValue(
          undefined
        )
        await VerificationService.confirmVerification(user, req)
        expect(
          mockedMailService.sendOpenVolunteerWelcomeEmail
        ).toHaveBeenCalledWith('member@example.com', 'Alex')
        expect(
          mockedMailService.sendNTHSMemberWelcomeEmail
        ).not.toHaveBeenCalled()
      })

      it('keeps the partner welcome for a partner volunteer', async () => {
        mockedUserService.getUserContactInfo.mockResolvedValue({
          ...volunteer,
          volunteerPartnerOrg: 'Partner',
        })
        await VerificationService.confirmVerification(user, req)
        expect(
          mockedMailService.sendPartnerVolunteerWelcomeEmail
        ).toHaveBeenCalledWith('member@example.com', 'Alex')
        expect(NTHSGroupsRepo.getNTHSWelcomeEmailContext).not.toHaveBeenCalled()
      })
    })

    describe('SMS Verification flag', () => {
      let req: any
      beforeEach(() => {
        req = {
          sendTo: '+18603334444',
          verificationMethod: VERIFICATION_METHOD.SMS,
          verificationCode: '123456',
        }
      })

      it('Should succeed an email verification request when the SMS verification flag is off', async () => {
        req.verificationMethod = VERIFICATION_METHOD.EMAIL
        req.sendTo = 'genesmusicshoppe@gene.org'
        await expect(
          VerificationService.confirmVerification(user, req)
        ).resolves.not.toThrow()
      })
    })
  })
})

import { describe, test, expect, beforeEach, vi } from 'vitest'

import { GRADES } from '../../constants'
import { buildUser, getIpAddress, getEmail } from '../mocks/generate'
import * as IneligibleStudentRepo from '../../models/IneligibleStudent/queries'
import * as SchoolRepo from '../../models/School/queries'
import * as ZipCodeRepo from '../../models/ZipCode/queries'
import { getDbUlid } from '../../models/pgUtils'
import * as UserRepo from '../../models/User/queries'
import * as EligibilityService from '../../services/EligibilityService'
import * as ReferralService from '../../services/ReferralService'
import { IneligibleStudent } from '../../models/IneligibleStudent'

vi.mock(import('../../services/IpAddressService'))
vi.mock(import('../../models/IneligibleStudent/queries'))
vi.mock(import('../../models/School/queries'))
vi.mock(import('../../models/User/queries'))
vi.mock(import('../../models/ZipCode/queries'))
vi.mock(import('../../services/ReferralService'))

const mockedUserRepo = vi.mocked(UserRepo)
const mockedIneligibleStudentRepo = vi.mocked(IneligibleStudentRepo)
const mockedSchoolRepo = vi.mocked(SchoolRepo)
const mockedZipCodeRepo = vi.mocked(ZipCodeRepo)
const mockedReferralService = vi.mocked(ReferralService)

function buildIneligibleStudent(): IneligibleStudent {
  return {
    id: getDbUlid(),
    email: getEmail(),
    createdAt: new Date(),
    updatedAt: new Date(),
    zipCode: 'some-zip',
    school: 'some-school-id',
  }
}

const ELIGIBILITY_CHECK_PATH = '/check'
describe(ELIGIBILITY_CHECK_PATH, () => {
  beforeEach(() => {
    vi.resetAllMocks()
    // always mock db inserts
    mockedIneligibleStudentRepo.insertIneligibleStudent.mockResolvedValueOnce()
  })

  const ip = getIpAddress()
  const student = buildUser()
  const referredBy = getDbUlid()
  const school = {
    id: getDbUlid(),
    isAdminApproved: true,
    name: 'UPchieve highschool',
    city: 'NYC',
    state: 'NY',
    isPartner: false,
  }
  const unapprovedSchool = {
    id: getDbUlid(),
    isAdminApproved: false,
    name: 'Bad highschool',
    city: 'NYC',
    state: 'NY',
    isPartner: false,
  }
  const approvedZipCode = {
    _id: getDbUlid(),
    zipCode: '11201',
    isEligible: true,
    medianIncome: 20000,
    isEligibleOld: true,
  }
  const unapprovedZipCode = {
    _id: getDbUlid(),
    zipCode: '00000',
    isEligible: false,
    medianIncome: 500000,
    isEligibleOld: false,
  }

  test('Should send true when a fresh high school student signs up', async () => {
    const payload = {
      schoolId: school.id,
      zipCode: '11201',
      email: student.email,
      gradeLevel: GRADES.TENTH,
      referredBy,
    }

    mockedUserRepo.getUserIdByEmail.mockResolvedValueOnce(undefined) // email doesnt belong to user
    mockedIneligibleStudentRepo.getIneligibleStudentByEmail.mockResolvedValue(
      undefined
    ) // email doesnt belong to ineligible student
    mockedSchoolRepo.getSchoolById.mockResolvedValueOnce(school)
    mockedZipCodeRepo.getZipCodeByZipCode.mockResolvedValueOnce(approvedZipCode)
    mockedReferralService.getReferrerIdByCode.mockResolvedValueOnce(referredBy)

    const response = await EligibilityService.checkEligibility(ip, payload)

    expect(response.isEligible).toBe(true)
  })

  test('Should send isExistingUserTrue when reused user email signs up', async () => {
    const payload = {
      schoolId: school.id,
      zipCode: '11201',
      email: student.email,
      gradeLevel: GRADES.TENTH,
      referredBy,
    }

    mockedUserRepo.getUserIdByEmail.mockResolvedValueOnce({
      id: student.id,
      email: '',
    }) // email belongs to user

    const response = await EligibilityService.checkEligibility(ip, payload)

    expect(response.isExistingUser).toBe(true)
  })

  test('Should send false when reused ineligible email signs up', async () => {
    const payload = {
      schoolId: school.id,
      zipCode: '11201',
      email: student.email,
      gradeLevel: GRADES.TENTH,
      referredBy,
    }

    mockedUserRepo.getUserIdByEmail.mockResolvedValueOnce(undefined) // email doesnt belong to user
    mockedIneligibleStudentRepo.getIneligibleStudentByEmail.mockResolvedValue(
      buildIneligibleStudent()
    ) // email belongs to ineligible student
    mockedSchoolRepo.getSchoolById.mockResolvedValueOnce(school)
    mockedZipCodeRepo.getZipCodeByZipCode.mockResolvedValueOnce(approvedZipCode)
    mockedReferralService.getReferrerIdByCode.mockResolvedValueOnce(referredBy)

    const response = await EligibilityService.checkEligibility(ip, payload)

    expect(response.isEligible).toBe(false)
  })

  test('Should send true when a fresh student with approved zip but unapproved HS signs up', async () => {
    const payload = {
      schoolId: unapprovedSchool.id,
      zipCode: '11201',
      email: student.email,
      gradeLevel: GRADES.TENTH,
      referredBy,
    }

    mockedUserRepo.getUserIdByEmail.mockResolvedValueOnce(undefined) // email doesnt belong to user
    mockedIneligibleStudentRepo.getIneligibleStudentByEmail.mockResolvedValue(
      undefined
    ) // email doesnt belong to ineligible student
    mockedSchoolRepo.getSchoolById.mockResolvedValueOnce(unapprovedSchool)
    mockedZipCodeRepo.getZipCodeByZipCode.mockResolvedValueOnce(approvedZipCode)
    mockedReferralService.getReferrerIdByCode.mockResolvedValueOnce(referredBy)

    const response = await EligibilityService.checkEligibility(ip, payload)

    expect(response.isEligible).toBe(true)
  })

  test('Should send true when a fresh student with unapproved zip but approved HS signs up', async () => {
    const payload = {
      schoolId: school.id,
      zipCode: '00000',
      email: student.email,
      gradeLevel: GRADES.TENTH,
      referredBy,
    }

    mockedUserRepo.getUserIdByEmail.mockResolvedValueOnce(undefined) // email doesnt belong to user
    mockedIneligibleStudentRepo.getIneligibleStudentByEmail.mockResolvedValue(
      undefined
    ) // email doesnt belong to ineligible student
    mockedSchoolRepo.getSchoolById.mockResolvedValueOnce(school)
    mockedZipCodeRepo.getZipCodeByZipCode.mockResolvedValueOnce(
      unapprovedZipCode
    )
    mockedReferralService.getReferrerIdByCode.mockResolvedValueOnce(referredBy)

    const response = await EligibilityService.checkEligibility(ip, payload)

    expect(response.isEligible).toBe(true)
  })

  test('Should send false when fresh email with unapproved zip and school signs up', async () => {
    const payload = {
      schoolId: unapprovedSchool.id,
      zipCode: '00000',
      email: student.email,
      gradeLevel: GRADES.TENTH,
      referredBy,
    }

    mockedUserRepo.getUserIdByEmail.mockResolvedValueOnce(undefined) // email doesnt belong to user
    mockedIneligibleStudentRepo.getIneligibleStudentByEmail.mockResolvedValue(
      undefined
    ) // email doesnt belong to ineligible student
    mockedSchoolRepo.getSchoolById.mockResolvedValueOnce(unapprovedSchool)
    mockedZipCodeRepo.getZipCodeByZipCode.mockResolvedValueOnce(
      unapprovedZipCode
    )
    mockedReferralService.getReferrerIdByCode.mockResolvedValueOnce(referredBy)

    const response = await EligibilityService.checkEligibility(ip, payload)

    expect(response.isEligible).toBe(false)
  })

  test('Should send false when fresh college student signs up', async () => {
    const payload = {
      schoolId: school.id,
      zipCode: '11201',
      email: student.email,
      gradeLevel: GRADES.COLLEGE,
      referredBy,
    }

    mockedUserRepo.getUserIdByEmail.mockResolvedValueOnce(undefined) // email doesnt belong to user
    mockedIneligibleStudentRepo.getIneligibleStudentByEmail.mockResolvedValue(
      undefined
    ) // email doesnt belong to ineligible student
    mockedSchoolRepo.getSchoolById.mockResolvedValueOnce(school)
    mockedZipCodeRepo.getZipCodeByZipCode.mockResolvedValueOnce(approvedZipCode)
    mockedReferralService.getReferrerIdByCode.mockResolvedValueOnce(referredBy)

    const response = await EligibilityService.checkEligibility(ip, payload)

    expect(response.isEligible).toBe(false)
    expect(response.isCollegeStudent).toBe(true)
  })

  test('Should send false when a fresh student selects Other as their grade level', async () => {
    const payload = {
      schoolId: school.id,
      zipCode: '11201',
      email: student.email,
      gradeLevel: GRADES.OTHER,
      referredBy,
    }

    mockedUserRepo.getUserIdByEmail.mockResolvedValueOnce(undefined) // email doesnt belong to user
    mockedIneligibleStudentRepo.getIneligibleStudentByEmail.mockResolvedValue(
      undefined
    ) // email doesnt belong to ineligible student
    mockedSchoolRepo.getSchoolById.mockResolvedValueOnce(school)
    mockedZipCodeRepo.getZipCodeByZipCode.mockResolvedValueOnce(approvedZipCode)
    mockedReferralService.getReferrerIdByCode.mockResolvedValueOnce(referredBy)

    const response = await EligibilityService.checkEligibility(ip, payload)

    expect(response.isEligible).toBe(false)
    expect(response.isCollegeStudent).toBe(false)
  })

  test('Should send false when a fresh student has Other as their legacy current grade', async () => {
    const payload = {
      schoolUpchieveId: school.id,
      zipCode: '11201',
      email: student.email,
      currentGrade: GRADES.OTHER,
      referredBy,
    }

    mockedUserRepo.getUserIdByEmail.mockResolvedValueOnce(undefined) // email doesnt belong to user
    mockedIneligibleStudentRepo.getIneligibleStudentByEmail.mockResolvedValue(
      undefined
    ) // email doesnt belong to ineligible student
    mockedSchoolRepo.getSchoolById.mockResolvedValueOnce(school)
    mockedZipCodeRepo.getZipCodeByZipCode.mockResolvedValueOnce(approvedZipCode)
    mockedReferralService.getReferrerIdByCode.mockResolvedValueOnce(referredBy)

    const response = await EligibilityService.checkEligibility(ip, payload)

    expect(response.isEligible).toBe(false)
    expect(response.isCollegeStudent).toBe(false)
  })

  test('Should send false if is already ineligible with a school', async () => {
    const payload = {
      schoolId: school.id,
      zipCode: '00000',
      email: student.email,
      gradeLevel: GRADES.TENTH,
      referredBy,
    }

    mockedUserRepo.getUserIdByEmail.mockResolvedValueOnce(undefined) // email doesnt belong to user
    mockedIneligibleStudentRepo.getIneligibleStudentByEmail.mockResolvedValue(
      buildIneligibleStudent()
    )

    const response = await EligibilityService.checkEligibility(ip, payload)

    expect(response.isEligible).toBe(false)
    expect(response.isCollegeStudent).toBe(false)
  })
})

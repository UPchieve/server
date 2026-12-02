import type { ISODateString, Uuid } from './shared.js'

export type SchoolPublic = {
  id: Uuid
  upchieveId: Uuid
  name: string
  districtName: string | undefined
  city: string | undefined
  state: string
}

export type CheckEligibilityPublic = {
  message?: string
  isEligible: boolean
  isCollegeStudent?: boolean
  isExistingUser?: boolean
}

export type IneligibleStudentsWithSchoolInfoPublic = {
  email: string
  zipCode?: string
  medianIncome?: number
  schoolId?: Uuid
  schoolName?: string
  schoolState?: string
  schoolCity?: string
  schoolZipCode?: string
  isApproved?: boolean
  ipAddress?: string
  createdAt: ISODateString
}

export type ZipCodePublic = {
  zipCode: string
  medianIncome: number
  cbsaIncome?: number
  stateIncome?: number
  isEligible: boolean
}

export type StudentSignupSourcesPublic = {
  id: number
  name: string
}

export type IsEligibleResponse = {
  isEligible: boolean
}

export type SchoolSearchResponse = {
  results: SchoolPublic[]
}

export type IneligibleStudentsResponse = {
  ineligibleStudents: IneligibleStudentsWithSchoolInfoPublic[]
  isLastPage: boolean
}

export type ZipCodeResponse = {
  zipCode: ZipCodePublic
}

export type CheckZipCodeResponse = {
  isValidZipCode: boolean
}

export type StudentSignupSourceResponse = {
  signupSources?: StudentSignupSourcesPublic[]
}

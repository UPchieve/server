import axios, { AxiosRequestConfig, AxiosResponse } from 'axios'
import config from '../config'
import { ISOString, SUBJECT_TYPES } from '../constants'

const OAUTH_BASE_URI = 'https://clever.com/oauth/tokens'
const API_BASE_URI = 'https://api.clever.com/v3.0'
const API_BASE_URI_WITHOUT_VERSION = 'https://api.clever.com'

type TCleverSingleResponse<T> = {
  data: T
  links: TCleverLinks
}

type TCleverManyResponse<T> = {
  data: Array<{
    data: T
  }>
  links: TCleverLinks
}

type TCleverLinkType = 'self' | 'canonical' | 'next'
type TCleverLinks = Array<{
  rel: TCleverLinkType
  uri: string
}>

type TCleverMeResponse = {
  data: {
    id: string
    district: string // Clever District ID
    type: 'user' | 'district'
    authorized_by: 'district'
  }
  type: 'user' | 'district'
  links: TCleverLinks
}

type TCleverUserInfoResponse = {
  data: {
    id: string
    created: Date
    district: string
    email?: string
    last_modified: Date
    name: {
      first: string
      last: string
      middle: string
    }
    roles: {
      student?: {
        grade?: string
        school: string // Clever ID of the student's primary school.
        schools: string[] // List of ids of schools this student is associated with.
      }
      teacher?: {
        credentials: {
          district_username: string
        }
        school: string // Clever ID of the teacher's primary school.
        schools: string[] // List of ids of schools this teacher is associated with.
        sis_id: string
        state_id: string
        teacher_number: string
        title: string
      }
    }
  }
  links: TCleverLinks
}

type TCleverDistrict = {
  data: Array<{
    id: string
    created: ISOString
    owner: { type: string; id: string }
    access_token: string
    scopes: string[]
  }>
  links: TCleverLinks
}

export type TCleverDistrictData = {
  id: string
  name: string
  sis_type?: string
}

type TCleverSchools = {
  data: Array<{
    data: TCleverSchoolData
    uri: string
  }>
  links: TCleverLinks
}

type TCleverSchool = {
  data: TCleverSchoolData
  links: TCleverLinks
}

type TCleverSchoolData = {
  id: string // Clever School ID
  created: ISOString
  district: string // Clever District ID
  high_grade: string
  last_modified: ISOString
  location: {
    address: string
    city: string
    state: string
    zip: string
  }
  low_grade: string
  name: string
  nces_id?: string
  phone: string
  principal: {
    email: string
    name: string
  }
  school_number: string
  sis_id: string
  state_id: string
}

export type TCleverStudents = {
  data: Array<{
    data: TCleverStudentData
    uri: string
  }>
  links: TCleverLinks
}

export type TCleverStudentData = {
  created: ISOString
  district: string
  email: string
  last_modified: ISOString
  name: { first: string; last: string; middle: string }
  id: string
  roles: {
    student: {
      credentials: { district_username: string }
      dob: string // Like M/DD/YYYY
      enrollments: []
      gender: string
      grade: string // Like 6, 7, 8, etc.
      graduation_year: string
      hispanic_ethnicity: string
      location: {
        address: string
        city: string
        state: string
        zip: string
      }
      race: string
      school: string
      schools: string[]
      sis_id: string
      state_id: string
      student_number: string
      email: string
    }
  }
}

export type TCleverSections = {
  data: Array<{
    data: TCleverSectionData
    uri: string
  }>
  links: TCleverLinks
}

export type TCleverSectionData = {
  course: string // Course ID.
  created: ISOString
  district: string // District ID.
  grade: string // Like 6, 7, 8 etc.
  last_modified: ISOString
  name: string
  period: string
  school: string // School ID.
  section_number: string
  sis_id: string
  students: Array<any>
  subject: string // One-of: "english/language arts","math","science","social studies","language","homeroom/advisory", "interventions/online learning","technology and engineering","PE and health","arts and music","other",""
  teacher: string // Teacher ID.
  teachers: Array<any>
  term_id: string
  id: string // This section (i.e. class) ID.
}

// Only store what we need in Redis
export type TCleverRosterStudent = Pick<TCleverStudentData, 'id' | 'email'> & {
  name: Pick<TCleverStudentData['name'], 'first' | 'last'>
  roles: { student: Pick<TCleverStudentData['roles']['student'], 'grade'> }
}
export type TCleverRosterClass = Pick<
  TCleverSectionData,
  'id' | 'name' | 'subject' | 'students'
>

export type UPchieveSchoolId = string

export async function getDistrictAccessToken(
  districtId: string
): Promise<string> {
  const options = {
    headers: createBasicAuthHeader(),
  }
  const response = await axios.get<TCleverDistrict>(
    OAUTH_BASE_URI + '?district=' + districtId,
    options
  )

  return response.data.data[0].access_token
}

type ConnectedDistrict = { districtId: string; accessToken: string }

export async function getConnectedDistricts(): Promise<ConnectedDistrict[]> {
  const districts: ConnectedDistrict[] = []
  let url: string | undefined = OAUTH_BASE_URI + '?owner_type=district'
  while (url) {
    const response: AxiosResponse<TCleverDistrict> = await axios.get(url, {
      headers: createBasicAuthHeader(),
    })
    for (const token of response.data.data) {
      districts.push({
        districtId: token.owner.id,
        accessToken: token.access_token,
      })
    }
    const next = response.data.links?.find((link) => link.rel === 'next')
    url = next ? new URL(next.uri, OAUTH_BASE_URI).toString() : undefined
  }
  return districts
}

/*
 * @accessToken for user from SSO callback.
 *
 * Note: if we ever want more details about the district, we can
 * also use this method, though the return type is different.
 *
 */
export async function getUserProfile(
  accessToken: string
): Promise<TCleverUserInfoResponse['data']> {
  const options = {
    headers: createBearerAuthHeader(accessToken),
  }
  const meResponse = await axios.get<TCleverMeResponse>(
    API_BASE_URI + '/me',
    options
  )

  const canonicalLink = meResponse.data.links.find((link) => {
    if (link.rel === 'canonical') return true
  })
  if (!canonicalLink) {
    throw new Error(`No canonical link in ${API_BASE_URI}/me response.`)
  }

  const userInfoUrl = API_BASE_URI_WITHOUT_VERSION + canonicalLink.uri
  const userInfoResponse = await axios.get<TCleverUserInfoResponse>(
    userInfoUrl,
    options
  )
  return userInfoResponse.data.data
}

/*
 * @accessToken for district.
 */
export async function getDistrict(
  districtId: string,
  accessToken: string
): Promise<TCleverDistrictData> {
  const url = API_BASE_URI + '/districts/' + districtId
  return cleverGetSingle<TCleverDistrictData>(url, accessToken)
}

/**
 * Whether Clever syncs this district from ClassLink (Clever AnySchool). Its
 * students sign in with ClassLink, not Clever.
 */
export function isClassLinkDistrict(district: TCleverDistrictData) {
  return !!district.sis_type?.toLowerCase().startsWith('classlink')
}

/*
 * @accessToken for district.
 */
export async function getSchoolsInDistrict(
  accessToken: string
): Promise<TCleverSchoolData[]> {
  const schools: TCleverSchoolData[] = []
  for await (const page of cleverPages<TCleverSchoolData>(
    API_BASE_URI + '/schools?limit=500',
    accessToken
  )) {
    schools.push(...page)
  }
  return schools
}

/*
 * @accessToken for user from SSO callback or for district.
 */
export async function getSchool(
  cleverSchoolId: string,
  accessToken: string
): Promise<TCleverSchoolData> {
  const url = API_BASE_URI + '/schools/' + cleverSchoolId
  return cleverGetSingle<TCleverSchoolData>(url, accessToken)
}

/*
 * @cleverSchoolId
 * @accessToken for district.
 * @startingAfterId
 */
export async function getStudentsInSchool(
  cleverSchoolId: string,
  accessToken: string,
  startingAfterId?: string
): Promise<TCleverStudentData[]> {
  const url =
    API_BASE_URI +
    '/schools/' +
    cleverSchoolId +
    '/users?primary=true&role=student&limit=500' +
    (startingAfterId ? `&starting_after=${startingAfterId}` : '')
  return cleverGetMany<TCleverStudentData>(url, accessToken)
}

/*
 * Each page of a school's students, until Clever has no more.
 * @accessToken for district.
 */
export function getStudentPagesInSchool(
  cleverSchoolId: string,
  accessToken: string
): AsyncGenerator<TCleverStudentData[]> {
  return cleverPages<TCleverStudentData>(
    API_BASE_URI +
      '/schools/' +
      cleverSchoolId +
      '/users?primary=true&role=student&limit=500',
    accessToken
  )
}

export async function getTeacherClasses(
  cleverTeacherId: string,
  accessToken: string
): Promise<TCleverSectionData[]> {
  const url = API_BASE_URI + '/users/' + cleverTeacherId + '/sections'
  return cleverGetMany<TCleverSectionData>(url, accessToken)
}

export async function getTeacherStudents(
  cleverTeacherId: string,
  accessToken: string
): Promise<TCleverStudentData[]> {
  const url = API_BASE_URI + '/users/' + cleverTeacherId + '/mystudents'
  return cleverGetMany<TCleverStudentData>(url, accessToken)
}

export function isStudent(userType: string) {
  return userType === 'student'
}

export function isTeacher(userType: string) {
  return userType === 'teacher'
}

export function parseCleverGrade(grade?: string): number | undefined {
  if (!grade) return
  if (!isNaN(parseInt(grade))) {
    return parseInt(grade)
  }
}

export function getTopicFromCleverSubject(cleverSubject: string) {
  switch (cleverSubject) {
    case 'english/language arts':
      return SUBJECT_TYPES.READING_WRITING
    case 'math':
      return SUBJECT_TYPES.MATH
    case 'science':
    case 'technology and engineering':
      return SUBJECT_TYPES.SCIENCE
    case 'social studies':
      return SUBJECT_TYPES.SOCIAL_STUDIES
    case 'language':
    case 'homeroom/advisory':
    case 'interventions/online learning':
    case 'PE and health':
    case 'arts and music':
    case 'other':
    default:
      return
  }
}

function createBasicAuthHeader() {
  return {
    Authorization:
      'Basic ' +
      Buffer.from(
        config.cleverClientId + ':' + config.cleverClientSecret
      ).toString('base64'),
  }
}

function createBearerAuthHeader(accessToken: string) {
  return {
    Authorization: `Bearer ${accessToken}`,
  }
}

async function cleverGetSingle<T>(
  url: string,
  accessToken: string
): Promise<T> {
  const response = await axios.get<TCleverSingleResponse<T>>(url, {
    headers: createBearerAuthHeader(accessToken),
  })
  return response.data.data
}

async function cleverGetMany<T>(
  url: string,
  accessToken: string
): Promise<T[]> {
  const response = await axios.get<TCleverManyResponse<T>>(url, {
    headers: createBearerAuthHeader(accessToken),
  })
  return response.data.data.map((d) => d.data)
}

/**
 * Pages through a Clever list endpoint with `starting_after`, yielding each
 * page until one comes back empty. `url` must already have a query string.
 */
async function* cleverPages<T extends { id: string }>(
  url: string,
  accessToken: string
): AsyncGenerator<T[]> {
  let startingAfter: string | undefined
  while (true) {
    const page = await cleverGetMany<T>(
      url + (startingAfter ? `&starting_after=${startingAfter}` : ''),
      accessToken
    )
    if (!page.length) return
    yield page
    startingAfter = page[page.length - 1].id
  }
}

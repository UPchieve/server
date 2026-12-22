import { describe, test, expect, beforeEach, vi } from 'vitest'
import axios from 'axios'
import { SUBJECT_TYPES } from '../../constants'
import * as CleverAPIService from '../../services/CleverAPIService'

vi.mock(import('axios'))

beforeEach(() => {
  vi.resetAllMocks()
})

describe('getTopicFromCleverSubject', () => {
  test('returns READING_WRITING for english/language arts', () => {
    const result = CleverAPIService.getTopicFromCleverSubject(
      'english/language arts'
    )
    expect(result).toBe(SUBJECT_TYPES.READING_WRITING)
  })

  test('returns MATH for math', () => {
    const result = CleverAPIService.getTopicFromCleverSubject('math')
    expect(result).toBe(SUBJECT_TYPES.MATH)
  })

  test('returns SCIENCE for science', () => {
    const result = CleverAPIService.getTopicFromCleverSubject('science')
    expect(result).toBe(SUBJECT_TYPES.SCIENCE)
  })

  test('returns SOCIAL_STUDIES for social studies', () => {
    const result = CleverAPIService.getTopicFromCleverSubject('social studies')
    expect(result).toBe(SUBJECT_TYPES.SOCIAL_STUDIES)
  })

  test('returns undefined for anything else', () => {
    let result = CleverAPIService.getTopicFromCleverSubject('other')
    expect(result).toBe(undefined)
    result = CleverAPIService.getTopicFromCleverSubject('PE and health')
    expect(result).toBe(undefined)
    result = CleverAPIService.getTopicFromCleverSubject('arts and music')
    expect(result).toBe(undefined)
    result = CleverAPIService.getTopicFromCleverSubject('dancing in the rain')
    expect(result).toBe(undefined)
  })
})

describe('getSchoolsInDistrict', () => {
  test('pages through every school in the district', async () => {
    vi.mocked(axios.get)
      .mockResolvedValueOnce({
        data: { data: [{ data: { id: 's1' } }, { data: { id: 's2' } }] },
      })
      .mockResolvedValueOnce({ data: { data: [{ data: { id: 's3' } }] } })
      .mockResolvedValueOnce({ data: { data: [] } })

    const schools = await CleverAPIService.getSchoolsInDistrict('token')

    expect(schools.map((s) => s.id)).toEqual(['s1', 's2', 's3'])
    expect(vi.mocked(axios.get).mock.calls[1][0]).toContain('starting_after=s2')
  })
})

describe('getConnectedDistricts', () => {
  test('follows the next link to every page of district tokens', async () => {
    vi.mocked(axios.get)
      .mockResolvedValueOnce({
        data: {
          data: [{ owner: { id: 'd1' }, access_token: 't1' }],
          links: [{ rel: 'next', uri: '/oauth/tokens?starting_after=x' }],
        },
      })
      .mockResolvedValueOnce({
        data: {
          data: [{ owner: { id: 'd2' }, access_token: 't2' }],
          links: [],
        },
      })

    const districts = await CleverAPIService.getConnectedDistricts()

    expect(districts).toEqual([
      { districtId: 'd1', accessToken: 't1' },
      { districtId: 'd2', accessToken: 't2' },
    ])
    expect(vi.mocked(axios.get).mock.calls[1][0]).toBe(
      'https://clever.com/oauth/tokens?starting_after=x'
    )
  })
})

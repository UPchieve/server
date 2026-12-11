import { describe, it, expect, beforeEach, vi } from 'vitest'
import * as RealtimeStatsService from '../../services/RealtimeStatsService'
import * as SessionRepo from '../../models/Session'
import * as Cache from '../../cache'
import { getDbUlid } from '../../../database/seeds/utils'

vi.mock(import('../../models/Session'))
vi.mock(import('../../cache'))

const mockedCache = vi.mocked(Cache)
const mockedSessionRepo = vi.mocked(SessionRepo)
const STUDENTS_SERVED_THIS_YEAR = 5
const NUM_ONGOING_SESSIONS = 2
const ACTIVE_SESSIONS = new Array(NUM_ONGOING_SESSIONS).fill({
  id: getDbUlid(),
  subjectDisplayName: 'Prealgebra',
  durationMinutes: 30,
})

describe('getVolunteerFacingStats', () => {
  const expected = {
    studentsServedThisYear: STUDENTS_SERVED_THIS_YEAR,
    ongoingSessions: NUM_ONGOING_SESSIONS,
    activeSessions: ACTIVE_SESSIONS,
  }

  beforeEach(() => {
    vi.resetAllMocks()
  })

  it('Returns cached stats', async () => {
    mockedCache.getIfExists.mockResolvedValue(JSON.stringify(expected))
    const actual = await RealtimeStatsService.getVolunteerFacingStats()
    expect(actual).toEqual(expected)
    expect(mockedSessionRepo.getOngoingMatchedSessions).not.toHaveBeenCalled()
    expect(mockedSessionRepo.countStudentsServed).not.toHaveBeenCalled()
    expect(mockedCache.getIfExists).toHaveBeenCalledTimes(1)
    expect(mockedCache.saveWithExpiration).not.toHaveBeenCalled()
  })

  it('Returns stats from DB and saves them to cache if cache miss', async () => {
    mockedCache.getIfExists.mockResolvedValue(undefined) // cache miss
    mockedSessionRepo.countStudentsServed.mockResolvedValue(
      STUDENTS_SERVED_THIS_YEAR
    )
    mockedSessionRepo.getOngoingMatchedSessions.mockResolvedValue(
      ACTIVE_SESSIONS
    )

    const actual = await RealtimeStatsService.getVolunteerFacingStats()
    expect(actual).toEqual(expected)
    expect(mockedSessionRepo.getOngoingMatchedSessions).toHaveBeenCalledTimes(1)
    expect(mockedSessionRepo.countStudentsServed).toHaveBeenCalledTimes(1)
    expect(mockedCache.saveWithExpiration).toHaveBeenCalledTimes(1)
    expect(mockedCache.getIfExists).toHaveBeenCalledTimes(1)
  })
})

import * as SessionRepo from '../models/Session'
import * as Cache from '../cache'
import { OngoingSession } from '../models/Session'

export type VolunteerStats = {
  ongoingSessions: number // @TODO: Remove me after activeSessions goes out
  studentsServedThisYear: number
  activeSessions: OngoingSession[]
}
export async function getVolunteerFacingStats(): Promise<VolunteerStats> {
  const cached = await getCachedVolunteerStats()
  if (cached) {
    return cached
  }

  const fromDb = await getVolunteerStatsFromDb()
  await saveToCache(fromDb)
  return fromDb
}

const CACHE_KEY = 'VOLUNTEER_STATS'
async function getCachedVolunteerStats(): Promise<VolunteerStats | undefined> {
  const cached = await Cache.getIfExists(CACHE_KEY)
  if (cached) {
    return JSON.parse(cached) as VolunteerStats
  }
}

async function saveToCache(stats: VolunteerStats) {
  const ttlSeconds = 30
  await Cache.saveWithExpiration(CACHE_KEY, JSON.stringify(stats), ttlSeconds)
}

async function getVolunteerStatsFromDb(): Promise<VolunteerStats> {
  const [studentsServedThisYear, activeSessions] = await Promise.all([
    SessionRepo.countStudentsServed(new Date().getUTCFullYear()),
    SessionRepo.getOngoingMatchedSessions(),
  ])
  return {
    studentsServedThisYear,
    ongoingSessions: activeSessions.length, // @TODO remove me in favor of activeSessions
    activeSessions,
  }
}

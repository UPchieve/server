import { Ulid } from '../../types/shared'
import {
  EXPIRED_KEY_CHANNEL,
  redisClient,
  redisSubClient,
} from '../RedisService'
import { hoursInSeconds, secondsInMs } from '../../utils/time-utils'
import type { CheckIn, CheckInReason } from './types'

const QUEUE_KEY = 'volunteerPool'
export type QueueUser = { userId: Ulid; inQueueSince: Date }

/*
 * Rejoining the queue: If a coach is in the queue, then joins a session, they're taken
 * out of the queue. But when that session ends, we should put them back in.
 */
function rejoinQueueKey(volunteerId: Ulid): string {
  return `REJOIN_VOLUNTEER_POOL:${volunteerId}`
}

/**
 * Saves a key to the cache that indicates a coach should rejoin the queue
 * the moment they become available / no longer in a session.
 *
 * Stores the current time (when the scheduling happens) under the key.
 */
export async function scheduleQueueRejoin(volunteerId: Ulid) {
  await redisClient.set(
    rejoinQueueKey(volunteerId),
    new Date().getTime(),
    'EX',
    hoursInSeconds(2)
  )
}

function toRejoinDate(result: string | null): Date | undefined {
  if (result) {
    return new Date(Number(result))
  }
}

/**
 * Returns the Date representing the time at which we said, "Add this coach back to the queue
 * when they become available," and deletes the key, in one atomic GETDEL. When several callers race (e.g. two endSession calls for the same
 * session), exactly one of them gets the Date and the rest get undefined.
 */
export async function takeQueueRejoin(
  volunteerId: Ulid
): Promise<Date | undefined> {
  return toRejoinDate(await redisClient.getdel(rejoinQueueKey(volunteerId)))
}

/*
 * Presence is sensitive to momentary disconnections. Generally speaking, we kick
 * a coach out of the session queue if they are no longer present/go inactive, but
 * to allow for page refreshes or just momentary disconnections, we want to
 * observe a grace period before we kick them out of the queue.
 */
const INACTIVITY_GRACE_PERIOD_KEY_PREFIX = `${QUEUE_KEY}:leave-queue-grace:`
const INACTIVITY_GRACE_PERIOD_SECONDS = 20
function getGracePeriodKey(coachId: Ulid): string {
  return `${INACTIVITY_GRACE_PERIOD_KEY_PREFIX}${coachId}`
}

export async function startLeaveQueueGracePeriod(coachId: Ulid) {
  await redisClient.set(
    getGracePeriodKey(coachId),
    1,
    'EX',
    INACTIVITY_GRACE_PERIOD_SECONDS
  )
}

/**
 * Registers a handler for when the grace period expires for having left the queue.
 * This grace period is meant to handle momentary disconnects.
 */
export function onLeaveQueueGracePeriodExpired(
  handler: (coachId: Ulid) => Promise<void>
) {
  onExpiredKeyWithPrefix(INACTIVITY_GRACE_PERIOD_KEY_PREFIX, handler)
}

function onExpiredKeyWithPrefix(
  prefix: string,
  handler: (coachId: Ulid) => Promise<void>
) {
  redisSubClient.on('message', async (channel: string, key: string) => {
    if (channel !== EXPIRED_KEY_CHANNEL || !key.startsWith(prefix)) return
    await handler(key.slice(prefix.length))
  })
}

/*
 * Asks a queued coach to check in once every one of
 * their clients is PASSIVE_ON_SITE for IDLE_CHECK_IN_AFTER_SECONDS.
 *
 * The timer starts when the coach goes passive and restarts each time they go
 * passive again.
 */
const IDLE_TIMER_KEY_PREFIX = `${QUEUE_KEY}:idle:`
export const IDLE_CHECK_IN_AFTER_SECONDS = 15 * 60
function getIdleTimerKey(coachId: Ulid): string {
  return `${IDLE_TIMER_KEY_PREFIX}${coachId}`
}

export async function startIdleTimer(coachId: Ulid) {
  await redisClient.set(
    getIdleTimerKey(coachId),
    1,
    'EX',
    IDLE_CHECK_IN_AFTER_SECONDS
  )
}

export function onIdleTimerExpired(handler: (coachId: Ulid) => Promise<void>) {
  onExpiredKeyWithPrefix(IDLE_TIMER_KEY_PREFIX, handler)
}

const CHECK_IN_HOLD_KEY_PREFIX = `${QUEUE_KEY}:hold:`
const CHECK_IN_WINDOW_SECONDS = 30
/*
 * The coach is shown CHECK_IN_WINDOW_SECONDS to check in, but the hold lasts
 * this much longer, so a check-in sent at the end of the countdown still
 * counts when it arrives late.
 */
const CHECK_IN_GRACE_SECONDS = 5
function getCheckInHoldKey(coachId: Ulid): string {
  return `${CHECK_IN_HOLD_KEY_PREFIX}${coachId}`
}

export async function holdForCheckIn(
  coachId: Ulid,
  reason: CheckInReason
): Promise<Date | undefined> {
  const expiresAt = new Date(Date.now() + secondsInMs(CHECK_IN_WINDOW_SECONDS))
  const held = await redisClient.set(
    getCheckInHoldKey(coachId),
    reason,
    'EX',
    CHECK_IN_WINDOW_SECONDS + CHECK_IN_GRACE_SECONDS,
    'NX'
  )
  if (!held) return
  return expiresAt
}

export async function releaseCheckInHold(coachId: Ulid): Promise<boolean> {
  return (await redisClient.del(getCheckInHoldKey(coachId))) === 1
}

export async function getCheckInHold(coachId: Ulid): Promise<CheckIn | null> {
  const key = getCheckInHoldKey(coachId)
  const [reason, ttlMs] = await Promise.all([
    redisClient.get(key),
    redisClient.pttl(key),
  ])
  if (reason === null || ttlMs < 0) return null
  return {
    reason: reason as CheckInReason,
    // the deadline the coach was shown, without the grace period
    expiresAt: new Date(
      Date.now() + ttlMs - secondsInMs(CHECK_IN_GRACE_SECONDS)
    ),
  }
}

export async function withoutCoachesOnCheckInHold(
  users: QueueUser[]
): Promise<QueueUser[]> {
  if (!users.length) return users
  const holds = await redisClient.mget(
    users.map(({ userId }) => getCheckInHoldKey(userId))
  )
  return users.filter((_, i) => holds[i] === null)
}

export function onCheckInHoldExpired(
  handler: (coachId: Ulid) => Promise<void>
) {
  onExpiredKeyWithPrefix(CHECK_IN_HOLD_KEY_PREFIX, handler)
}

/**
 * Adds coach to the queued coaches set
 * @returns joinedAt Date or undefined if not joined
 */
export async function addToQueue(coachId: Ulid): Promise<Date | undefined> {
  const joinedAt = new Date()
  // NX: only add new members, so rejoining keeps the original join time
  const added = await redisClient.zadd(
    QUEUE_KEY,
    'NX',
    joinedAt.getTime(),
    coachId
  )
  if (added === 1) {
    return joinedAt
  }
}

/**
 * Removes coach from the queued coaches set
 * @returns true if the coach was both in the queue already and now removed from it
 */
export async function removeFromQueue(coachId: Ulid): Promise<boolean> {
  const removed = await redisClient.zrem(QUEUE_KEY, coachId)
  await redisClient.del(
    getGracePeriodKey(coachId),
    getCheckInHoldKey(coachId),
    getIdleTimerKey(coachId)
  )
  return removed === 1
}

/**
 * every coach in the queue with when they joined it, longest waiting first
 */
export async function getQueueUsers(): Promise<QueueUser[]> {
  // WITHSCORES returns a flat [member, score, member, score, ...] array, lowest score first.
  // the score is the epoch-ms time the coach joined the queue
  const flat = await redisClient.zrange(QUEUE_KEY, 0, -1, 'WITHSCORES')
  const queueUsers: QueueUser[] = []
  for (let i = 0; i < flat.length; i += 2) {
    queueUsers.push({
      userId: flat[i],
      inQueueSince: new Date(Number(flat[i + 1])),
    })
  }
  return queueUsers
}

/**
 * when the coach joined the queue (they keep this time until they leave it),
 * or null if they aren't in the queue
 */
export async function getInQueueSince(userId: Ulid): Promise<Date | null> {
  // the score is the epoch-ms time the coach joined the queue
  const score = await redisClient.zscore(QUEUE_KEY, userId)
  return score === null ? null : new Date(Number(score))
}

export async function isUserInQueue(userId: Ulid): Promise<boolean> {
  return (await getInQueueSince(userId)) !== null
}

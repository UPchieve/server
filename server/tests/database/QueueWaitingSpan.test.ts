import { describe, test, expect } from 'vitest'
import { getClient } from '../../db'
import {
  closeQueueWaitingSpan,
  getInQueueSince,
  getOpenQueueWaitingSpans,
  openQueueWaitingSpan,
} from '../../models/QueueWaitingSpan'
import { createTestUser } from './seed-utils'

const client = getClient()

async function getSpans(userId: string) {
  const { rows } = await client.query(
    'SELECT joined_at, left_at, leave_reason FROM queue_waiting_spans WHERE user_id = $1 ORDER BY joined_at',
    [userId]
  )
  return rows
}

describe('QueueWaitingSpan repo', () => {
  describe('openQueueWaitingSpan', () => {
    test('returns undefined and keeps the original join time for a coach already in the queue', async () => {
      const coach = await createTestUser(client)
      const joinedAt = await openQueueWaitingSpan(coach.id)

      const joinedAgainAt = await openQueueWaitingSpan(coach.id)

      expect(joinedAt).toEqual(expect.any(Date))
      expect(joinedAgainAt).toBeUndefined()
      expect(await getSpans(coach.id)).toEqual([
        { joined_at: joinedAt, left_at: null, leave_reason: null },
      ])
    })
  })

  describe('closeQueueWaitingSpan', () => {
    test('records why the coach left the queue', async () => {
      const coach = await createTestUser(client)
      await openQueueWaitingSpan(coach.id)

      const closed = await closeQueueWaitingSpan(coach.id, 'joined session')

      expect(closed).toBe(true)
      expect(await getSpans(coach.id)).toEqual([
        {
          joined_at: expect.any(Date),
          left_at: expect.any(Date),
          leave_reason: 'joined session',
        },
      ])
    })

    test('a second leave keeps the first left_at and reason and returns false', async () => {
      const coach = await createTestUser(client)
      await openQueueWaitingSpan(coach.id)
      await closeQueueWaitingSpan(coach.id, 'joined session')
      const spansAfterFirstLeave = await getSpans(coach.id)

      const closedAgain = await closeQueueWaitingSpan(coach.id, 'inactive')

      expect(closedAgain).toBe(false)
      expect(await getSpans(coach.id)).toEqual(spansAfterFirstLeave)
    })
  })

  describe('getOpenQueueWaitingSpans', () => {
    test('lists only open waits', async () => {
      const waitingCoach = await createTestUser(client)
      const leftCoach = await createTestUser(client)
      const joinedAt = await openQueueWaitingSpan(waitingCoach.id)
      await openQueueWaitingSpan(leftCoach.id)
      await closeQueueWaitingSpan(leftCoach.id, 'manually exited queue')

      const openWaits = await getOpenQueueWaitingSpans()

      expect(
        openWaits.filter(({ userId }) =>
          [waitingCoach.id, leftCoach.id].includes(userId)
        )
      ).toEqual([{ userId: waitingCoach.id, inQueueSince: joinedAt }])
    })
  })

  describe('getInQueueSince', () => {
    test('is null after the coach leaves and the new join time after they rejoin', async () => {
      const coach = await createTestUser(client)
      await openQueueWaitingSpan(coach.id)
      await closeQueueWaitingSpan(coach.id, 'manually exited queue')
      const inQueueSinceAfterLeaving = await getInQueueSince(coach.id)

      const rejoinedAt = await openQueueWaitingSpan(coach.id)

      expect(inQueueSinceAfterLeaving).toBeNull()
      expect(rejoinedAt).toEqual(expect.any(Date))
      expect(await getInQueueSince(coach.id)).toEqual(rejoinedAt)
    })
  })
})

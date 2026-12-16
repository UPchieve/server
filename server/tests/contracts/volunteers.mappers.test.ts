import { describe, it, expect } from 'vitest'
import { toJoinQueuePublic } from '../../contracts/volunteers.mappers'

describe('toJoinQueuePublic', () => {
  it('serializes the queue join time', () => {
    const joinedAt = new Date('2026-03-01T15:00:00.000Z')
    expect(toJoinQueuePublic({ joinedAt })).toEqual({
      joinedAt: '2026-03-01T15:00:00.000Z',
    })
  })
})

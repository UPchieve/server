import { describe, it, expect } from 'vitest'
import { toJoinQueuePublic } from '../../contracts/volunteers.mappers'

describe('toJoinQueuePublic', () => {
  it.each([
    [
      'a date',
      new Date('2026-03-01T15:00:00.000Z'),
      '2026-03-01T15:00:00.000Z',
    ],
    ['undefined', undefined, null],
  ])('joinedAt from %s', (_label, joinedAt, expected) => {
    expect(toJoinQueuePublic({ joinedAt })).toEqual({ joinedAt: expected })
  })
})

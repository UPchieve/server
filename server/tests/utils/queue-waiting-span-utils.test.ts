import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getHoursWaitingInQueue } from '../../utils/queue-waiting-span-utils'
import { QueueWaitingSpan } from '../../models/QueueWaitingSpan'

const USER_ID = 'u123'
const FROM_DATE = new Date('2026-12-07T00:00:00.000Z')
const TO_DATE = new Date('2026-12-14T00:00:00.000Z')

function span(joinedAt: string, leftAt: string): QueueWaitingSpan {
  return {
    userId: USER_ID,
    joinedAt: new Date(joinedAt),
    leftAt: new Date(leftAt),
  }
}

describe('getHoursWaitingInQueue', () => {
  it('Counts the whole span when it is within the range', () => {
    const spans = [span('2026-12-08T10:00:00.000Z', '2026-12-08T12:00:00.000Z')]
    expect(getHoursWaitingInQueue(spans, FROM_DATE, TO_DATE)).toEqual(2)
  })

  describe('Only counts the part of a span that overlaps the range', () => {
    it('Span starts before the range', () => {
      const spans = [
        span('2026-12-06T23:00:00.000Z', '2026-12-07T01:30:00.000Z'),
      ]
      expect(getHoursWaitingInQueue(spans, FROM_DATE, TO_DATE)).toEqual(1.5)
    })

    it('Span ends after the range', () => {
      const spans = [
        span('2026-12-13T23:15:00.000Z', '2026-12-14T02:00:00.000Z'),
      ]
      expect(getHoursWaitingInQueue(spans, FROM_DATE, TO_DATE)).toEqual(0.75) // 45 min
    })

    it('Span starts before and ends after the range', () => {
      const spans = [
        span('2026-12-06T12:00:00.000Z', '2026-12-14T12:00:00.000Z'),
      ]
      expect(getHoursWaitingInQueue(spans, FROM_DATE, TO_DATE)).toEqual(7 * 24)
    })
  })

  it('Span is entirely before the range', () => {
    const spans = [span('2026-12-06T10:00:00.000Z', '2026-12-06T12:00:00.000Z')]
    expect(getHoursWaitingInQueue(spans, FROM_DATE, TO_DATE)).toEqual(0)
  })

  it('Span is entirely after the range', () => {
    const spans = [span('2026-12-15T10:00:00.000Z', '2026-12-15T12:00:00.000Z')]
    expect(getHoursWaitingInQueue(spans, FROM_DATE, TO_DATE)).toEqual(0)
  })

  describe('Open span (no leftAt)', () => {
    beforeEach(() => {
      vi.useFakeTimers()
      vi.setSystemTime(new Date('2026-12-10T12:00:00.000Z'))
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    it('Counts an open span up to now', () => {
      const spans: QueueWaitingSpan[] = [
        { userId: USER_ID, joinedAt: new Date('2026-12-10T09:00:00.000Z') },
      ]
      // "Now" is pinned to Dec 10 at noon, so only 3 hours have passed
      expect(getHoursWaitingInQueue(spans, FROM_DATE, TO_DATE)).toEqual(3)
    })
  })

  it('Sums multiple spans, counting only their overlap with the range', () => {
    const spans = [
      span('2026-12-06T23:00:00.000Z', '2026-12-07T01:00:00.000Z'), // 1h inside
      span('2026-12-09T10:00:00.000Z', '2026-12-09T10:30:00.000Z'), // 0.5h
      span('2026-12-11T14:00:00.000Z', '2026-12-11T16:00:00.000Z'), // 2h
      span('2026-12-15T10:00:00.000Z', '2026-12-15T12:00:00.000Z'), // 0h, after range
    ]
    expect(getHoursWaitingInQueue(spans, FROM_DATE, TO_DATE)).toEqual(3.5)
  })
})

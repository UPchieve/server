import { QueueWaitingSpan } from '../models/QueueWaitingSpan'
import { msInHours } from './time-utils'

/**
 * Returns the decimal hours a coach spent waiting in the queue within
 * [fromDate, toDate]. A span with no leftAt (still in the queue) is counted
 * up to now.
 */
export function getHoursWaitingInQueue(
  spans: QueueWaitingSpan[],
  fromDate: Date,
  toDate: Date
): number {
  const fromMs = fromDate.getTime()
  const toMs = toDate.getTime()
  const msWaitingInQueue = spans.reduce((acc, span) => {
    const startMs = span.joinedAt.getTime()
    const endMs = (span.leftAt ?? new Date()).getTime()
    // Count only the part of each span that falls inside [fromDate, toDate].
    // The Math.min and Math.max together clamp a timestamp to that window such that:
    //   - A span that began before fromDate is counted from fromDate
    //   - A span that ends after toDate (or is still open) is counted up to toDate
    //   - A span entirely outside the window ==> 0
    // As such, a span crossing the week boundary (e.g. Sun 11:30pm to Mon 12:30am) is
    // split between the two weekly reports instead of counted twice.
    const startMsClamped = Math.min(Math.max(startMs, fromMs), toMs)
    const endMsClamped = Math.min(Math.max(endMs, fromMs), toMs)
    return acc + Math.max(0, endMsClamped - startMsClamped)
  }, 0)
  return msInHours(msWaitingInQueue)
}

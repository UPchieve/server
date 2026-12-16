import { getClient, getRoClient, TransactionClient } from '../../db'
import { RepoCreateError, RepoReadError, RepoUpdateError } from '../Errors'
import { getDbUlid, makeSomeRequired, Ulid } from '../pgUtils'
import * as pgQueries from './pg.queries'
import { OpenQueueWait, QueueLeaveReason, QueueWaitingSpan } from './types'

export async function openQueueWaitingSpan(
  userId: Ulid,
  tc: TransactionClient = getClient()
): Promise<Date | undefined> {
  try {
    const [row] = await pgQueries.openQueueWaitingSpan.run(
      { id: getDbUlid(), userId },
      tc
    )
    if (!row) return
    return makeSomeRequired(row, ['joinedAt']).joinedAt
  } catch (err) {
    throw new RepoCreateError(err)
  }
}

export async function closeQueueWaitingSpan(
  userId: Ulid,
  leaveReason: QueueLeaveReason,
  tc: TransactionClient = getClient()
): Promise<boolean> {
  try {
    const rows = await pgQueries.closeQueueWaitingSpan.run(
      { userId, leaveReason },
      tc
    )
    return rows.length > 0
  } catch (err) {
    throw new RepoUpdateError(err)
  }
}

export async function getOpenQueueWaitingSpans(
  tc: TransactionClient = getClient()
): Promise<OpenQueueWait[]> {
  try {
    const rows = await pgQueries.getOpenQueueWaitingSpans.run(undefined, tc)
    return rows.map((row) => makeSomeRequired(row, ['userId', 'inQueueSince']))
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getInQueueSince(
  userId: Ulid,
  tc: TransactionClient = getClient()
): Promise<Date | null> {
  try {
    const [row] = await pgQueries.getInQueueSince.run({ userId }, tc)
    if (!row) return null
    return makeSomeRequired(row, ['joinedAt']).joinedAt
  } catch (err) {
    throw new RepoReadError(err)
  }
}

export async function getQueueWaitingSpansForPeriod(
  userId: Ulid,
  startingAt: Date,
  endingAt: Date
): Promise<QueueWaitingSpan[]> {
  try {
    const results = await pgQueries.getQueueWaitingSpansForPeriod.run(
      {
        userId,
        startingAt,
        endingAt,
      },
      getRoClient()
    )
    return results.map((row) => makeSomeRequired(row, ['userId', 'joinedAt']))
  } catch (err) {
    throw new RepoReadError(err)
  }
}

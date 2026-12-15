import type { OpenQueueWait } from '../../models/QueueWaitingSpan'

const openWaits = new Map<string, Date>()

export function resetQueueWaitingSpans() {
  openWaits.clear()
}

export async function openQueueWaitingSpan(
  userId: string
): Promise<Date | undefined> {
  if (openWaits.has(userId)) return
  const joinedAt = new Date()
  openWaits.set(userId, joinedAt)
  return joinedAt
}

export async function closeQueueWaitingSpan(userId: string): Promise<boolean> {
  return openWaits.delete(userId)
}

export async function getOpenQueueWaitingSpans(): Promise<OpenQueueWait[]> {
  return [...openWaits]
    .map(([userId, inQueueSince]) => ({ userId, inQueueSince }))
    .sort((a, b) => a.inQueueSince.getTime() - b.inQueueSince.getTime())
}

export async function getInQueueSince(userId: string): Promise<Date | null> {
  return openWaits.get(userId) ?? null
}

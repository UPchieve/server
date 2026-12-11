import { vi } from 'vitest'
export function useFakeDate(now?: Date): void {
  vi.useFakeTimers({
    now,
    toFake: ['Date'],
  })
}

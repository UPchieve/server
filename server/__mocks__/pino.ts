/**
 * Mock the pino logger to avoid needing to call vi.mock(logger) in every test
 *
 * TODO: redirect test logs to some local file to not clutter output
 */

import { vi } from 'vitest'

export default function pino(options: unknown) {
  return {
    info: vi.fn(),
    error: vi.fn(),
    debug: vi.fn(),
    warn: vi.fn(),
  }
}

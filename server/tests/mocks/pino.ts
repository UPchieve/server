import { vi } from 'vitest'
import type { DestinationStream, Logger, LoggerOptions } from 'pino'

// TODO: redirect test logs to some local file to not clutter output

export default function pino<CustomLevels extends string = never>(
  options?: LoggerOptions<CustomLevels> | DestinationStream
): Pick<Logger<CustomLevels>, 'info' | 'error' | 'debug' | 'warn'> {
  return {
    info: vi.fn(),
    error: vi.fn(),
    debug: vi.fn(),
    warn: vi.fn(),
  }
}

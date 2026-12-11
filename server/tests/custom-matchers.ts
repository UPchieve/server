import { expect } from 'vitest'

expect.extend({
  toBeTransactionClient(received: any) {
    if (typeof received.query === 'function') {
      return {
        pass: true,
        message: () =>
          'Expected ${typeof received} not to be a TransactionClient.',
      }
    }
    return {
      pass: false,
      message: () => `Expected ${typeof received} to be a TransactionClient.`,
    }
  },
})

expect.extend({
  toBeTraceClient(received: any) {
    if (typeof received.trace === 'function') {
      return {
        pass: true,
        message: () => `Expected ${typeof received} not to be a TraceClient.`,
      }
    }
    return {
      pass: false,
      message: () => `Expected ${typeof received} to be a TraceClient.`,
    }
  },
})

declare module 'vitest' {
  interface AsymmetricMatchersContaining {
    toBeTransactionClient(): unknown
    toBeTraceClient(): unknown
  }
  interface Matchers<
    R extends void | Promise<void> = void | Promise<void>,
    T = unknown,
  > {
    toBeTransactionClient(): R
    toBeTraceClient(): R
  }
}

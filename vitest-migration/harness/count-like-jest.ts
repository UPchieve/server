// Counts each test's passing assertions the way Jest does: one per matcher call that passes
// (Vitest's own count is one per expect() call). Also counts matcher calls that failed inside
// a test that still passed, and, when RSS_LOG is set, each worker's peak memory.
import { appendFileSync } from 'node:fs'
import { afterAll, afterEach, beforeEach, chai } from 'vitest'

type Counts = { passed: number; failed: number }
const wrapped = Symbol.for('count-like-jest')
const proto = chai.Assertion.prototype as unknown as Record<string | symbol, unknown>
let current: Counts | undefined

if (!proto[wrapped]) {
  proto[wrapped] = true
  for (const name of Object.getOwnPropertyNames(proto)) {
    const desc = Object.getOwnPropertyDescriptor(proto, name)
    if (!/^to[A-Z]/.test(name) || typeof desc?.value !== 'function') continue
    const matcher = desc.value as (...args: unknown[]) => unknown
    proto[name] = function (this: unknown, ...args: unknown[]) {
      const counts = current
      let result: unknown
      try {
        result = matcher.apply(this, args)
      } catch (err) {
        if (counts) counts.failed++
        throw err
      }
      if (result instanceof Promise)
        return result.then(
          (v) => { if (counts) counts.passed++; return v },
          (err) => { if (counts) counts.failed++; throw err }
        )
      if (counts) counts.passed++
      return result
    }
  }
}

beforeEach(() => {
  current = { passed: 0, failed: 0 }
})
afterEach((context) => {
  const counts = current ?? { passed: 0, failed: 0 }
  context.task.meta.jestLikeAsserts = counts.passed
  context.task.meta.failedMatchers = counts.failed
  current = undefined
})
afterAll(() => {
  const log = process.env.RSS_LOG
  if (log) appendFileSync(log, JSON.stringify({ pid: process.pid, maxRSSKB: process.resourceUsage().maxRSS }) + '\n')
})

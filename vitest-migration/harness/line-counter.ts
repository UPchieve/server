// Vitest side of count-lines.py: each counted line appends its id to LINE_LOG when it runs. Each
// test file first writes "counter loaded", so a counter that never ran can't pass for a line that
// never ran.
import { appendFileSync } from 'node:fs'

appendFileSync(process.env.LINE_LOG!, 'counter loaded\n')
;(globalThis as Record<string, unknown>).__countLine = (id: string) => appendFileSync(process.env.LINE_LOG!, id + '\n')

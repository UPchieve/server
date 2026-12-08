// Jest side of count-lines.py: each counted line appends its id to LINE_LOG when it runs. Each
// test file first writes "counter loaded", so a counter that never ran can't pass for a line that
// never ran.
const { appendFileSync } = require('fs')

appendFileSync(process.env.LINE_LOG, 'counter loaded\n')
globalThis.__countLine = (id) => appendFileSync(process.env.LINE_LOG, id + '\n')

#!/usr/bin/env node
// Compares two `jest --json` outputs test by test: same tests, same statuses,
// same number of passing assertions. Exits 1 on any difference.
// Usage: node compare-results.js before.json after.json
const fs = require('fs')

const [beforePath, afterPath] = process.argv.slice(2)
if (!beforePath || !afterPath) {
  console.error('usage: compare-results.js before.json after.json')
  process.exit(2)
}

function load(path) {
  const run = JSON.parse(fs.readFileSync(path, 'utf8'))
  const tests = new Map()
  const suiteErrors = []
  for (const file of run.testResults) {
    const rel = file.name.replace(/^.*?\/(server\/)/, '$1')
    if (file.testExecError || (file.status === 'failed' && file.assertionResults.length === 0)) {
      suiteErrors.push(`${rel}: ${(file.message || '').split('\n').find(Boolean) || 'suite failed'}`)
    }
    for (const a of file.assertionResults) {
      // Some test names embed generated IDs; mask them so names match across runs.
      const base = `${rel} > ${a.fullName.replace(/\b[0-9A-Z]{26,32}\b/g, '<id>')}`
      let key = base
      for (let n = 2; tests.has(key); n++) key = `${base} #${n}`
      tests.set(key, { status: a.status, asserts: a.numPassingAsserts ?? null })
    }
  }
  return { run, tests, suiteErrors, files: new Set(run.testResults.map((f) => f.name.replace(/^.*?\/(server\/)/, '$1'))) }
}

const before = load(beforePath)
const after = load(afterPath)
const diffs = []

for (const f of before.files) if (!after.files.has(f)) diffs.push(`file missing after: ${f}`)
for (const f of after.files) if (!before.files.has(f)) diffs.push(`file new after: ${f}`)
for (const [k, b] of before.tests) {
  const a = after.tests.get(k)
  if (!a) diffs.push(`test missing after: ${k}`)
  else {
    if (a.status !== b.status) diffs.push(`status ${b.status} -> ${a.status}: ${k}`)
    if (a.asserts !== b.asserts) diffs.push(`passing asserts ${b.asserts} -> ${a.asserts}: ${k}`)
  }
}
for (const k of after.tests.keys()) if (!before.tests.has(k)) diffs.push(`test new after: ${k}`)
for (const e of after.suiteErrors) diffs.push(`suite error after: ${e}`)

const total = (t) => [...t.values()].reduce((s, x) => s + (x.asserts || 0), 0)
console.log(
  JSON.stringify({
    before: { files: before.files.size, tests: before.tests.size, asserts: total(before.tests), suiteErrors: before.suiteErrors.length },
    after: { files: after.files.size, tests: after.tests.size, asserts: total(after.tests), suiteErrors: after.suiteErrors.length },
    differences: diffs.length,
  })
)
for (const d of diffs) console.log(d)
process.exit(diffs.length ? 1 : 0)

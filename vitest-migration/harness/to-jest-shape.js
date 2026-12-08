// Puts each passing test's Jest-way count (count-like-jest.ts) where Jest's JSON keeps it,
// numPassingAsserts, so compare-results.js reads both runners alike. Lists every passing test
// that had a matcher fail inside it; there should be none.
// Usage: node to-jest-shape.js vitest.json out.json
const fs = require('fs')
const [inPath, outPath] = process.argv.slice(2)
const report = JSON.parse(fs.readFileSync(inPath, 'utf8'))
let counted = 0, uncounted = 0
const swallowed = []
for (const file of report.testResults)
  for (const t of file.assertionResults) {
    if (t.status !== 'passed') continue
    if (t.meta?.jestLikeAsserts === undefined) { uncounted++; continue }
    t.numPassingAsserts = t.meta.jestLikeAsserts
    counted++
    if (t.meta.failedMatchers) swallowed.push(`${file.name.replace(/^.*?\/server\//, 'server/')} > ${t.fullName}: ${t.meta.failedMatchers}`)
  }
fs.writeFileSync(outPath, JSON.stringify(report))
console.log(JSON.stringify({ counted, passingWithoutCount: uncounted, passingWithFailedMatcher: swallowed.length }))
for (const s of swallowed) console.log('failed matcher in a passing test:', s)
process.exit(uncounted || swallowed.length ? 1 : 0)

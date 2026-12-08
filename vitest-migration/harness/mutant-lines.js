// The lines of every mutant a Stryker report says its tests didn't kill, as Stryker mutate ranges
// (file:first-last), so the other runner's run can be limited to them.
// Usage: node mutant-lines.js report.json > ranges.json
const fs = require('fs')
const report = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))
const notKilled = (s) => !['Killed', 'Timeout', 'Ignored'].includes(s)
const ranges = []
for (const [file, data] of Object.entries(report.files)) {
  const lines = new Set()
  for (const m of data.mutants.filter((m) => notKilled(m.status)))
    for (let l = m.location.start.line; l <= m.location.end.line; l++) lines.add(l)
  const sorted = [...lines].sort((a, b) => a - b)
  const rel = file.replace(/^.*?\/(?=server\/)/, '')
  for (let i = 0; i < sorted.length; ) {
    let j = i
    while (j + 1 < sorted.length && sorted[j + 1] === sorted[j] + 1) j++
    ranges.push(`${rel}:${sorted[i]}-${sorted[j]}`)
    i = j + 1
  }
}
console.log(JSON.stringify(ranges))

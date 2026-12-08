// Compares two V8 coverage-final.json files (Jest's then Vitest's, or a run then the same run
// with a planted change) on the lines both count as statements: each runner's V8-to-istanbul
// step splits code into statements a little differently. Prints, per file, the shared lines
// that ran in one only; with a third argument, writes those lines as file:line for count-lines.py.
// Usage: node compare-coverage.js before.json after.json [lines-out.txt]
const fs = require('fs')
const [beforePath, afterPath, linesOut] = process.argv.slice(2)
const rel = (p) => p.replace(/^.*?\/(?=(server|database)\/)/, '')
const ranLines = (data) => {
  const lines = new Map()
  for (const [id, loc] of Object.entries(data.statementMap))
    lines.set(loc.start.line, lines.get(loc.start.line) || data.s[id] > 0)
  return lines
}
const read = (p) => new Map(Object.entries(JSON.parse(fs.readFileSync(p, 'utf8'))).map(([f, d]) => [rel(f), ranLines(d)]))
const B = read(beforePath), A = read(afterPath)
let shared = 0
const out = [], differing = []
for (const [f, lb] of B) {
  const la = A.get(f)
  if (!la) { out.push(`${f}: loaded before only`); continue }
  const both = [...lb.keys()].filter((l) => la.has(l))
  shared += both.length
  const lost = both.filter((l) => lb.get(l) && !la.get(l))
  const gained = both.filter((l) => !lb.get(l) && la.get(l))
  if (lost.length || gained.length) out.push(`${f}: no longer run [${lost}], newly run [${gained}]`)
  for (const l of [...lost, ...gained].sort((a, b) => a - b)) differing.push(`${f}:${l}`)
}
for (const f of A.keys()) if (!B.has(f)) out.push(`${f}: loaded after only`)
const count = (re) => out.filter((o) => re.test(o)).length
console.log(JSON.stringify({ filesBefore: B.size, filesAfter: A.size, sharedLines: shared, linesDiffering: differing.length, filesBeforeOnly: count(/before only$/), filesAfterOnly: count(/after only$/) }))
for (const o of out) console.log(o)
if (linesOut) fs.writeFileSync(linesOut, differing.join('\n') + (differing.length ? '\n' : ''))

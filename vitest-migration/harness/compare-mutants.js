// Compares two Stryker JSON reports over the same source (Jest's then Vitest's, or a run then the
// same run with a planted change): which mutants each one's tests kill. A mutant is matched by
// file, mutator, position and replacement; a timeout counts as a kill, as Stryker counts it.
// Also checks that every mutant the second run didn't kill was run in the first.
// Usage: node compare-mutants.js before.json after.json
const fs = require('fs')
const [B, A] = process.argv.slice(2).map((p) => {
  const report = JSON.parse(fs.readFileSync(p, 'utf8'))
  const m = new Map()
  for (const [file, data] of Object.entries(report.files))
    for (const x of data.mutants) {
      const l = x.location
      m.set(`${file.replace(/^.*?\/(?=server\/)/, '')}:${l.start.line}:${l.start.column}-${l.end.line}:${l.end.column} ${x.mutatorName} ${(x.replacement ?? '').replaceAll('\n', '\\n')}`, x.status)
    }
  return m
})
const killed = (s) => s === 'Killed' || s === 'Timeout'
const tally = (m) => { const t = {}; for (const s of m.values()) t[s] = (t[s] || 0) + 1; return t }
const lost = [], gained = []
for (const [k, s] of B) {
  if (!A.has(k)) continue
  if (killed(s) && !killed(A.get(k))) lost.push(`${k}  (${s} -> ${A.get(k)})`)
  if (!killed(s) && killed(A.get(k))) gained.push(`${k}  (${s} -> ${A.get(k)})`)
}
const unchecked = [...A].filter(([k, s]) => !killed(s) && s !== 'Ignored' && !B.has(k)).map(([k]) => k)
console.log(JSON.stringify({ before: tally(B), after: tally(A), notKilledAfterNotRunBefore: unchecked.length, lostKills: lost.length, newKills: gained.length }))
for (const k of lost) console.log('LOST KILL', k)
for (const k of gained) console.log('NEW KILL ', k)
for (const k of unchecked) console.log('NOT RUN BEFORE', k)

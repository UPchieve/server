// Merges coverage-final.json files from separate runs (Jest's unit coverage runs in shards)
// with istanbul-lib-coverage, which Jest itself uses. Run with NODE_PATH reaching that package.
// Usage: node merge-coverage.js out.json in1.json in2.json ...
const fs = require('fs')
const { createCoverageMap } = require('istanbul-lib-coverage')
const [outPath, ...inputs] = process.argv.slice(2)
const map = createCoverageMap({})
for (const f of inputs) map.merge(JSON.parse(fs.readFileSync(f, 'utf8')))
fs.writeFileSync(outPath, JSON.stringify(map.toJSON()))
console.log('merged', inputs.length, 'runs,', map.files().length, 'files')

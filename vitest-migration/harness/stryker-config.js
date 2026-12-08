// Writes a Stryker config for one runner. Both get the same mutants and options, and run the same
// test files (MUTATION_TESTS, read by each runner's config). Jest's run can be limited to some
// lines (a JSON list from mutant-lines.js).
// Usage: node stryker-config.js vitest|jest <sources file> <report out.json> [ranges.json] > stryker.conf.json
const fs = require('fs')
const [runner, sourcesFile, report, ranges] = process.argv.slice(2)
const sources = fs.readFileSync(sourcesFile, 'utf8').split('\n').filter(Boolean)
const common = {
  mutate: ranges ? JSON.parse(fs.readFileSync(ranges, 'utf8')) : sources,
  coverageAnalysis: 'perTest',
  concurrency: 3,
  timeoutMS: 10000,
  reporters: ['json', 'clear-text'],
  jsonReporter: { fileName: report },
  tempDirName: '.stryker-tmp-recipe',
}
const own = runner === 'vitest'
  ? { testRunner: 'vitest', plugins: ['@stryker-mutator/vitest-runner'], vitest: { configFile: 'vitest.stryker.config.mjs', related: false } }
  : { testRunner: 'jest', plugins: ['@stryker-mutator/jest-runner'], jest: { configFile: 'jest.stryker.config.js', enableFindRelatedTests: false }, maxTestRunnerReuse: 20 }
console.log(JSON.stringify({ ...own, ...common }, null, 2))

// Stryker's Jest runner gets the unit config with only the test files listed in MUTATION_TESTS
// (Vitest's run gets the same ones), and without the worker memory limit: Stryker runs Jest in
// band, where the limit has no workers to apply to.
const { readFileSync } = require('fs')
const { workerIdleMemoryLimit, ...base } = require('./jest.config.server.js')

const tests = readFileSync(process.env.MUTATION_TESTS, 'utf8').split('\n').filter(Boolean)
module.exports = { ...base, testMatch: tests.map((t) => `<rootDir>/${t}`) }

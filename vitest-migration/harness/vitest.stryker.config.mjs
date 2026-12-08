// Stryker's Vitest runner gets the unit project alone, lifted to the top level, with only the test
// files listed in MUTATION_TESTS (Jest's run gets the same ones). The database and e2e projects
// need containers and aren't mutated.
import { readFileSync } from 'node:fs'
import { defineConfig, mergeConfig } from 'vitest/config'
import base from './vitest.config.mjs'

const include = readFileSync(process.env.MUTATION_TESTS, 'utf8').split('\n').filter(Boolean)
const unit = base.test.projects.find((p) => p.test.name === 'unit')
export default mergeConfig(
  { ...base, test: { ...base.test, projects: undefined } },
  defineConfig({ test: { ...unit.test, include } })
)

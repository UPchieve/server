// The checkout's own Vitest config with the recipe's setup files (RECIPE_SETUP, comma-separated)
// added to every project. RECIPE_COVER_ALL=1 drops the coverage exclusions, as Jest's database
// config has none.
import base from './vitest.config.mjs'

const extra = (process.env.RECIPE_SETUP ?? '').split(',').filter(Boolean)
const projects = base.test.projects.map((p) => ({
  ...p,
  test: { ...p.test, setupFiles: [...(p.test.setupFiles ?? []), ...extra] },
}))
const coverage = process.env.RECIPE_COVER_ALL ? { ...base.test.coverage, exclude: [] } : base.test.coverage
export default { ...base, test: { ...base.test, projects, coverage } }

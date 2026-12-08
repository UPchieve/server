// A Jest config of the checkout (RECIPE_JEST_BASE) with the line counter added.
const base = require(`./${process.env.RECIPE_JEST_BASE}`)
module.exports = { ...base, setupFiles: [...(base.setupFiles ?? []), '<rootDir>/zz-line-counter.js'] }

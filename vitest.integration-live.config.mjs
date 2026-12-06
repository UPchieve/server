import { defineConfig } from 'vitest/config'

// Its own config, so a plain `vitest` never calls the paid AI providers.
export default defineConfig({
  test: {
    include: ['server/tests/integration/**/*.test.ts'],
    testTimeout: 60_000,
  },
})

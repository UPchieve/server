import { defineConfig } from 'vitest/config'

export default defineConfig({
  root: import.meta.dirname,
  test: {
    environment: 'node',
    // Show test.each values in titles in full; vitest 5 cuts each at 40 characters.
    taskTitleValueFormatTruncate: 0,
    coverage: {
      provider: 'v8',
      reportOnFailure: true,
      exclude: ['server/models/**', 'server/constants/**', 'database/seeds/**'],
    },
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          include: ['server/**/*.test.ts'],
          exclude: [
            'server/tests/api/**',
            'server/tests/database/**',
            'server/tests/e2e/**',
            'server/tests/integration/**',
          ],
          setupFiles: [
            'server/tests/mocks-setup.ts',
            'server/tests/node-module-mocks.ts',
            'server/tests/custom-matchers.ts',
          ],
        },
      },
      {
        extends: true,
        test: {
          name: 'database',
          include: ['server/tests/{api,database}/**/*.test.ts'],
          // DB_PORT in .env picks the database these tests write to.
          setupFiles: [
            'dotenv/config',
            'server/tests/mocks-setup.ts',
            'server/tests/database/db-mocks-setup.ts',
          ],
          globalSetup: [
            'server/tests/database/global-db-setup.ts',
            'server/tests/database/global-db-teardown.ts',
          ],
        },
      },
      {
        extends: true,
        test: {
          name: 'e2e',
          include: ['server/tests/e2e/**/*.test.ts'],
          setupFiles: ['dotenv/config'],
          testTimeout: 60_000,
        },
      },
      {
        extends: true,
        test: {
          name: 'integration',
          include: ['server/tests/integration/**/*.test.ts'],
          testTimeout: 60_000,
          fileParallelism: false,
        },
      },
    ],
  },
})

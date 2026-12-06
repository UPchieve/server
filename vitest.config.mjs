import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    // Full .each values in titles, as Jest printed them: a title is how a failing case is found.
    taskTitleValueFormatTruncate: 0,
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          include: ['server/tests/**/*.test.ts'],
          exclude: ['server/tests/{database,e2e,integration}/**'],
          setupFiles: [
            'server/tests/mocks-setup.ts',
            'server/tests/unit-mocks-setup.ts',
            'server/tests/custom-matchers.ts',
          ],
        },
      },
      {
        extends: true,
        test: {
          name: 'database',
          include: ['server/tests/database/**/*.test.ts'],
          setupFiles: [
            'server/tests/mocks-setup.ts',
            'server/tests/database/db-mocks-setup.ts',
          ],
          globalSetup: [
            'server/tests/database/global-db-setup.ts',
            'server/tests/database/global-db-teardown.ts',
          ],
          // .env picks the test database's port, as it does for Compose.
          execArgv: ['--env-file-if-exists=.env'],
        },
      },
      {
        extends: true,
        test: {
          name: 'e2e',
          include: ['server/tests/e2e/**/*.test.ts'],
          execArgv: ['--env-file=.env.e2e'],
          testTimeout: 60_000,
        },
      },
    ],
    coverage: {
      exclude: ['server/models/**', 'database/seeds/**', 'server/constants/**'],
    },
  },
})

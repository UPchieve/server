const { defaults: tsjPreset } = require('ts-jest/presets')

const transformKey = Object.keys(tsjPreset.transform)[0]

module.exports = {
  setupFiles: ['<rootDir>/server/tests/mocks-setup.ts'],
  setupFilesAfterEnv: ['<rootDir>/server/tests/custom-matchers.ts'],
  watchPathIgnorePatterns: ['globalConfig'],
  roots: ['<rootDir>/server'],
  coveragePathIgnorePatterns: [
    '<rootDir>/server/models',
    '<rootDir>/database/seeds',
    '<rootDir>/server/constants',
  ],
  testPathIgnorePatterns: [
    '<rootDir>/server/tests/database',
    '<rootDir>/server/tests/e2e',
    '<rootDir>/server/tests/integration',
  ],

  transform: {
    ...tsjPreset.transform,
    [transformKey]: [
      'ts-jest',
      {
        tsconfig: '<rootDir>/tsconfig.jest.json',
      },
    ],
  },
  runner: 'groups',
  // Workers keep memory from earlier test files; on Node 26 that reaches ~3 GB per worker.
  workerIdleMemoryLimit: '1GB',
}

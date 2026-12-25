import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'

const inFileImportingConfig =
  "Program:has(ImportDeclaration[source.value=/config$/] > ImportDefaultSpecifier[local.name='config'])"
const isConfigOrPartOfIt =
  ":matches([name='config'], [object.name='config'], [object.object.name='config'])"
const useOverrideConfig =
  'Use overrideConfig from server/tests/mocks/config.ts and call the function it returns in an after hook.'
const WIRE_IMPORT_MESSAGE =
  'Import wire shapes only in server/router, server/contracts, server/types/socket-types.ts or server/tests. ' +
  'Map to a domain type, or import vocabulary from @upchieve/api-contracts/vocabulary/<area>.'

export default defineConfig(
  {
    files: ['server/**/*.ts'],
    ignores: ['server/tests/**'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: './tsconfig.server.json',
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: { '@typescript-eslint': tseslint.plugin },
    rules: {
      '@typescript-eslint/use-unknown-in-catch-callback-variable': 'error',
    },
  },
  {
    files: ['server/tests/**/*.ts'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: './server/tests/tsconfig.json',
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: { '@typescript-eslint': tseslint.plugin },
    rules: {
      '@typescript-eslint/use-unknown-in-catch-callback-variable': 'error',
      'no-restricted-syntax': [
        'error',
        {
          selector:
            "CallExpression[callee.object.name='vi'][callee.property.name=/^(mock|doMock)$/] > :matches(Literal, TemplateLiteral).arguments:first-child",
          message:
            "Pass import('some/path') instead of a string so tsc checks the mock factory against the real module.",
        },
        {
          selector: `${inFileImportingConfig} AssignmentExpression > MemberExpression.left > ${isConfigOrPartOfIt}.object`,
          message: useOverrideConfig,
        },
        {
          selector: `${inFileImportingConfig} :matches(TSAsExpression, TSTypeAssertion) > ${isConfigOrPartOfIt}.expression`,
          message: useOverrideConfig,
        },
        {
          selector: `${inFileImportingConfig} CallExpression[callee.object.name='Object'][callee.property.name='assign'] > ${isConfigOrPartOfIt}.arguments:first-child`,
          message: useOverrideConfig,
        },
      ],
    },
  },
  {
    files: ['server/**/*.ts'],
    rules: {
      '@typescript-eslint/consistent-type-assertions': [
        'error',
        { assertionStyle: 'never' },
      ],
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/only-throw-error': 'error',
      '@typescript-eslint/prefer-promise-reject-errors': 'error',
    },
  },
  {
    files: ['server/**/*.ts'],
    ignores: [
      'server/tests/**',
      'server/router/**',
      'server/contracts/**',
      'server/types/socket-types.ts',
    ],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector:
            'TSImportType[argument.literal.value=/^@upchieve\\/api-contracts\\/(?!vocabulary\\/[^./][^/]*$)/]',
          message: WIRE_IMPORT_MESSAGE,
        },
        {
          selector:
            'ImportExpression[source.value=/^@upchieve\\/api-contracts\\/(?!vocabulary\\/[^./][^/]*$)/]',
          message: WIRE_IMPORT_MESSAGE,
        },
      ],
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '^@upchieve/api-contracts/(?!vocabulary/[^./][^/]*$)',
              message: WIRE_IMPORT_MESSAGE,
            },
            {
              regex: '(^|/)packages/api-contracts/',
              message: WIRE_IMPORT_MESSAGE,
            },
          ],
        },
      ],
    },
  }
)

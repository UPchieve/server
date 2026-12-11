import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'

const inFileImportingConfig =
  "Program:has(ImportDeclaration[source.value=/config$/] > ImportDefaultSpecifier[local.name='config'])"
const isConfigOrPartOfIt =
  ":matches([name='config'], [object.name='config'], [object.object.name='config'])"
const useOverrideConfig =
  'Use overrideConfig from server/tests/mocks/config.ts and call the function it returns in an after hook.'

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
  }
)

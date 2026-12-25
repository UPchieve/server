/**
 * @TODO typescript-eslint doesn't support TS 7. When this fails, check that
 * it does, then set `typescript` to 7 in both package.json files and delete this file.
 */
import { expect, test } from 'vitest'
import typescriptEslint from 'typescript-eslint/package.json'

test('typescript-eslint does not support TypeScript 7 yet', () => {
  expect(typescriptEslint.peerDependencies.typescript).toMatch(
    /^>=[\d.]+ <6\.[\d.]+$/
  )
})

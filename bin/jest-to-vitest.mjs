#!/usr/bin/env node
// Converts jest test files to vitest in place.
// Usage, from the subway root: node bin/jest-to-vitest.mjs <files...>
// It runs prettier on the files it changed and lists on stderr every site it left for a hand fix.
//
// Rules:
// - jest.X -> vi.X; jest-mock `mocked` -> vi.mocked; jest.Mock and friends -> vitest types;
//   @jest/globals -> vitest.
// - jest.requireActual -> await vi.importActual, jest.requireMock -> await import(), making the
//   mock factory, test/hook/describe callback async, or using top-level await.
// - A jest.mock factory returning an object literal without `default`/`__esModule` returns
//   { ...mod, default: mod }: ts-jest's esModuleInterop made such an object its own default export.
//   A factory returning a function or a literal returns { default: ... } for the same reason.
//   Skipped when the mocked path is a local .ts module with no default export, which nothing can default-import.
// - jest.isolateModules(() => { ...require(m)... }) -> vi.resetModules(); ...(await import(m))...
//   Not equivalent: isolateModules restored the original registry afterwards, resetModules clears it for
//   the rest of the file, so modules imported before and after the reset are different instances.
// - toThrow(new XError(msg)) -> toThrow(expect.objectContaining({ constructor: XError, message: msg })).
//   jest compared only the message; vitest compares every own property of an error instance.
// - A bare jest.mock(path) is dropped when a setup file the file's vitest project loads mocks the same path with
//   a factory: in jest the setup factory won, in vitest the bare mock replaces it with an automock.
// - jest.Mock<R, A> (and MockInstance, SpyInstance) -> Mock<(...args: A) => R>: vitest types take the function type.
// - jest.useFakeTimers({ doNotFake: [...] }) -> { toFake: [the Node timer APIs not listed] }; vitest
//   only reads toFake.
// - jest.fn(arrow) under a PascalCase or `default` key of a mock factory object becomes
//   jest.fn(function), since vitest forwards `new` to the implementation and arrows can't be
//   constructed. Skipped when the arrow uses `this` or `arguments`.
// - .mockImplementation() and .mockImplementationOnce() with no argument get `() => undefined`: jest's
//   mock then returned undefined, a vitest spy without an implementation calls the original.
// - A jest.mock of models/User/queries or models/Volunteer/queries is flagged: their imports loop back to
//   the model's index, so vitest can leave the index's `export *` empty. Mock the module the code under
//   test imports (models/X or models/X/queries) and import the test's handle from the same path.
// - `@group` lines in the leading docblock (jest-runner-groups) are deleted, and the docblock with them
//   when nothing else is left in it. vitest splits suites by project instead.
// - Each file gets one `import { ... } from 'vitest'` naming the vitest values it uses (describe, test, it,
//   expect, beforeAll, beforeEach, afterEach, afterAll, vi, always in that order) plus any type names after
//   them. It merges into an existing vitest or @jest/globals import, keeps that import's other names
//   (aliased ones such as `test as it` included), and drops values the file no longer uses. A name counts as
//   used only as a free identifier: not a property name, not a shadowing local; `export { expect }` is a use.
//   An import with comments inside keeps its specifiers in place, drops none, and gets the missing names
//   appended. A merged import takes the comment lines directly above it along. A type-only vitest import
//   with nothing to add is left alone. Reported instead of converted: an @jest/globals import naming
//   something vitest does not export (`jest as j`, `fit`, `xit`), and a `vi` added where a local binding
//   named vi shadows it.
// - vi.mock('x') / vi.doMock('x') (also from jest.mock) -> vi.mock(import('x')), so TypeScript checks the path
//   and types the factory. Existing importOriginal type arguments stay; none are added.
// Not converted: resetAllMocks / mockReset. In jest 29 they clear the implementation too, so a mock made
// with jest.fn(impl) or jest.spyOn returns undefined afterwards. In vitest 4 they restore impl, and a
// spy calls the original again. A test that relied on the cleared mock needs a hand fix; check each file
// that pairs a reset with jest.fn(impl) or jest.spyOn.
// A re-run over converted files changes nothing.
import { createRequire } from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'

const require = createRequire(path.join(process.cwd(), 'package.json'))
const ts = require('typescript')

const TYPE_MAP = {
  Mock: 'Mock',
  MockedFunction: 'MockedFunction',
  Mocked: 'Mocked',
  MockedClass: 'MockedClass',
  MockedObject: 'MockedObject',
  SpyInstance: 'MockInstance',
  MockInstance: 'MockInstance',
}
const NODE_FAKEABLE = [
  'Date',
  'hrtime',
  'nextTick',
  'performance',
  'queueMicrotask',
  'setImmediate',
  'clearImmediate',
  'setInterval',
  'clearInterval',
  'setTimeout',
  'clearTimeout',
]
const UNHANDLED_MEMBERS = new Set(['isolateModules', 'isolateModulesAsync'])
const CALLBACK_HOSTS = new Set([
  'it',
  'test',
  'beforeEach',
  'afterEach',
  'beforeAll',
  'afterAll',
  'describe',
])
const MOD = 'mod'
const VITEST_VALUES = [
  'describe',
  'test',
  'it',
  'expect',
  'beforeAll',
  'beforeEach',
  'afterEach',
  'afterAll',
  'vi',
]

// Paths the vitest setup files mock with a factory, resolved to absolute paths for relative specifiers.
const SETUP_MOCKS_FILE = path.join(process.cwd(), 'server/tests/mocks-setup.ts')
const SETUP_NODE_MODULES_FILE = path.join(
  process.cwd(),
  'server/tests/node-module-mocks.ts'
)
const resolveSpec = (dir, spec) =>
  spec.startsWith('.') ? path.resolve(dir, spec) : spec
const lacksDefaultExport = (dir, spec) => {
  if (!spec.startsWith('.')) return false
  const base = path.resolve(dir, spec)
  const target = [base + '.ts', path.join(base, 'index.ts')].find((p) =>
    fs.existsSync(p)
  )
  return (
    !!target &&
    !/^export default\b|^export \{[^}]*\bdefault\b|^export =/m.test(
      fs.readFileSync(target, 'utf8')
    )
  )
}
const factoryMocks = (setupFile) => {
  const found = new Set()
  if (!fs.existsSync(setupFile))
    throw new Error(`${setupFile} not found: run this from the subway root`)
  const setup = ts.createSourceFile(
    setupFile,
    fs.readFileSync(setupFile, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS
  )
  for (const st of setup.statements) {
    const c = ts.isExpressionStatement(st) && st.expression
    if (
      c &&
      ts.isCallExpression(c) &&
      c.expression.getText(setup) === 'vi.mock' &&
      c.arguments.length === 2
    ) {
      // A setup file this codemod already converted wraps the path as import('x').
      const isPath = (n) =>
        ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)
      const a0 = c.arguments[0]
      const spec = isPath(a0)
        ? a0.text
        : ts.isCallExpression(a0) &&
            a0.expression.kind === ts.SyntaxKind.ImportKeyword &&
            isPath(a0.arguments[0])
          ? a0.arguments[0].text
          : null
      if (spec !== null) found.add(resolveSpec(path.dirname(setupFile), spec))
    }
  }
  return found
}
const MOCKS_SETUP_FACTORY_MOCKS = factoryMocks(SETUP_MOCKS_FILE)
const NODE_MODULE_FACTORY_MOCKS = factoryMocks(SETUP_NODE_MODULES_FILE)
// The setup files each vitest project loads (vitest.config.mts): unit loads both, database only
// mocks-setup.ts, e2e and integration neither.
const setupFactoryMocksFor = (file) => {
  const rel = path.relative(process.cwd(), path.resolve(file))
  if (/^server\/tests\/(e2e|integration)\//.test(rel)) return new Set()
  if (rel.startsWith('server/tests/database/')) return MOCKS_SETUP_FACTORY_MOCKS
  return new Set([...MOCKS_SETUP_FACTORY_MOCKS, ...NODE_MODULE_FACTORY_MOCKS])
}

function bindNames(b, out) {
  if (ts.isIdentifier(b)) out.add(b.text)
  else if (ts.isObjectBindingPattern(b) || ts.isArrayBindingPattern(b))
    b.elements.forEach(
      (e) => !ts.isOmittedExpression(e) && bindNames(e.name, out)
    )
}

function isFn(n) {
  return (
    ts.isArrowFunction(n) ||
    ts.isFunctionExpression(n) ||
    ts.isFunctionDeclaration(n) ||
    ts.isMethodDeclaration(n)
  )
}
function isAsync(fn) {
  return (ts.getCombinedModifierFlags(fn) & ts.ModifierFlags.Async) !== 0
}
function calleeName(call) {
  let e = call.expression
  // it.each(...)(name, fn), test.only(...), describe.each
  while (ts.isCallExpression(e)) e = e.expression
  if (ts.isPropertyAccessExpression(e)) {
    if (ts.isIdentifier(e.expression)) return [e.expression.text, e.name.text]
    return [null, e.name.text]
  }
  if (ts.isIdentifier(e)) return [e.text, null]
  return [null, null]
}

function transform(file) {
  const src = fs.readFileSync(file, 'utf8')
  const sf = ts.createSourceFile(
    file,
    src,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS
  )
  const edits = []
  const notes = []
  const typeImports = new Set()
  const asyncified = new Set()
  const viSites = []
  const useVi = (n) => viSites.push(n)
  // A merge that kept main's imports can leave the branch's bare `mocked(` calls with no import.
  const declaresMocked = (n) =>
    ((ts.isImportSpecifier(n) ||
      ts.isNamespaceImport(n) ||
      ts.isImportClause(n) ||
      ts.isVariableDeclaration(n) ||
      ts.isFunctionDeclaration(n) ||
      ts.isParameter(n)) &&
      n.name?.getText(sf) === 'mocked') ||
    ts.forEachChild(n, declaresMocked)
  let mockedLocal = declaresMocked(sf) ? null : 'mocked'
  const vitestDecls = []

  const edit = (start, end, text) => edits.push({ start, end, text })
  const lineEnd = (n) =>
    src[n.getEnd()] === '\n' ? n.getEnd() + 1 : n.getEnd()

  const docblock = src.match(/^\/\*\*[\s\S]*?\*\/\n*/)?.[0]
  if (docblock && /^\s*\* @group\b/m.test(docblock)) {
    const kept = docblock.replace(/^\s*\* @group\b.*\n/gm, '')
    edit(0, docblock.length, /^\/\*\*\s*\*\/\n*$/.test(kept) ? '' : kept)
  }
  const where = (n) => {
    const { line } = sf.getLineAndCharacterOfPosition(n.getStart(sf))
    return `${file}:${line + 1}`
  }

  // Which function may become async for an await at node n? Returns fn or null.
  function asyncHost(n) {
    let p = n.parent
    while (p && !isFn(p)) p = p.parent
    if (!p) return 'top' // top-level await in an ESM test file
    if (isAsync(p)) return p
    const call = p.parent
    if (call && ts.isCallExpression(call) && call.arguments.includes(p)) {
      const [obj, member] = calleeName(call)
      const isMockFactory =
        (obj === 'jest' || obj === 'vi') &&
        (member === 'mock' || member === 'doMock') &&
        call.arguments[1] === p
      const isCallback = CALLBACK_HOSTS.has(obj)
      if (isMockFactory || isCallback) return p
    }
    return null
  }
  function makeAsync(fn) {
    if (fn === 'top' || isAsync(fn) || asyncified.has(fn)) return
    asyncified.add(fn)
    edit(fn.getStart(sf), fn.getStart(sf), 'async ')
  }
  function needsParens(call) {
    const p = call.parent
    return (
      ts.isPropertyAccessExpression(p) ||
      ts.isElementAccessExpression(p) ||
      (ts.isCallExpression(p) && p.expression === call)
    )
  }

  function declaredNames(stmts) {
    const names = new Set()
    for (const st of stmts) {
      if (ts.isVariableStatement(st))
        st.declarationList.declarations.forEach((d) => bindNames(d.name, names))
      else if (
        (ts.isFunctionDeclaration(st) || ts.isClassDeclaration(st)) &&
        st.name
      )
        names.add(st.name.text)
    }
    return names
  }
  const hasDefaultKey = (obj) =>
    obj.properties.some(
      (p) =>
        p.name &&
        ts.isIdentifier(p.name) &&
        (p.name.text === 'default' || p.name.text === '__esModule')
    ) ||
    obj.properties.some(
      (p) =>
        p.name &&
        ts.isStringLiteral(p.name) &&
        (p.name.text === 'default' || p.name.text === '__esModule')
    )
  const unparen = (e) => {
    while (ts.isParenthesizedExpression(e)) e = e.expression
    return e
  }

  const isJestCall = (e, members) => {
    e = unparen(e)
    if (!ts.isCallExpression(e)) return false
    const [obj, member] = calleeName(e)
    return obj === 'jest' && members.includes(member)
  }
  // jest.requireActual/requireMock hand back a real module, which carries its own default export.
  const isModuleExpr = (e) => {
    e = unparen(e)
    if (ts.isAwaitExpression(e)) e = unparen(e.expression)
    return isJestCall(e, ['requireActual', 'requireMock'])
  }
  // A jest.fn() call, possibly chained (jest.fn().mockReturnValue(...)), a function, a class or a literal.
  function isNonObjectValue(e) {
    e = unparen(e)
    if (
      ts.isArrowFunction(e) ||
      ts.isFunctionExpression(e) ||
      ts.isClassExpression(e)
    )
      return true
    if (
      ts.isStringLiteral(e) ||
      ts.isNoSubstitutionTemplateLiteral(e) ||
      ts.isTemplateExpression(e) ||
      ts.isNumericLiteral(e)
    )
      return true
    if (
      e.kind === ts.SyntaxKind.TrueKeyword ||
      e.kind === ts.SyntaxKind.FalseKeyword
    )
      return true
    let root = e
    while (
      ts.isCallExpression(root) &&
      ts.isPropertyAccessExpression(root.expression) &&
      ts.isCallExpression(root.expression.expression)
    ) {
      root = root.expression.expression
    }
    return isJestCall(root, ['fn'])
  }

  // ts-jest compiled `import x from 'm'` to __importDefault(require('m')).default, so a factory object
  // without __esModule was its own default export. vitest needs an explicit `default` key.
  function convertDoNotFake(call) {
    const opts = call.arguments[0]
    if (!opts || !ts.isObjectLiteralExpression(opts)) return
    const prop = opts.properties.find(
      (p) =>
        ts.isPropertyAssignment(p) &&
        ts.isIdentifier(p.name) &&
        p.name.text === 'doNotFake'
    )
    if (!prop) return
    const list = prop.initializer
    if (
      !ts.isArrayLiteralExpression(list) ||
      !list.elements.every((e) => ts.isStringLiteral(e))
    ) {
      notes.push(
        `${where(prop)} doNotFake is not a literal string list; left as is`
      )
      return
    }
    const skip = new Set(list.elements.map((e) => e.text))
    const toFake = NODE_FAKEABLE.filter((name) => !skip.has(name))
    edit(
      prop.getStart(sf),
      prop.getEnd(),
      `toFake: [${toFake.map((name) => `'${name}'`).join(', ')}]`
    )
  }

  function wrapFactoryDefault(call, factory) {
    if (
      ts.isStringLiteral(call.arguments[0]) &&
      lacksDefaultExport(
        path.dirname(path.resolve(file)),
        call.arguments[0].text
      )
    )
      return
    if (!isFn(factory))
      return notes.push(
        `${where(call)} jest.mock factory is not an inline function; default left as is`
      )
    if (new RegExp(`\\b${MOD}\\b`).test(factory.getText(sf)))
      return notes.push(
        `${where(call)} factory already uses the name ${MOD}; default left as is`
      )
    const body = factory.body
    if (!ts.isBlock(body)) {
      const obj = unparen(body)
      if (isModuleExpr(obj)) return
      if (isNonObjectValue(obj)) {
        edit(body.getStart(sf), body.getStart(sf), '({ default: ')
        edit(body.getEnd(), body.getEnd(), ' })')
        return
      }
      if (!ts.isObjectLiteralExpression(obj))
        return notes.push(
          `${where(call)} jest.mock factory returns ${ts.SyntaxKind[obj.kind]}, not an object literal; default left as is`
        )
      if (hasDefaultKey(obj)) return
      edit(body.getStart(sf), obj.getStart(sf), `{ const ${MOD} = `)
      edit(
        obj.getEnd(),
        body.getEnd(),
        `\nreturn { ...${MOD}, default: ${MOD} } }`
      )
      return
    }
    const returns = []
    const find = (x) => {
      if (isFn(x) || ts.isClassLike(x)) return
      if (ts.isReturnStatement(x)) returns.push(x)
      ts.forEachChild(x, find)
    }
    ts.forEachChild(body, find)
    if (!returns.length)
      return notes.push(
        `${where(call)} jest.mock factory has no return; left as is`
      )
    if (returns.every((r) => r.expression && isModuleExpr(r.expression))) return
    for (const r of returns) {
      const obj = r.expression && unparen(r.expression)
      if (!obj || !ts.isObjectLiteralExpression(obj))
        return notes.push(
          `${where(r)} jest.mock factory returns ${obj ? ts.SyntaxKind[obj.kind] : 'nothing'}, not an object literal; default left as is`
        )
      if (!ts.isBlock(r.parent))
        return notes.push(
          `${where(r)} jest.mock factory return is not in a block; default left as is`
        )
    }
    for (const r of returns) {
      const obj = unparen(r.expression)
      if (hasDefaultKey(obj)) continue
      edit(r.getStart(sf), obj.getStart(sf), `const ${MOD} = `)
      edit(r.getEnd(), r.getEnd(), `\nreturn { ...${MOD}, default: ${MOD} }`)
    }
  }

  const setupFactoryMocks = setupFactoryMocksFor(file)
  const dropsBareMock = (call) =>
    call.arguments.length === 1 &&
    ts.isStringLiteral(call.arguments[0]) &&
    ts.isExpressionStatement(call.parent) &&
    setupFactoryMocks.has(
      resolveSpec(path.dirname(path.resolve(file)), call.arguments[0].text)
    )

  const usesOwnThis = (fn) => {
    let found = false
    const find = (x) => {
      if (found || (isFn(x) && !ts.isArrowFunction(x)) || ts.isClassLike(x))
        return
      if (
        x.kind === ts.SyntaxKind.ThisKeyword ||
        x.kind === ts.SyntaxKind.SuperKeyword ||
        (ts.isIdentifier(x) && x.text === 'arguments') ||
        ts.isMetaProperty(x)
      )
        found = true
      else ts.forEachChild(x, find)
    }
    ts.forEachChild(fn, find)
    return found
  }
  function constructableMocks(factory) {
    const walk = (x) => {
      if (isFn(x) || ts.isClassLike(x)) return
      if (
        ts.isPropertyAssignment(x) &&
        (ts.isIdentifier(x.name) || ts.isStringLiteral(x.name)) &&
        /^([A-Z]|default$)/.test(x.name.text)
      ) {
        const init = unparen(x.initializer)
        const arrow =
          isJestCall(init, ['fn']) &&
          init.arguments.length === 1 &&
          unparen(init.arguments[0])
        if (arrow && ts.isArrowFunction(arrow)) {
          const head = src.slice(arrow.getStart(sf), arrow.body.getStart(sf))
          if (usesOwnThis(arrow))
            notes.push(
              `${where(arrow)} jest.fn(arrow) under ${x.name.text} uses this/arguments; left as an arrow`
            )
          else if (/\bjest\b/.test(head))
            notes.push(
              `${where(arrow)} jest.fn(arrow) under ${x.name.text} has jest in its parameters; left as an arrow`
            )
          else {
            const asyncKw = isAsync(arrow) ? 'async ' : ''
            const typeParams = arrow.typeParameters
              ? `<${arrow.typeParameters.map((t) => t.getText(sf)).join(', ')}>`
              : ''
            const params = arrow.parameters.map((p) => p.getText(sf)).join(', ')
            const ret = arrow.type ? `: ${arrow.type.getText(sf)}` : ''
            const fnHead = `${asyncKw}function ${typeParams}(${params})${ret} `
            if (ts.isBlock(arrow.body)) {
              edit(arrow.getStart(sf), arrow.body.getStart(sf), fnHead)
            } else {
              edit(
                arrow.getStart(sf),
                arrow.body.getStart(sf),
                `${fnHead}{ return `
              )
              edit(arrow.body.getEnd(), arrow.body.getEnd(), ' }')
            }
          }
        }
      }
      ts.forEachChild(x, walk)
    }
    if (isFn(factory)) ts.forEachChild(factory.body, walk)
  }

  // Returns true when the isolateModules statement was rewritten (its require() calls then rewrite in visit).
  const isolatedRequires = new Set()
  function convertIsolateModules(call) {
    const stmt = call.parent
    const cb = call.arguments[0]
    if (
      !ts.isExpressionStatement(stmt) ||
      call.arguments.length !== 1 ||
      !cb ||
      !(ts.isArrowFunction(cb) || ts.isFunctionExpression(cb)) ||
      !ts.isBlock(cb.body) ||
      !cb.body.statements.length
    ) {
      notes.push(
        `${where(call)} jest.isolateModules in an unexpected form; left as is`
      )
      return false
    }
    const host = asyncHost(stmt)
    if (!host || host === 'top') {
      notes.push(
        `${where(call)} jest.isolateModules in a sync function that is not a test/hook/describe callback; left as is`
      )
      return false
    }
    const hostStmts = ts.isBlock(stmt.parent) ? stmt.parent.statements : null
    if (!hostStmts) {
      notes.push(
        `${where(call)} jest.isolateModules not directly in a block; left as is`
      )
      return false
    }
    const inner = declaredNames(cb.body.statements)
    const outer = declaredNames(hostStmts.filter((s) => s !== stmt))
    const clash = [...inner].filter((x) => outer.has(x))
    if (clash.length) {
      notes.push(
        `${where(call)} jest.isolateModules body declares ${clash.join(', ')}, which the host scope also declares; left as is`
      )
      return false
    }
    const reqs = []
    const find = (x) => {
      if (
        ts.isCallExpression(x) &&
        ts.isIdentifier(x.expression) &&
        x.expression.text === 'require'
      )
        reqs.push(x)
      ts.forEachChild(x, find)
    }
    find(cb.body)
    for (const r of reqs) {
      let p = r.parent
      while (p && p !== cb && !isFn(p)) p = p.parent
      if (p !== cb) {
        notes.push(
          `${where(r)} require() in a nested function inside isolateModules; left as is`
        )
        return false
      }
    }
    makeAsync(host)
    useVi(stmt)
    const first = cb.body.statements[0]
    const last = cb.body.statements[cb.body.statements.length - 1]
    edit(stmt.getStart(sf), first.getStart(sf), 'vi.resetModules()\n')
    edit(last.getEnd(), stmt.getEnd(), '')
    reqs.forEach((r) => isolatedRequires.add(r))
    return true
  }

  function typedMock(call, member) {
    const t = call.arguments[0]
    if (
      (member !== 'mock' && member !== 'doMock') ||
      !t ||
      !(ts.isStringLiteral(t) || ts.isNoSubstitutionTemplateLiteral(t))
    )
      return
    edit(t.getStart(sf), t.getStart(sf), 'import(')
    edit(t.getEnd(), t.getEnd(), ')')
  }

  const scopeBinds = (scope, name) => {
    const out = new Set()
    if (
      ts.isSourceFile(scope) ||
      ts.isBlock(scope) ||
      ts.isModuleBlock(scope)
    ) {
      declaredNames(scope.statements).forEach((x) => out.add(x))
      for (const st of scope.statements) {
        if (ts.isEnumDeclaration(st)) out.add(st.name.text)
        const ic =
          ts.isImportDeclaration(st) &&
          !['vitest', '@jest/globals'].includes(st.moduleSpecifier.text) &&
          st.importClause
        if (!ic) continue
        if (ic.name) out.add(ic.name.text)
        const nb = ic.namedBindings
        if (nb && ts.isNamespaceImport(nb)) out.add(nb.name.text)
        if (nb && ts.isNamedImports(nb))
          nb.elements.forEach((e) => out.add(e.name.text))
      }
    } else if (ts.isCaseBlock(scope)) {
      declaredNames(scope.clauses.flatMap((c) => [...c.statements])).forEach(
        (x) => out.add(x)
      )
    } else if (ts.isFunctionLike(scope)) {
      scope.parameters.forEach((p) => bindNames(p.name, out))
      if (ts.isFunctionExpression(scope) && scope.name) out.add(scope.name.text)
    } else if (
      (ts.isForStatement(scope) ||
        ts.isForInStatement(scope) ||
        ts.isForOfStatement(scope)) &&
      scope.initializer &&
      ts.isVariableDeclarationList(scope.initializer)
    ) {
      scope.initializer.declarations.forEach((d) => bindNames(d.name, out))
    } else if (ts.isCatchClause(scope) && scope.variableDeclaration) {
      bindNames(scope.variableDeclaration.name, out)
    }
    return out.has(name)
  }
  const isShadowed = (id) => {
    for (let p = id.parent; p; p = p.parent)
      if (scopeBinds(p, id.text)) return true
    return false
  }
  const isNonReference = (id) => {
    const p = id.parent
    return (
      (ts.isPropertyAccessExpression(p) && p.name === id) ||
      (ts.isQualifiedName(p) && p.right === id) ||
      (ts.isPropertyAssignment(p) && p.name === id) ||
      ((ts.isPropertyDeclaration(p) ||
        ts.isPropertySignature(p) ||
        ts.isMethodDeclaration(p) ||
        ts.isMethodSignature(p) ||
        ts.isGetAccessorDeclaration(p) ||
        ts.isSetAccessorDeclaration(p) ||
        ts.isEnumMember(p) ||
        ts.isVariableDeclaration(p) ||
        ts.isParameter(p) ||
        ts.isFunctionDeclaration(p) ||
        ts.isFunctionExpression(p) ||
        ts.isClassDeclaration(p) ||
        ts.isClassExpression(p) ||
        ts.isTypeAliasDeclaration(p) ||
        ts.isInterfaceDeclaration(p)) &&
        p.name === id) ||
      (ts.isBindingElement(p) && (p.name === id || p.propertyName === id)) ||
      ts.isImportSpecifier(p) ||
      ts.isImportClause(p) ||
      ts.isNamespaceImport(p) ||
      (ts.isExportSpecifier(p) &&
        (p.parent.parent.moduleSpecifier ||
          (p.propertyName ?? p.name) !== id)) ||
      ts.isLabeledStatement(p) ||
      ts.isBreakOrContinueStatement(p)
    )
  }

  function visit(n) {
    if (ts.isImportDeclaration(n) && ts.isStringLiteral(n.moduleSpecifier)) {
      const mod = n.moduleSpecifier.text
      if (mod === 'vitest') vitestDecls.push(n)
      if (mod === 'jest-mock') {
        const named = n.importClause?.namedBindings
        const els = named && ts.isNamedImports(named) ? named.elements : []
        const others = els.filter(
          (e) => (e.propertyName ?? e.name).text !== 'mocked'
        )
        const m = els.find((e) => (e.propertyName ?? e.name).text === 'mocked')
        if (m) mockedLocal = m.name.text
        if (others.length)
          notes.push(
            `${where(n)} jest-mock import has other names: ${others.map((e) => e.name.text).join(', ')}`
          )
        edit(n.getStart(sf), lineEnd(n), '')
        useVi(n)
        return
      }
      if (mod === '@jest/globals') {
        vitestDecls.push(n)
        return
      }
    }

    if (
      ts.isTypeReferenceNode(n) &&
      ts.isQualifiedName(n.typeName) &&
      ts.isIdentifier(n.typeName.left) &&
      n.typeName.left.text === 'jest'
    ) {
      const t = n.typeName.right.text
      if (TYPE_MAP[t]) {
        typeImports.add(TYPE_MAP[t])
        edit(n.typeName.getStart(sf), n.typeName.getEnd(), TYPE_MAP[t])
        const args = n.typeArguments
        if (
          args?.length === 2 &&
          ['Mock', 'MockInstance', 'SpyInstance'].includes(t)
        ) {
          edit(
            args[0].getStart(sf),
            args[1].getEnd(),
            `(...args: ${args[1].getText(sf)}) => ${args[0].getText(sf)}`
          )
        }
      } else {
        notes.push(`${where(n)} unmapped type jest.${t}`)
      }
    }

    if (mockedLocal && ts.isIdentifier(n) && n.text === mockedLocal) {
      const p = n.parent
      const isName =
        (ts.isPropertyAccessExpression(p) && p.name === n) ||
        ts.isImportSpecifier(p) ||
        (ts.isPropertyAssignment(p) && p.name === n)
      if (!isName) {
        edit(n.getStart(sf), n.getEnd(), 'vi.mocked')
        useVi(n)
      }
    }

    if (
      ts.isCallExpression(n) &&
      ts.isIdentifier(n.expression) &&
      n.expression.text === 'require'
    ) {
      if (isolatedRequires.has(n)) {
        const args = n.arguments.map((a) => a.getText(sf)).join(', ')
        edit(
          n.getStart(sf),
          n.getEnd(),
          needsParens(n) ? `(await import(${args}))` : `await import(${args})`
        )
        return
      }
      notes.push(`${where(n)} require() left as is`)
    }

    if (
      ts.isPropertyAccessExpression(n) &&
      ts.isIdentifier(n.expression) &&
      n.expression.text === 'jest' &&
      !ts.isQualifiedName(n.parent)
    ) {
      const member = n.name.text
      const call =
        ts.isCallExpression(n.parent) && n.parent.expression === n
          ? n.parent
          : null
      if (member === 'isolateModules' && call) {
        convertIsolateModules(call) // notes the site itself when it refuses
      } else if (UNHANDLED_MEMBERS.has(member)) {
        notes.push(`${where(n)} jest.${member} left as is`)
      } else if (
        (member === 'requireActual' || member === 'requireMock') &&
        call
      ) {
        const host = asyncHost(call)
        if (!host) {
          notes.push(
            `${where(n)} jest.${member} in a sync function that is not a mock factory or test/hook callback; left as is`
          )
        } else {
          makeAsync(host)
          if (member === 'requireActual') useVi(call)
          const typeArgs = call.typeArguments
            ? `<${call.typeArguments.map((t) => t.getText(sf)).join(', ')}>`
            : ''
          const args = call.arguments.map((a) => a.getText(sf)).join(', ')
          const inner =
            member === 'requireActual'
              ? `await vi.importActual${typeArgs}(${args})`
              : `await import(${args})`
          edit(
            call.getStart(sf),
            call.getEnd(),
            needsParens(call) ? `(${inner})` : inner
          )
          return // arguments were copied verbatim
        }
      } else {
        if (member === 'mock' && call && dropsBareMock(call)) {
          const stmt = call.parent
          edit(stmt.getStart(sf), lineEnd(stmt), '')
          return
        }
        useVi(n)
        edit(n.expression.getStart(sf), n.expression.getEnd(), 'vi')
        if (call) typedMock(call, member)
        const target = call?.arguments[0]
        if (
          member === 'mock' &&
          target &&
          ts.isStringLiteral(target) &&
          /models\/(User|Volunteer)\/queries$/.test(target.text)
        ) {
          notes.push(
            `${where(call)} mocks ${target.text}; if the code under test imports the model's index, mock the index instead`
          )
        }
        if (member === 'useFakeTimers' && call) convertDoNotFake(call)
        if (
          (member === 'mock' || member === 'doMock') &&
          call &&
          call.arguments[1]
        ) {
          wrapFactoryDefault(call, call.arguments[1])
          constructableMocks(call.arguments[1])
        }
      }
    }

    if (
      ts.isPropertyAccessExpression(n) &&
      ts.isIdentifier(n.expression) &&
      n.expression.text === 'vi' &&
      ts.isCallExpression(n.parent) &&
      n.parent.expression === n &&
      !isShadowed(n.expression)
    )
      typedMock(n.parent, n.name.text)

    if (
      ts.isCallExpression(n) &&
      ts.isPropertyAccessExpression(n.expression) &&
      ['mockImplementation', 'mockImplementationOnce'].includes(
        n.expression.name.text
      ) &&
      n.arguments.length === 0
    ) {
      const close = n.getEnd() - 1
      edit(close, close, '() => undefined')
    }

    // Vitest has no %p, so a .each title would print it as is.
    if (
      ts.isCallExpression(n) &&
      ts.isCallExpression(n.expression) &&
      ts.isPropertyAccessExpression(n.expression.expression) &&
      n.expression.expression.name.text === 'each'
    ) {
      const title = n.arguments[0]
      if (
        title &&
        (ts.isStringLiteral(title) ||
          ts.isNoSubstitutionTemplateLiteral(title)) &&
        title.text.includes('%p')
      )
        edit(
          title.getStart(sf),
          title.getEnd(),
          title.getText(sf).replace(/%p/g, '%o')
        )
    }

    if (
      ts.isCallExpression(n) &&
      ts.isPropertyAccessExpression(n.expression) &&
      ['toThrow', 'toThrowError'].includes(n.expression.name.text) &&
      n.arguments.length === 1 &&
      ts.isNewExpression(n.arguments[0])
    ) {
      const ne = n.arguments[0]
      const args = ne.arguments ?? []
      const msg = args[0]
      if (
        args.length !== 1 ||
        ts.isObjectLiteralExpression(msg) ||
        ts.isArrayLiteralExpression(msg) ||
        ts.isSpreadElement(msg)
      ) {
        notes.push(
          `${where(ne)} toThrow(new ${ne.expression.getText(sf)}(...)) without a single message argument; left as is`
        )
      } else {
        edit(
          ne.getStart(sf),
          msg.getStart(sf),
          `expect.objectContaining({ constructor: ${ne.expression.getText(sf)}, message: `
        )
        edit(msg.getEnd(), ne.getEnd(), ' })')
      }
    }
    ts.forEachChild(n, visit)
  }
  visit(sf)

  const freeUses = new Set()
  const collectUses = (n) => {
    if (
      ts.isIdentifier(n) &&
      VITEST_VALUES.includes(n.text) &&
      !isNonReference(n) &&
      !isShadowed(n)
    )
      freeUses.add(n.text)
    ts.forEachChild(n, collectUses)
  }
  collectUses(sf)
  const namedOf = (d) => {
    const nb = d.importClause?.namedBindings
    return nb && ts.isNamedImports(nb) ? nb.elements : []
  }
  const importsVi = vitestDecls.some(
    (d) =>
      d.moduleSpecifier.text === 'vitest' &&
      namedOf(d).some((e) => !e.propertyName && e.name.text === 'vi')
  )
  const viShadowed = (n) => {
    for (let p = n.parent; p; p = p.parent) if (scopeBinds(p, 'vi')) return true
    return false
  }
  if (viSites.length) {
    if (importsVi || viSites.some((n) => !viShadowed(n))) freeUses.add('vi')
    if (!importsVi && viSites.some(viShadowed))
      notes.push(
        `${where(viSites.find(viShadowed))} a local binding named vi shadows the vitest import; import it by hand`
      )
  }

  const unsupportedForm = vitestDecls.find((d) => {
    const nb = d.importClause?.namedBindings
    return (
      !d.importClause || d.importClause.name || !nb || !ts.isNamedImports(nb)
    )
  })
  const jestOnlyNames = (d) =>
    d.moduleSpecifier.text === '@jest/globals'
      ? namedOf(d).filter((e) => {
          const imported = (e.propertyName ?? e.name).text
          return !(
            VITEST_VALUES.includes(imported) ||
            Object.hasOwn(TYPE_MAP, imported) ||
            (imported === 'jest' && !e.propertyName)
          )
        })
      : []
  const noVitestEquivalent = unsupportedForm
    ? []
    : vitestDecls.filter((d) => jestOnlyNames(d).length)
  if (unsupportedForm) {
    notes.push(
      `${where(unsupportedForm)} unhandled vitest import form; left as is`
    )
  } else if (noVitestEquivalent.length) {
    for (const d of noVitestEquivalent)
      notes.push(
        `${where(d)} @jest/globals import has names vitest does not export: ${jestOnlyNames(
          d
        )
          .map((e) => e.getText(sf))
          .join(', ')}; left as is`
      )
  } else {
    const existing = []
    for (const d of vitestDecls) {
      for (const e of namedOf(d)) {
        const typeOnly = d.importClause.isTypeOnly || e.isTypeOnly
        const jestAlias =
          d.moduleSpecifier.text === '@jest/globals' &&
          !e.propertyName &&
          e.name.text === 'jest'
        // A type-only jest import only names the jest.X types the codemod rewrites.
        if (jestAlias && typeOnly) continue
        const local = jestAlias ? 'vi' : e.name.text
        const text = jestAlias
          ? 'vi'
          : typeOnly && !e.isTypeOnly
            ? `type ${e.getText(sf)}`
            : e.getText(sf)
        existing.push({
          decl: d,
          jestAlias,
          local,
          text,
          alias: !typeOnly && !!e.propertyName,
          counted:
            !typeOnly && !e.propertyName && VITEST_VALUES.includes(local),
        })
      }
    }
    // `test as it` binds `it` to the import, so a use of `it` needs no new name.
    existing.forEach((x) => x.alias && freeUses.delete(x.local))
    const others = []
    const have = new Set()
    for (const x of existing) {
      if (have.has(x.local)) continue
      have.add(x.local)
      if (!x.counted) others.push(x)
    }
    const final = [
      ...VITEST_VALUES.filter((v) => freeUses.has(v)).map((v) => ({
        local: v,
        text: v,
      })),
      ...others,
      ...[...typeImports]
        .sort()
        .filter((t) => !have.has(t))
        .map((t) => ({ local: t, text: `type ${t}` })),
    ]
    const removeDecl = (d) => {
      let start = d.getStart(sf)
      // Take the comment lines directly above, such as an eslint-disable for the import.
      for (const r of (
        ts.getLeadingCommentRanges(src, d.pos) ?? []
      ).reverse()) {
        if (/\n\s*\n/.test(src.slice(r.end, start))) break
        start = r.pos
      }
      edit(start, lineEnd(d), '')
    }
    if (!vitestDecls.length) {
      if (final.length) {
        // after a leading docblock so it stays first
        const first = sf.statements[0]
        const pos = first ? first.getStart(sf) : 0
        edit(
          pos,
          pos,
          `import { ${final.map((x) => x.text).join(', ')} } from 'vitest'\n`
        )
      }
    } else if (!final.length) {
      vitestDecls.forEach((d) => edit(d.getStart(sf), lineEnd(d), ''))
    } else {
      const [head, ...rest] = vitestDecls
      const headEls = namedOf(head)
      // Rewriting a commented import would drop its comments, so edit it in place.
      const keepInPlace =
        headEls.length > 0 &&
        !head.importClause.isTypeOnly &&
        /\/\/|\/\*/.test(head.getText(sf))
      if (keepInPlace) {
        const headLocals = new Set(
          existing.filter((x) => x.decl === head).map((x) => x.local)
        )
        if (head.moduleSpecifier.text !== 'vitest')
          edit(
            head.moduleSpecifier.getStart(sf),
            head.moduleSpecifier.getEnd(),
            `'vitest'`
          )
        for (const e of headEls)
          if (
            head.moduleSpecifier.text === '@jest/globals' &&
            !e.propertyName &&
            !e.isTypeOnly &&
            e.name.text === 'jest'
          )
            edit(e.getStart(sf), e.getEnd(), 'vi')
        const missing = final.filter((x) => !headLocals.has(x.local))
        if (missing.length) {
          const end = headEls[headEls.length - 1].getEnd()
          edit(end, end, `, ${missing.map((x) => x.text).join(', ')}`)
        }
        rest.forEach(removeDecl)
      } else {
        const finalText = final.map((x) => x.text).join(',')
        const unchanged =
          !rest.length &&
          head.moduleSpecifier.text === 'vitest' &&
          existing.map((x) => x.text).join(',') === finalText
        if (!unchanged) {
          edit(
            head.getStart(sf),
            head.getEnd(),
            `import { ${final.map((x) => x.text).join(', ')} } from 'vitest'`
          )
          rest.forEach(removeDecl)
        }
      }
    }
  }

  edits.sort((a, b) => b.start - a.start || b.end - a.end)
  let out = src
  let lastStart = Infinity
  for (const e of edits) {
    if (e.end > lastStart)
      throw new Error(`overlapping edits in ${file} at ${e.start}`)
    out = out.slice(0, e.start) + e.text + out.slice(e.end)
    lastStart = e.start
  }
  if (out !== src) fs.writeFileSync(file, out)
  return { file, edits: edits.length, notes, changed: out !== src }
}

let unhandled = 0
const changed = []
for (const f of process.argv.slice(2)) {
  const r = transform(f)
  if (r.changed) changed.push(f)
  console.log(`${r.file}: ${r.edits} edits`)
  for (const note of r.notes) {
    unhandled++
    console.error(`  UNHANDLED ${note}`)
  }
}
if (unhandled) console.error(`${unhandled} site(s) need a hand fix`)
// Format only the files this run changed, so a re-run over converted files is a no-op.
if (changed.length) {
  execFileSync(
    path.join(process.cwd(), 'node_modules/.bin/prettier'),
    ['--write', ...changed],
    { stdio: ['ignore', 'ignore', 'inherit'] }
  )
  console.log(`prettier: formatted ${changed.length} file(s)`)
}

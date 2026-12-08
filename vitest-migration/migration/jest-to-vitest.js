#!/usr/bin/env node
// Spike codemod: rewrites subway's Jest tests to the target Vitest design, in place,
// on the TypeScript AST. What it decides statically:
//   - explicit imports from 'vitest' (no globals)
//   - typed module mocks: vi.mock(import('x'), factory), factories in the real
//     module's shape, importOriginal for partial mocks
//   - no per-file resetAllMocks/clearAllMocks/restoreAllMocks in hooks (config does it);
//     KEEP_RESETS=1 keeps them (as vi.*), for a run that leaves mock lifecycle to a later change
//   - mocked() -> vi.mocked(), jest.* -> vi.*, jest types -> vitest types
// Everything else is reported under "hand:" and left as is.
// Usage: node jest-to-vitest.js <repo-root> <file>...
const fs = require('fs')
const path = require('path')

const [root, ...files] = process.argv.slice(2)
const ts = require(path.join(root, 'node_modules/typescript'))
const stats = {}
const hand = []
const bump = (k) => (stats[k] = (stats[k] || 0) + 1)

const parse = (f, text = fs.readFileSync(f, 'utf8')) =>
  ts.createSourceFile(f, text, ts.ScriptTarget.Latest, true, f.endsWith('.js') ? ts.ScriptKind.JS : ts.ScriptKind.TS)
const walk = (d, out = []) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name)
    if (e.isDirectory()) { if (e.name !== 'node_modules') walk(p, out) }
    else if (/\.ts$/.test(e.name) && !e.name.endsWith('.d.ts')) out.push(p)
  }
  return out
}
const resolveRel = (from, spec) => {
  const base = path.resolve(path.dirname(from), spec)
  for (const c of [base + '.ts', base + '.js', path.join(base, 'index.ts')]) if (fs.existsSync(c)) return c
  return null
}
const keyOf = (from, spec) => (spec.startsWith('.') ? resolveRel(from, spec) || spec : spec)

// How the app's own code imports each module; that decides a factory's shape.
const usage = new Map()
for (const f of walk(path.join(root, 'server')).filter((f) => !f.includes('/server/tests/'))) {
  for (const st of parse(f).statements) {
    if (!ts.isImportDeclaration(st) || st.importClause?.isTypeOnly) continue
    const k = keyOf(f, st.moduleSpecifier.text)
    const u = usage.get(k) || { default: 0, star: 0, named: 0 }
    const ic = st.importClause
    if (ic?.name) u.default++
    if (ic?.namedBindings && ts.isNamespaceImport(ic.namedBindings)) u.star++
    if (ic?.namedBindings && ts.isNamedImports(ic.namedBindings) && ic.namedBindings.elements.some((e) => !e.isTypeOnly)) u.named++
    usage.set(k, u)
  }
}

const VITEST_VALUES = ['describe', 'test', 'it', 'expect', 'beforeEach', 'afterEach', 'beforeAll', 'afterAll', 'vi']
const HOOKS = new Set(['beforeEach', 'afterEach', 'beforeAll', 'afterAll'])
const RESETS = new Set(['resetAllMocks', 'clearAllMocks', 'restoreAllMocks'])
const typeRenames = { Mock: 'Mock', MockedFunction: 'MockedFunction', SpyInstance: 'MockInstance', Mocked: 'Mocked', MockedClass: 'MockedClass' }

const isJest = (n) => ts.isIdentifier(n) && n.text === 'jest'
const isJestCall = (n, name) =>
  ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression) && isJest(n.expression.expression) && n.expression.name.text === name
const unparen = (e) => { while (e && ts.isParenthesizedExpression(e)) e = e.expression; return e }
// Parenthesize an await only where something binds tighter after it (x.y, x[0], x()).
const wrap = (node, expr) => {
  const p = node.parent
  const tight = (ts.isPropertyAccessExpression(p) || ts.isElementAccessExpression(p) || ts.isCallExpression(p)) && p.expression === node
  return tight ? `(${expr})` : expr
}
const hookCallOf = (fn) => {
  const call = fn.parent
  return call && ts.isCallExpression(call) && ts.isIdentifier(call.expression) && HOOKS.has(call.expression.text) && call.arguments[0] === fn ? call : null
}
const lineOf = (sf, n) => sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1

for (const file of files) {
  const text = fs.readFileSync(file, 'utf8')
  const sf = parse(file, text)
  const rel = path.relative(root, file)
  const edits = []
  const typeImports = new Set()
  const removedStatements = new Set()
  const insertAsync = new Set()
  let mockedImported = false

  // Names the file declares at top level shadow the vitest ones.
  const declared = new Set()
  for (const st of sf.statements) {
    // vitest/@jest/globals imports get rebuilt from what the file actually uses
    if (ts.isImportDeclaration(st) && st.importClause && !['vitest', '@jest/globals'].includes(st.moduleSpecifier.text)) {
      if (st.importClause.name) declared.add(st.importClause.name.text)
      const nb = st.importClause.namedBindings
      if (nb && ts.isNamedImports(nb)) for (const e of nb.elements) declared.add(e.name.text)
      if (nb && ts.isNamespaceImport(nb)) declared.add(nb.name.text)
    }
    if ((ts.isFunctionDeclaration(st) || ts.isClassDeclaration(st)) && st.name) declared.add(st.name.text)
    if (ts.isVariableStatement(st)) for (const d of st.declarationList.declarations) if (ts.isIdentifier(d.name)) declared.add(d.name.text)
  }
  const used = new Set()
  const idUses = [] // free uses of vitest names, filtered later against removed code

  const rewriteFactory = (call, fn) => {
    const spec = call.arguments[0].text
    const key = keyOf(file, spec)
    const u = usage.get(key) || { default: 0, star: 0, named: 0 }
    let body = null
    let bare = false
    if (ts.isBlock(fn.body)) {
      const rets = fn.body.statements.filter(ts.isReturnStatement)
      if (rets.length === 1 && rets[0].expression) body = unparen(rets[0].expression)
    } else {
      body = unparen(fn.body)
      bare = !ts.isParenthesizedExpression(fn.body)
    }
    // () => jest.requireActual('other')  ->  () => import('other')
    if (body && isJestCall(body, 'requireActual') && ts.isStringLiteral(body.arguments[0]) && body.arguments[0].text !== spec) {
      edits.push([fn.getStart(sf), fn.getEnd(), `() => import(${body.arguments[0].getText(sf)})`])
      bump('factory -> () => import(other)')
      return true
    }
    const obj = body && ts.isObjectLiteralExpression(body) ? body : null
    if (obj) {
      for (const p of obj.properties) {
        if (p.name && p.name.getText(sf) === '__esModule') {
          let end = p.getEnd()
          if (text[end] === ',') end++
          edits.push([p.getFullStart(), end, ''])
          bump('__esModule dropped')
        }
      }
    }
    const hasDefault = obj && obj.properties.some((p) => p.name && p.name.getText(sf) === 'default')
    const defaultOnly = u.default > 0 && u.star === 0 && u.named === 0
    if (!hasDefault && u.default > 0) {
      if (defaultOnly && body) {
        // Same-position edits apply in push order, each landing before the last.
        edits.push([body.getStart(sf), body.getStart(sf), '{ default: '])
        if (bare) edits.push([body.getStart(sf), body.getStart(sf), '('])
        if (bare) edits.push([body.getEnd(), body.getEnd(), ')'])
        edits.push([body.getEnd(), body.getEnd(), ' }'])
        bump('factory -> { default }')
      } else {
        hand.push(`${rel}:${lineOf(sf, call)} mock('${spec}') imported as default ${u.default}x, star ${u.star}x, named ${u.named}x: write the real module's shape`)
        bump('hand: factory shape')
      }
    }
    return false
  }

  const visit = (node) => {
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
      const spec = node.moduleSpecifier.text
      const named = node.importClause?.namedBindings
      const names = named && ts.isNamedImports(named) ? named.elements.map((e) => e.name.text) : []
      if (spec === 'jest-mock') {
        if (names.length === 1 && names[0] === 'mocked') {
          mockedImported = true
          removedStatements.add(node)
          bump('jest-mock import removed')
          return
        }
        bump('hand: jest-mock import shape')
      }
      if (spec === '@jest/globals' || spec === 'vitest') {
        removedStatements.add(node)
        bump(`${spec} import merged`)
        return
      }
      return
    }
    if (ts.isTypeReferenceNode(node) && ts.isQualifiedName(node.typeName) && isJest(node.typeName.left)) {
      const to = typeRenames[node.typeName.right.text]
      if (to) { edits.push([node.typeName.getStart(sf), node.typeName.getEnd(), to]); typeImports.add(to); bump(`type jest.${node.typeName.right.text} -> ${to}`) }
      else { hand.push(`${rel}:${lineOf(sf, node)} type jest.${node.typeName.right.text}`); bump('hand: jest type') }
    }
    // Free uses of vitest's names (describe, test, expect, ...)
    if (ts.isIdentifier(node) && VITEST_VALUES.includes(node.text) && !declared.has(node.text)) {
      const p = node.parent
      const isName = (ts.isPropertyAccessExpression(p) && p.name === node) || (ts.isPropertyAssignment(p) && p.name === node) ||
        (ts.isVariableDeclaration(p) && p.name === node) || ts.isParameter(p) || (ts.isMethodDeclaration(p) && p.name === node) ||
        ts.isImportSpecifier(p) || ts.isQualifiedName(p) || (ts.isShorthandPropertyAssignment(p) && false)
      if (!isName) idUses.push(node)
    }
    if (mockedImported && ts.isCallExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === 'mocked') {
      edits.push([node.expression.getStart(sf), node.expression.getEnd(), 'vi.mocked'])
      used.add('vi')
      bump('mocked() -> vi.mocked()')
    }
    // Hook-level resets go: config sets mockReset, restoreMocks, and clearMocks is on by default.
    if (!process.env.KEEP_RESETS && ts.isExpressionStatement(node)) {
      const e = node.expression
      const resetCall = ts.isCallExpression(e) && ts.isPropertyAccessExpression(e.expression) &&
        (isJest(e.expression.expression) || (ts.isIdentifier(e.expression.expression) && e.expression.expression.text === 'vi')) &&
        RESETS.has(e.expression.name.text)
      if (resetCall) {
        let fn = node.parent && ts.isBlock(node.parent) ? node.parent.parent : null
        if (fn && (ts.isArrowFunction(fn) || ts.isFunctionExpression(fn)) && hookCallOf(fn)) {
          removedStatements.add(node)
          bump(`hook-level ${e.expression.name.text} removed`)
          return
        }
        bump(`${e.expression.name.text} kept (inside a test)`)
      }
      // beforeEach(jest.resetAllMocks) / afterEach(() => jest.clearAllMocks())
      if (ts.isCallExpression(e) && ts.isIdentifier(e.expression) && HOOKS.has(e.expression.text) && e.arguments.length === 1) {
        const a = e.arguments[0]
        const target = ts.isPropertyAccessExpression(a) ? a : (ts.isArrowFunction(a) && !ts.isBlock(a.body) && ts.isCallExpression(a.body) && ts.isPropertyAccessExpression(a.body.expression) ? a.body.expression : null)
        if (target && (isJest(target.expression) || target.expression.getText(sf) === 'vi') && RESETS.has(target.name.text)) {
          removedStatements.add(node)
          bump(`hook ${e.expression.text}(${target.name.text}) removed`)
          return
        }
      }
    }
    if (isJestCall(node, 'mock') && node.arguments[0] && ts.isStringLiteral(node.arguments[0])) {
      // vi.mock('x') -> vi.mock(import('x')): typed path and factory
      const a0 = node.arguments[0]
      edits.push([a0.getStart(sf), a0.getStart(sf), 'import('])
      edits.push([a0.getEnd(), a0.getEnd(), ')'])
      bump('vi.mock(import(...))')
      const fn = node.arguments[1]
      if (fn && (ts.isArrowFunction(fn) || ts.isFunctionExpression(fn)) && rewriteFactory(node, fn)) {
        edits.push([node.expression.expression.getStart(sf), node.expression.expression.getEnd(), 'vi'])
        used.add('vi')
        return
      }
    }
    if (isJestCall(node, 'requireActual') || isJestCall(node, 'requireMock')) {
      const target = node.arguments[0]
      const typeArgs = node.typeArguments ? `<${node.typeArguments.map((t) => t.getText(sf)).join(', ')}>` : ''
      let factory = null
      for (let p = node.parent; p; p = p.parent) {
        if (ts.isCallExpression(p) && isJestCall(p, 'mock') && p.arguments[1] && (ts.isArrowFunction(p.arguments[1]) || ts.isFunctionExpression(p.arguments[1]))) { factory = p; break }
      }
      if (isJestCall(node, 'requireActual') && factory && ts.isStringLiteral(target) && factory.arguments[0].text === target.text) {
        // typed vi.mock(import(...)) infers importOriginal's type
        edits.push([node.getStart(sf), node.getEnd(), wrap(node, 'await importOriginal()')])
        insertAsync.add(factory.arguments[1])
        bump('requireActual in factory -> importOriginal')
      } else {
        const to = isJestCall(node, 'requireActual') ? 'importActual' : 'importMock'
        const t = typeArgs || (ts.isStringLiteral(target) ? `<typeof import(${target.getText(sf)})>` : '')
        edits.push([node.getStart(sf), node.getEnd(), wrap(node, `await vi.${to}${t}(${node.arguments.map((a) => a.getText(sf)).join(', ')})`)])
        used.add('vi')
        let fn = null
        for (let p = node.parent; p; p = p.parent) if (ts.isArrowFunction(p) || ts.isFunctionExpression(p) || ts.isFunctionDeclaration(p) || ts.isMethodDeclaration(p)) { fn = p; break }
        if (fn) insertAsync.add(fn)
        bump(`requireActual/requireMock -> await vi.${to}`)
      }
      return
    }
    if (isJestCall(node, 'useFakeTimers') && node.arguments[0] && ts.isObjectLiteralExpression(node.arguments[0])) {
      for (const p of node.arguments[0].properties) if (p.name && p.name.getText(sf) === 'doNotFake') { edits.push([p.name.getStart(sf), p.name.getEnd(), 'toNotFake']); bump('doNotFake -> toNotFake') }
    }
    if (ts.isCallExpression(node) && ts.isCallExpression(node.expression) && ts.isPropertyAccessExpression(node.expression.expression) && node.expression.expression.name.text === 'each') {
      const title = node.arguments[0]
      if (title && (ts.isStringLiteral(title) || ts.isNoSubstitutionTemplateLiteral(title)) && title.text.includes('%p')) {
        edits.push([title.getStart(sf), title.getEnd(), title.getText(sf).replace(/%p/g, '%o')]); bump('.each %p -> %o')
      }
    }
    if (ts.isPropertyAccessExpression(node) && isJest(node.expression)) {
      const name = node.name.text
      if (name === 'isolateModules' || name === 'isolateModulesAsync') { hand.push(`${rel}:${lineOf(sf, node)} jest.${name}: give the module a reset seam`); bump('hand: isolateModules') }
      else { edits.push([node.expression.getStart(sf), node.expression.getEnd(), 'vi']); used.add('vi'); bump(`jest.${name}`) }
    }
    ts.forEachChild(node, visit)
  }
  visit(sf)

  for (const fn of insertAsync) {
    const isAsync = (ts.getModifiers(fn) || []).some((m) => m.kind === ts.SyntaxKind.AsyncKeyword)
    const usesImportOriginal = edits.some(([s, , r]) => r.includes('importOriginal') && s >= fn.getStart(sf) && s <= fn.getEnd())
    if (usesImportOriginal && ts.isArrowFunction(fn) && fn.parameters.length === 0) {
      edits.push([fn.parameters.pos - 1, fn.parameters.end + 1, '(importOriginal)'])
    }
    if (!isAsync) edits.push([fn.getStart(sf), fn.getStart(sf), 'async '])
    bump('function made async')
  }

  // Remove statements (whole lines), and hooks left with an empty body.
  const removeLine = (st) => {
    let s = st.getStart(sf)
    let e = st.getEnd()
    while (s > 0 && (text[s - 1] === ' ' || text[s - 1] === '\t')) s--
    if (text[e] === '\n') e++
    edits.push([s, e, ''])
  }
  // A hook whose every statement is being removed goes whole, instead of line by line.
  const hookOf = (st) => {
    const block = st.parent
    const fn = block && ts.isBlock(block) ? block.parent : null
    const hook = fn && (ts.isArrowFunction(fn) || ts.isFunctionExpression(fn)) ? hookCallOf(fn) : null
    return hook && block.statements.every((s) => removedStatements.has(s)) && ts.isExpressionStatement(hook.parent) ? hook.parent : null
  }
  const emptiedHooks = new Set([...removedStatements].map(hookOf).filter(Boolean))
  for (const st of removedStatements) if (!emptiedHooks.has(hookOf(st))) removeLine(st)
  for (const h of emptiedHooks) { removeLine(h); bump('empty hook removed') }
  const gone = new Set([...removedStatements, ...emptiedHooks])
  const insideRemoved = (n) => { for (let p = n; p; p = p.parent) if (gone.has(p)) return true; return false }
  for (const n of idUses) if (!insideRemoved(n)) used.add(n.text)

  // One explicit import from 'vitest' at the top.
  const values = VITEST_VALUES.filter((n) => used.has(n))
  if (values.length || typeImports.size) {
    const parts = [...values, ...[...typeImports].map((t) => `type ${t}`)]
    const firstImport = sf.statements.find((s) => ts.isImportDeclaration(s) && !removedStatements.has(s))
    const at = firstImport ? firstImport.getStart(sf) : (sf.statements[0] ? sf.statements[0].getStart(sf) : 0)
    edits.push([at, at, `import { ${parts.join(', ')} } from 'vitest'\n`])
  }

  if (!edits.length) continue
  edits.sort((a, b) => b[0] - a[0] || b[1] - a[1])
  let out = text
  let last = Infinity
  for (const [s, e, r] of edits) {
    if (e > last) { bump('overlapping edit skipped'); hand.push(`${rel}: overlapping edit at ${s}`); continue }
    out = out.slice(0, s) + r + out.slice(e)
    last = s
  }
  fs.writeFileSync(file, out)
  bump('files changed')
}
console.log(JSON.stringify(stats, null, 1))
console.log('hand:\n  ' + hand.join('\n  '))

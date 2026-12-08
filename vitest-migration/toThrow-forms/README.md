# Which `toThrow` forms pass when the code throws something that isn't an Error

Each test throws, or rejects with, `undefined`, a string, a plain object with a message, or an `Error`, and checks it with one form of `toThrow`. A test that passes means that form let it through. The team report's last limit rests on this.

Run from this folder, with `env.sh` from the recipe:

```bash
. ../env.sh
fnm exec --using="$NODE_VERSION" -- node "$VITEST_DIR/node_modules/vitest/vitest.mjs" run --globals --root . --config vitest.config.mjs
fnm exec --using="$NODE_VERSION" -- node "$JEST_DIR/node_modules/jest/bin/jest.js" --config '{}' --rootDir .
```

Of the 36 tests, 27 pass under Vitest and 16 under Jest. What lets a non-Error through:

| Form | Jest 29.7.0 | Vitest 5.1.1 |
|---|---|---|
| `rejects.toThrow()`, `('msg')`, `(/re/)` | nothing | all three |
| `rejects.toThrow(SomeClass)`, `(new SomeError(msg))` | nothing | nothing |
| `toThrow()` | all three | all three |
| `toThrow('msg')`, `(/re/)` | a string or a plain object with that message | the same, and `undefined` (vitest-dev/vitest#7260) |
| `toThrow(SomeClass)` | nothing | nothing |

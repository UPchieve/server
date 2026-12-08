# Are MR 2's Vitest tests the same tests Jest ran?

MR 2 is commit `eddc55011`, the parent of the commit that adds this folder. It moves subway's backend tests from Jest to Vitest (it was planned as a merge request and never opened). This folder holds two scripts and what they use. If you trust them, you can trust that MR 2's tests check what Jest's checked.

- `migrate.sh` rebuilds MR 2 from the commit it builds on, on main: a codemod over every test file, then the edits it can't make, stored in `migration/`. It checks the result is MR 2's commit, file for file. So the codemod and those stored edits are every change MR 2 makes.
- `run.sh` runs both suites and checks they are the same tests.

"The same tests" means four things, each checked test by test or line by line:

1. **Same results and counts.** Every test passes, fails or skips the same way, and makes the same number of passing assertions.
2. **Same code run.** The tests run the same lines of the app, and run each one as often.
3. **Same bugs caught.** Small bugs planted in the code (mutants) are caught by Vitest's tests wherever Jest's caught them.
4. **Stable.** Twenty more runs of the unit suite all give the same answer.

A difference counts only if it's listed in `expected/` with its reason. Anything else fails the run.

## The answer

Every check passes, on main at `e97c69136` against MR 2 at `eddc55011`, Node 26.13.1 (2026-12-08):

| Check | What it found |
|---|---|
| MR 2 is the codemod plus `migration/` | The same commit, file for file |
| Unit suite, test by test | 165 files, 2,121 tests, the same results. Passing assertions: Jest 4,704, Vitest 4,719. The 32 differences, each with its reason, are in `expected/unit.txt` |
| Database suite, test by test | 42 files, 638 tests, the same results. The 8 differences, and one test whose count varies from run to run, are in `expected/db.txt` |
| e2e | The same 3 tests and results |
| Coverage | Each line where the two reports disagree (68 in the unit suite, 90 in the database suite) ran equally often under both |
| Mutation | Of 4,547 mutants, Jest's tests catch none that Vitest's miss. Jest scored 169 kills Vitest's didn't only by outlasting Stryker's time limit; run by hand, Jest's tests pass on every one |
| Controls | Each check saw the weakening planted for it |
| 20 more unit runs | Every run the same as Jest's; peak worker memory 341 MB |

Running it writes every check to `results/checks.txt` and `results/migrate.txt`, one line each, with where to look.

## Run it

1. Make four checkouts of subway (two commits, each once more with Stryker added), as `env.example.sh` says, and copy that file to `env.sh` with their paths.
2. `./migrate.sh` rebuilds MR 2 and checks it, in about a minute. It needs only the first checkout.
3. `./run.sh` runs every comparison, in about 4 and a half hours, most of it Stryker on Jest. `./run.sh results` runs one phase; each phase reads only what earlier ones wrote.
4. Read `results/migrate.txt` and `results/checks.txt`. Every line should say PASS.

It needs Docker for the database and e2e suites, and Node 26.13.1 through fnm. Everything runs with `TZ=UTC`, as CI does: two database tests fail in other time zones under either runner.

## How MR 2 is made

`migrate.sh` does three scripted steps, then applies three stored patches:

- `migration/jest-to-vitest.js`, the codemod, over every test file: explicit `vitest` imports, `jest.*` to `vi.*`, typed `vi.mock(import(...))`, and factories in each module's real shape where it can tell the shape from how the app imports the module. It keeps each file's own mock resets (`KEEP_RESETS=1`). What it can't decide, it lists in `results/migrate/codemod.log` and leaves alone.
- The `@group` docblock at the top of each database test goes, with jest-runner-groups.
- Prettier, on every file those two touched.
- `setup.patch`: the Vitest configs, `package.json`'s scripts and packages, and the Jest configs it deletes. `lockfile.patch` is what pnpm wrote for those packages.
- `tests.patch`: the test edits the codemod doesn't make, 42 files:

| What | Why | Files |
|---|---|---|
| Mock factories return the module's real shape | Vitest takes a factory's return as the whole module, and fails when the code reads an export it lacks | `mocks-setup.ts` (ioredis, config), `sockets`, `SocketService` (logger), `ProgressReportsService`, `ModerationService`, `VolunteerService` |
| Mocks the code calls with `new` are classes | Vitest calls the implementation with `new`, which an arrow function can't take | `AnthropicFoundryService`, `AwsBedrockService` |
| A second mock of a module the setup file already mocks is dropped | So the test runs on the setup file's mock. With their own `config` mock, the six got Vitest's automock of the real config instead | `config` in 6 files, `QueueService` in `AuthService`, newrelic in the contact route |
| `vi.resetModules()` and a fresh import replace `jest.isolateModules` | Vitest has no `isolateModules`, and these modules keep state between tests | `NTHSHomeContentService`, `NTHSRenewalDatesService`, `SocketService` |
| Explicit factories for 4 modules | Vitest's automock loads the real module, and the models' import cycle leaves it half loaded | `UserProfileService`, `UserService`, both session-action email jobs |
| The database tests' pool is made in their setup file | Jest made it in a Jest test environment, `db-test-environment.js`, now deleted | `db-mocks-setup.ts`, `seed-utils`, `NTHSGroups`, `NTHSRenewalWrites`, `global-db-teardown` (Vitest's export name) |
| pg and pino are mocked by a unit setup file | Jest's unit config used `server/__mocks__` for every test on its own; Vitest uses it only for a module a test mocks. The database tests had the real ones under Jest too | `unit-mocks-setup.ts` (new) |
| Fake timers fake only `Date` | Vitest's also fake `Intl` and `Temporal`, which Jest 29's didn't | `fake-date.ts`, `NTHSChapterRenewalJob` |
| Checks that changed | In `team-report.md`, "Tests whose check changed" | `Assignments`, `TeacherService`, `AuthService`, `auth-utils`, `NTHSRenewalDatesService` |
| `req` and `res` are plain objects | jest-express is Jest's; the middleware reads only `req.user` | `add-last-activity` |
| The hostile-path table's rows hold one path each | So the array path's title shows all of it | `auth-redirect` |
| Types and calls the codemod doesn't map | The custom matchers' types, `Mock`'s type parameters, `vi.importMock`, `mockImplementation()` with no function, a `.ts` in a mocked path | `custom-matchers.ts`, `sockets`, `auth/index`, `SessionEditorActivity`, `EligibilityService` |
| Comments that named Jest | | `pg.ts`, `pino.ts`, `redlock.ts`, `UserCreationService/mocks.ts`, `AwsBedrockService` |

When MR 2 changes, `./migrate.sh --make` writes the three patches again from its commit.

## What each comparison phase does

| Phase | What it runs | What it compares |
|---|---|---|
| `results` | Each runner's own `test:backend` and `test:database` scripts, with a JSON report | Each test's result and passing-assertion count (`compare-results.js`) |
| `coverage` | Both suites again with V8 coverage | The lines both runners count as statements: which ran under one only (`compare-coverage.js`) |
| `lines` | Both suites again with a counter on each line where coverage disagrees (`count-lines.py`) | How often each of those lines ran (`compare-line-counts.py`), and that the counters changed no result |
| `e2e` | Each runner's own `test:integration` on the e2e containers | As in `results` |
| `controls` | Each check with a weakening planted (`harness/controls/`) | That each check sees it |
| `repeat` | Vitest's unit suite 20 more times | Each run against Jest's, as in `results`; each worker's peak memory |
| `mutation` | Stryker on 28 source files, both runners | Mutants Jest's tests kill that Vitest's don't (`compare-mutants.js`, `by-hand.py`) |

**Counting assertions.** Jest reports each test's passing assertions: one per matcher call that passes. Vitest has no such count (its own counts `expect()` calls), so `count-like-jest.ts` wraps every matcher and counts the passes the same way. It also counts matchers that failed inside a passing test, which there should be none of.

**Coverage.** Jest and Vitest turn V8's coverage into lines a little differently, so the two reports disagree on some lines even when the same code ran. Those lines get a counter in the source, and both suites run again: the counts settle it. A few lines move in or out of that set from run to run, so each run counts its own.

**Mutation.** Stryker plants one small bug at a time (a flipped condition, an emptied string, a removed call) and runs the unit tests on it. Both runners run the same test files, listed in `harness/mutation-tests.txt`: every unit test `tests.patch` edits, and the tests of the 5 files MR 2's spike found risky. The 28 source files they test are in `harness/mutation-sources.txt`. Stryker can pick each file's tests itself, but through the models' import cycle that's about 115 of the 165 unit test files for nearly every source, and Jest, which Stryker runs in one process, runs out of memory on that. Vitest runs every mutant. Jest runs only the lines of the mutants Vitest's tests didn't kill, since only those can be a kill Vitest loses. A mutant in code that runs as its module loads can't be traced to the tests that reach it, so Stryker runs every listed test file on it, and so does the run by hand. Stryker counts a run that outlasts its time limit as a kill; each kill Jest scored only that way is run again by hand, with no limit, to see whether Jest's tests really fail.

**Controls.** A check that can't see anything looks just like a pass. So each one is shown a planted weakening it has to find:

- A: an assertion removed and a test skipped; the counts show exactly that, and the same planting moves Jest's own counts the same way.
- B: a test that mocks the module it tests; every count stays the same, and coverage shows the line that stopped running.
- C: tests weakened (`toEqual` made `toBeDefined`); the mutant comparison shows the kills they lose.
- By hand: a mutant Jest kills outright must fail when run by hand.

## Limits

- Mutation covers 28 of the app's files, and only the unit suite. The database tests `tests.patch` edits are checked test by test and line by line, not by mutation.
- The comparison is with Jest on main, at the commit MR 2 builds on. MR 2 changes no app code.
- Coverage compares the lines both runners count as statements: 11,018 of the 11,022 Vitest counts in the unit suite, 11,136 of 11,137 in the database suite. Jest's V8 report counts almost every line of a file, type annotations included.

## Files

- `migrate.sh` and `migration/`: the rebuild, and the codemod and patches it applies.
- `run.sh`: the comparisons. Each phase is a function, in the order they run.
- `env.example.sh`: what both need to know.
- `harness/`: the scripts and configs the comparisons use. Each says at its top what it does, and the two `mutation-*.txt` lists say what mutation runs. `run.sh` copies the Vitest and Jest configs into the checkouts for a phase and takes them out after, and fails a check if anything else in a checkout changed.
- `expected/`: every difference the comparisons should find, each group with its reason.
- `team-report.md`: what MR 2 changes in the tests, and why.
- `toThrow-forms/`: which forms of `toThrow` let a thrown non-Error through on each runner, behind the team report's last limit.

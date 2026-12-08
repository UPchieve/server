# Does every test still test what it did under Jest?

We ran the same suite on both runners and compared them test by test and line by line, then checked that each comparison catches what it should by planting weakenings in the tests. Jest ran on main at `e97c69136`, and Vitest on MR 2: commit `eddc55011`, which moves the tests from Jest to Vitest and was never opened as a merge request. Both ran on Node 26.13.1. Every comparison here comes from one run of the recipe in the `vitest-migration/` folder at tag `archive/vitest-migration-harness`; its README says how to run it.

## What was compared

| Suite | Jest (main) | Vitest (MR 2) | Differences |
|---|---|---|---|
| Unit | 165 files, 2,121 tests, 4,704 passing assertions | 165 files, 2,121 tests, 4,719 passing assertions | 32 rows, all in the table below |
| Database | 42 files, 638 tests, 1,590 passing assertions | 42 files, 638 tests, 1,590 passing assertions | 3 titles and 2 todos, all in the table below |
| e2e | 3 tests | the same 3 | none |
| Unit coverage (V8) | 11,018 lines both count | | 68 lines differ; each ran equally often under both (below) |
| Database coverage (V8) | 11,136 lines both count | | 90 lines differ; each ran equally often under both (below) |
| Mutation, 28 source files | 3,154 mutants: every line where Vitest left one alive | 4,547 mutants | none lost (below) |
| Unit suite 20 more times | | every run the same as Jest's | peak worker memory 341 MB |

Jest reports each test's passing assertions itself. On Vitest, a wrapper on every matcher counts the ones that pass, the same way, and no passing test had a matcher fail inside it.

## Every difference in the unit suite

| Tests | Jest → Vitest | Why |
|---|---|---|
| 15 `parseRenewalDates rejects …` tests | 1 → 2 assertions | Added: each also checks the error's type, because Vitest's `toThrow` passes when `undefined` is thrown (vitest-dev/vitest#7260) and Jest's doesn't. |
| 6 `cleverGradeToUpchieveGrade` tests | renamed | `%o` in the title prints `"5"` under Jest and `'5'` under Vitest. Same tests, same results. |
| 2 skipped tests | pending → skipped | Each runner's word for a skipped test. |
| 1 `test.todo` | 0 → none | Each runner's way of reporting a todo. |

4,704 + 15 = 4,719.

## Every difference in the database suite

| Tests | Jest → Vitest | Why |
|---|---|---|
| 2 `hasOfficialStatus with %s is %s` tests | renamed | `%s` prints an array as `[ 'OFFICIAL', 'PENDING' ]` under Jest and `OFFICIAL,PENDING` under Vitest. Same tests, same results. |
| 1 `after a session tutored %i ms, lists %o` test | renamed | `%o` prints `["mattering"]` under Jest and `[ 'mattering' ]` under Vitest. |
| 2 `it.todo`s in the Volunteer tests | 0 → none | Each runner's way of reporting a todo. |
| `getFilteredSchools gets the partner schools if isPartner is true` | 6 on both in this run, but it varies | It asserts once per partner school its query returns, which depends on what other test files have written to the shared database by then. Jest alone, on the same commit, has counted 3, 5, 6 and 8 in different runs, so the comparison allows any count for it. |

1,590 assertions on both.

## Tests whose check changed

Same assertion counts, but what the assertion can catch moved. Each one only where Vitest needed it.

| Test | Under Jest | Under Vitest |
|---|---|---|
| Assignments, `getAssignmentsByClassId` with one student | assigned `student.id`, but a `student_profiles` row has no `id`, so no student was assigned, and Jest's `toEqual` matched `[undefined]` to `[]` | assigns `student.user_id`, finds each row by its id (the query doesn't order them), and checks that student is listed on the right one |
| TeacherService, `throws error if no class with the class code` | the `rejects` check wasn't awaited, so the test ended before it settled and couldn't fail | awaited |
| AuthService and auth-utils, the 6 password-message checks | `toThrow(new InputError(msg))`, which compares the message exactly | `toThrow(/^msg$/)`, the same exact match. Vitest's `toThrow(new InputError(msg))` compares every property, and the code sets a longer `clientMessage`; `toThrow('msg')` would only check a substring |
| The 15 `parseRenewalDates rejects …` tests | `rejects.toThrow(...)` | also checks the error's type, for vitest#7260 (in the unit table above) |

Vitest 5 also clears every mock's recorded calls before each test (`clearMocks` is on by default); Jest didn't, unless a file did it itself. Every test passes on both, so every call assertion is met by its own test's calls, not ones left over from an earlier test.

## Coverage

The two runners turn V8's coverage into lines a little differently, so their reports disagree on some lines even when the same code ran. The recipe puts a counter on each of those lines, in both trees, and runs both suites again. In the unit suite all 68 ran exactly as often under both: 61 under neither, 7 the same number of times. In the database suite all 90 did: 79 under neither, 11 the same number of times. A few lines move in or out of that set from run to run, so each run counts its own. The counters changed no test's result or count, apart from that School test's, which varies anyway.

## Mutation

Stryker plants one small bug (a mutant) at a time in 28 source files: the source of every unit test MR 2 edits by hand, and of the 5 files a trial migration found risky (add-last-activity, filter-async, MultiFactorAuthService, NTHSRenewalDatesService, SocketService). Both runners run the same 28 test files on each.

Of 4,547 mutants, 1,792 are in code none of those tests runs, under either runner. Vitest's tests kill 1,764 (one of them by timing out, on a mutant that empties a loop's body so it never ends). Jest then ran every line where Vitest left a mutant alive, 3,154 mutants, and its tests kill none that Vitest's let through. Stryker counted 169 as Jest kills only because Jest outlasted its time limit; each was applied by hand and its tests run under Jest with no limit, and all 169 pass. Vitest's tests also kill 3 mutants Jest's miss.

## Checking the checks

Each check had a weakening planted that only it should catch, on the whole suite.

| Planted | Check | What it flagged |
|---|---|---|
| One `toMatch` deleted in an encryption test, and `test.skip` on a mask-contact test | assertion counts and statuses | exactly those two: 2 → 1 assertions, and passed → skipped. Planted under Jest too, Jest's own counts moved the same way |
| A faithful fake of `filterAsync` in its own test file, so its tests pass without running the real code | statuses and counts: nothing; coverage | coverage flagged exactly `filter-async.ts:20`, the one line only those tests reach |
| Every `toEqual` in filter-async's tests made `toBeDefined`, and the NTHSRenewalDates type check (for vitest#7260) removed | mutation | exactly 16 kills lost: 15 of filter-async's 17, and the one NTHSRenewalDates mutant the type check caught (`toValidationError` returning nothing) |
| A mutant Jest's tests kill outright (`add-last-activity.ts:16`), run by hand like the timeouts above | running it by hand | its test fails |

## Limits

- Mutation covers 28 of the app's files, and only the unit suite. The database tests MR 2 edits by hand are checked test by test and line by line, not by mutation.
- Jest's `rejects.toThrow(...)` fails unless the rejection is an `Error`. Vitest's checks that only when given a class or an error object: with no argument, a string or a regex, it also passes a rejection of `undefined`, a string, or a plain object with a matching message (the recipe's `toThrow-forms/` shows each form on both runners). 107 sites in 47 test files use those forms. Production code throws `Error`s, so this matters only when a bug throws something else; mutation found one such case (NTHSRenewalDates, now checked with the error's class).
- Two database tests need `TZ=UTC` locally, as under Jest; CI runs in UTC.

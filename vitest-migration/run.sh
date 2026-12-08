#!/bin/bash
# Runs subway's backend tests under Jest (MR 1b) and Vitest (MR 2) and checks they are the same
# tests: same results and counts test by test, the same code run, the same bugs caught.
# Every check ends as a PASS or FAIL line in results/checks.txt. Each phase's lines start with
# the recipe's version (a hash of this script, harness/ and expected/) and when it ran.
#
#   ./run.sh                 every phase, in order
#   ./run.sh results lines   just those phases (each phase reads only what earlier phases wrote)
#
# Checkouts and how to reach containers come from env.sh (see env.example.sh).
set -u
here=$(cd "$(dirname "$0")" && pwd)
H=$here/harness
E=$here/expected
export MUTATION_TESTS=$H/mutation-tests.txt # the test files both Stryker runs use
. "${RECIPE_ENV:-$here/env.sh}"
OUT=${RECIPE_OUT:-$here/results}
mkdir -p "$OUT"
export TZ=UTC # as CI runs; two database tests depend on it under either runner
COUNTER=server/tests/zz-count-like-jest.ts
LINES=server/tests/zz-line-counter.ts

n() { fnm exec --using="$NODE_VERSION" -- "$@"; }
# Commands that need the test database or the e2e containers. If env.sh defines db_run, it
# wraps them (this run used a per-session container stack); otherwise they run as they are.
db() { if declare -f db_run > /dev/null; then db_run sh -c "$1"; else sh -c "$1"; fi; }
note() { echo "== $* ($(date '+%H:%M:%S'))"; }
check() { printf '%s\t%s\t%s\n' "$1" "$2" "$3" | tee -a "$OUT/checks/$PHASE.txt"; }

# A comparison's lines (all but its first, a summary) that the expected file doesn't list, as
# "+ line", and expected lines it didn't find, as "- line". An expected line "~ <test>" names a
# test whose count changes from run to run under either runner: differences in its count are
# left out, and its result is still compared.
unexpected() {
  comm -3 \
    <(tail -n +2 "$1" | awk -v expected="$2" '
        BEGIN { while ((getline l < expected) > 0) if (l ~ /^~ /) varies[substr(l, 3)] = 1 }
        /^passing asserts / { t = $0; sub(/^passing asserts [^:]*: /, "", t); if (t in varies) next }
        { print }' | sort) \
    <(grep -v -e '^#' -e '^$' -e '^~ ' "$2" | sort) |
    awk '{ if ($0 ~ /^\t/) print "- " substr($0, 2); else print "+ " $0 }'
}
# Passes when a comparison finds exactly the expected differences. Every comparison starts with a
# JSON summary line, so a crashed or missing one fails rather than reading as no differences.
expect() {
  local name=$1 actual=$2 expected=$3 diffs
  head -1 "$actual" 2>/dev/null | grep -q '^{' || { check "$name" FAIL "no comparison in $actual"; return; }
  diffs=$(unexpected "$actual" "$expected")
  if [ -z "$diffs" ]; then
    check "$name" PASS "$(head -1 "$actual")"
  else
    echo "$diffs" > "$actual.unexpected"
    check "$name" FAIL "$(echo "$diffs" | grep -c '^+') unexpected, $(echo "$diffs" | grep -c '^-') missing: $actual.unexpected"
  fi
}
exit_is_0() { if [ "$2" = 0 ]; then check "$1" PASS "${3-}"; else check "$1" FAIL "exit $2 ${3-}"; fi; }

# The recipe's files go into each checkout for a phase and come out after; nothing else may change.
harness_in() {
  cp "$H/vitest.recipe.config.mjs" "$VITEST_DIR/"
  cp "$H/count-like-jest.ts" "$VITEST_DIR/$COUNTER"
  cp "$H/line-counter.ts" "$VITEST_DIR/$LINES"
  cp "$H/jest.recipe.config.js" "$JEST_DIR/"
  cp "$H/line-counter.js" "$JEST_DIR/zz-line-counter.js"
}
harness_out() {
  rm -f "$VITEST_DIR/vitest.recipe.config.mjs" "$VITEST_DIR/$COUNTER" "$VITEST_DIR/$LINES" "$VITEST_DIR/newrelic_agent.log"
  rm -f "$JEST_DIR/jest.recipe.config.js" "$JEST_DIR/zz-line-counter.js" "$JEST_DIR/newrelic_agent.log"
  for d in "$VITEST_DIR" "$JEST_DIR"; do
    [ -z "$(git -C "$d" status --porcelain)" ] || check "checkout clean after $1" FAIL "$d: $(git -C "$d" status --porcelain | tr '\n' ' ')"
  done
}

# Vitest with the Jest-way counter, then its report in Jest's shape. Args: a name, then the
# pnpm script and any extra options; extra setup files in RECIPE_SETUP.
vitest_counted() {
  local name=$1; shift
  (cd "$VITEST_DIR" && RECIPE_SETUP=$COUNTER${EXTRA_SETUP:+,$EXTRA_SETUP} n pnpm run "$@" --config vitest.recipe.config.mjs \
    --reporter=dot --reporter=json --outputFile.json="$OUT/$name.raw.json") > "$OUT/$name.log" 2>&1
  n node "$H/to-jest-shape.js" "$OUT/$name.raw.json" "$OUT/$name.json" > "$OUT/$name.counts.txt"
  exit_is_0 "$name: every passing test counted, none with a failed matcher" $? "$(head -1 "$OUT/$name.counts.txt")"
}

checkouts() {
  note checkouts
  {
    date; uname -srm; n node --version; n pnpm --version
    for v in JEST_DIR VITEST_DIR JEST_MUTATE_DIR VITEST_MUTATE_DIR; do echo "$v: $(git -C "${!v}" log --oneline -1)"; done
  } > "$OUT/environment.txt"
  for v in JEST_DIR:$JEST_COMMIT VITEST_DIR:$VITEST_COMMIT JEST_MUTATE_DIR:$JEST_COMMIT VITEST_MUTATE_DIR:$VITEST_COMMIT; do
    local name=${v%%:*} want=${v#*:} d changed
    d=${!name}
    changed=$(git -C "$d" status --porcelain | grep -v -e ' package.json$' -e ' pnpm-lock.yaml$')
    if [ "$(git -C "$d" rev-parse HEAD)" = "$(git -C "$d" rev-parse "$want")" ] && [ -z "$changed" ]; then
      check "$name at $want" PASS "$d"
    else
      check "$name at $want" FAIL "$d is at $(git -C "$d" rev-parse --short HEAD), changed: $changed"
    fi
  done
  # The mutation checkouts differ from the others only by Stryker's packages.
  for d in "$JEST_DIR" "$VITEST_DIR"; do [ -z "$(git -C "$d" status --porcelain)" ] || check "$d clean" FAIL "$(git -C "$d" status --porcelain)"; done
}

# 1. Results and counts, test by test: each runner's own test script, plus a JSON report.
results() {
  note results; harness_in
  (cd "$JEST_DIR" && n pnpm run test:backend --json --outputFile="$OUT/unit-jest.json") > "$OUT/unit-jest.log" 2>&1
  vitest_counted unit-vitest test:backend
  n node "$H/compare-results.js" "$OUT/unit-jest.json" "$OUT/unit-vitest.json" > "$OUT/unit-compare.txt"
  expect "unit: same tests, results and counts" "$OUT/unit-compare.txt" "$E/unit.txt"

  db "cd '$JEST_DIR' && fnm exec --using=$NODE_VERSION pnpm run test:database --testTimeout=60000 --json --outputFile='$OUT/db-jest.json'" > "$OUT/db-jest.log" 2>&1
  db "cd '$VITEST_DIR' && RECIPE_SETUP=$COUNTER fnm exec --using=$NODE_VERSION pnpm run test:database --config vitest.recipe.config.mjs --testTimeout=60000 --hookTimeout=60000 --reporter=dot --reporter=json --outputFile.json='$OUT/db-vitest.raw.json'" > "$OUT/db-vitest.log" 2>&1
  n node "$H/to-jest-shape.js" "$OUT/db-vitest.raw.json" "$OUT/db-vitest.json" > "$OUT/db-vitest.counts.txt"
  exit_is_0 "db-vitest: every passing test counted, none with a failed matcher" $? "$(head -1 "$OUT/db-vitest.counts.txt")"
  n node "$H/compare-results.js" "$OUT/db-jest.json" "$OUT/db-vitest.json" > "$OUT/db-compare.txt"
  expect "database: same tests, results and counts" "$OUT/db-compare.txt" "$E/db.txt"
  harness_out results
}

# 2. The code each runner's tests run: V8 coverage on both, compared on the lines both count.
coverage() {
  note coverage; harness_in; mkdir -p "$OUT/coverage"
  # Jest's unit coverage runs out of memory in one go: three shards, merged.
  local ignore='--coveragePathIgnorePatterns=/node_modules/ --coveragePathIgnorePatterns=<rootDir>/server/models --coveragePathIgnorePatterns=<rootDir>/database/seeds --coveragePathIgnorePatterns=<rootDir>/server/constants'
  for i in 1 2 3; do
    (cd "$JEST_DIR" && NODE_OPTIONS=--max_old_space_size=5120 n pnpm exec jest -c jest.config.server.js --shard=$i/3 --maxWorkers=3 --silent \
      --coverage --coverageProvider=v8 --coverageReporters=json $ignore --coverageDirectory="$OUT/coverage/unit-jest-$i") > "$OUT/coverage/unit-jest-$i.log" 2>&1
    exit_is_0 "unit coverage, Jest shard $i of 3: every test passed" $?
  done
  NODE_PATH="$JEST_DIR/node_modules/.pnpm/node_modules" n node "$H/merge-coverage.js" "$OUT/coverage/unit-jest.json" "$OUT"/coverage/unit-jest-{1,2,3}/coverage-final.json
  (cd "$VITEST_DIR" && RECIPE_SETUP=$COUNTER n pnpm exec vitest run --config vitest.recipe.config.mjs --project unit --maxWorkers=3 --reporter=dot \
    --reporter=json --outputFile.json="$OUT/coverage/unit-vitest.raw.json" \
    --coverage.enabled --coverage.reporter=json --coverage.reportsDirectory="$OUT/coverage/unit-vitest") > "$OUT/coverage/unit-vitest.log" 2>&1
  exit_is_0 "unit coverage, Vitest: every test passed" $?
  n node "$H/compare-coverage.js" "$OUT/coverage/unit-jest.json" "$OUT/coverage/unit-vitest/coverage-final.json" "$OUT/unit-lines.txt" > "$OUT/unit-coverage.txt"

  db "cd '$JEST_DIR' && fnm exec --using=$NODE_VERSION pnpm exec jest --group=database/parallel -c jest.config.database.js --maxWorkers=3 --testTimeout=60000 --coverage --coverageProvider=v8 --coverageReporters=json --coverageDirectory='$OUT/coverage/db-jest'" > "$OUT/coverage/db-jest.log" 2>&1
  exit_is_0 "database coverage, Jest: every test passed" $?
  db "cd '$VITEST_DIR' && RECIPE_COVER_ALL=1 fnm exec --using=$NODE_VERSION pnpm exec vitest run --config vitest.recipe.config.mjs --project database --maxWorkers=3 --testTimeout=60000 --hookTimeout=60000 --reporter=dot --coverage.enabled --coverage.reporter=json --coverage.reportsDirectory='$OUT/coverage/db-vitest'" > "$OUT/coverage/db-vitest.log" 2>&1
  exit_is_0 "database coverage, Vitest: every test passed" $?
  n node "$H/compare-coverage.js" "$OUT/coverage/db-jest/coverage-final.json" "$OUT/coverage/db-vitest/coverage-final.json" "$OUT/db-lines.txt" > "$OUT/db-coverage.txt"
  check "coverage compared" INFO "unit $(head -1 "$OUT/unit-coverage.txt"); database $(head -1 "$OUT/db-coverage.txt")"
  harness_out coverage
}

# 3. Each line where the two coverage reports disagree gets a counter, in both checkouts, and
# both suites run again: the line must run as often under one runner as the other. The counted
# runs are also compared with phase 1's, to show the counters change nothing but the counts the
# suite's expected file marks as varying from run to run (its `~` lines).
lines() {
  note lines; mkdir -p "$OUT/lines"
  for suite in unit db; do
    [ -s "$OUT/$suite-lines.txt" ] || { check "$suite: lines counted" PASS "no line differs"; continue; }
    harness_in
    n python3 "$H/count-lines.py" "$JEST_DIR" "$OUT/$suite-lines.txt" > "$OUT/lines/$suite-jest.edit.txt" 2>&1 &&
    n python3 "$H/count-lines.py" "$VITEST_DIR" "$OUT/$suite-lines.txt" > "$OUT/lines/$suite-vitest.edit.txt" 2>&1
    if [ $? != 0 ]; then check "$suite: counters placed" FAIL "$(cat "$OUT/lines/$suite"-*.edit.txt)"; git -C "$JEST_DIR" checkout -q -- server; git -C "$VITEST_DIR" checkout -q -- server; harness_out lines; continue; fi
    rm -f "$OUT/lines/$suite-jest.lines" "$OUT/lines/$suite-vitest.lines"
    if [ $suite = unit ]; then
      (cd "$JEST_DIR" && RECIPE_JEST_BASE=jest.config.server.js LINE_LOG="$OUT/lines/unit-jest.lines" n pnpm exec jest -c jest.recipe.config.js --group=-email --maxWorkers=3 --json --outputFile="$OUT/lines/unit-jest.json") > "$OUT/lines/unit-jest.out" 2>&1
      (export LINE_LOG="$OUT/lines/unit-vitest.lines"; EXTRA_SETUP=$LINES; vitest_counted lines/unit-vitest test:backend)
    else
      db "cd '$JEST_DIR' && RECIPE_JEST_BASE=jest.config.database.js LINE_LOG='$OUT/lines/db-jest.lines' fnm exec --using=$NODE_VERSION pnpm exec jest -c jest.recipe.config.js --group=database/parallel --maxWorkers=3 --testTimeout=60000 --json --outputFile='$OUT/lines/db-jest.json'" > "$OUT/lines/db-jest.out" 2>&1
      db "cd '$VITEST_DIR' && RECIPE_SETUP=$COUNTER,$LINES LINE_LOG='$OUT/lines/db-vitest.lines' fnm exec --using=$NODE_VERSION pnpm run test:database --config vitest.recipe.config.mjs --testTimeout=60000 --hookTimeout=60000 --reporter=dot --reporter=json --outputFile.json='$OUT/lines/db-vitest.raw.json'" > "$OUT/lines/db-vitest.out" 2>&1
      n node "$H/to-jest-shape.js" "$OUT/lines/db-vitest.raw.json" "$OUT/lines/db-vitest.json" > /dev/null
    fi
    git -C "$JEST_DIR" checkout -q -- server; git -C "$VITEST_DIR" checkout -q -- server
    harness_out lines
    touch "$OUT/lines/$suite-jest.lines" "$OUT/lines/$suite-vitest.lines"
    python3 "$H/compare-line-counts.py" "$OUT/$suite-lines.txt" "$OUT/lines/$suite-jest.lines" "$OUT/lines/$suite-vitest.lines" > "$OUT/$suite-line-counts.txt"
    exit_is_0 "$suite: every line where coverage differs runs equally often under both" $? "$(head -1 "$OUT/$suite-line-counts.txt")"
    grep '^~ ' "$E/$suite.txt" > "$OUT/lines/$suite-varies.txt"
    for side in jest vitest; do
      n node "$H/compare-results.js" "$OUT/$suite-$side.json" "$OUT/lines/$suite-$side.json" > "$OUT/lines/$suite-$side-compare.txt"
      expect "$suite: counters change no $side result or count" "$OUT/lines/$suite-$side-compare.txt" "$OUT/lines/$suite-varies.txt"
    done
  done
}

# 4. The e2e suite, each runner's own script, on the e2e containers.
e2e() {
  note e2e; harness_in
  local compose="docker-compose.yml${E2E_COMPOSE_OVERRIDE:+:$E2E_COMPOSE_OVERRIDE}"
  db "cd '$JEST_DIR' && export COMPOSE_FILE='$compose' && unset DB_PORT && fnm exec --using=$NODE_VERSION pnpm run e2e:create > '$OUT/e2e-jest.create.log' 2>&1 && fnm exec --using=$NODE_VERSION pnpm run test:integration --json --outputFile='$OUT/e2e-jest.json' > '$OUT/e2e-jest.log' 2>&1; s=\$?; fnm exec --using=$NODE_VERSION pnpm run e2e:destroy > '$OUT/e2e-jest.destroy.log' 2>&1; exit \$s"
  exit_is_0 "e2e, Jest: every test passed" $?
  db "cd '$VITEST_DIR' && export COMPOSE_FILE='$compose' && unset DB_PORT && fnm exec --using=$NODE_VERSION pnpm run e2e:create > '$OUT/e2e-vitest.create.log' 2>&1 && RECIPE_SETUP=$COUNTER fnm exec --using=$NODE_VERSION pnpm run test:integration --config vitest.recipe.config.mjs --reporter=dot --reporter=json --outputFile.json='$OUT/e2e-vitest.raw.json' > '$OUT/e2e-vitest.log' 2>&1; s=\$?; fnm exec --using=$NODE_VERSION pnpm run e2e:destroy > '$OUT/e2e-vitest.destroy.log' 2>&1; exit \$s"
  exit_is_0 "e2e, Vitest: every test passed" $?
  n node "$H/to-jest-shape.js" "$OUT/e2e-vitest.raw.json" "$OUT/e2e-vitest.json" > "$OUT/e2e-vitest.counts.txt"
  n node "$H/compare-results.js" "$OUT/e2e-jest.json" "$OUT/e2e-vitest.json" > "$OUT/e2e-compare.txt"
  expect "e2e: same tests, results and counts" "$OUT/e2e-compare.txt" "$E/e2e.txt"
  harness_out e2e
}

# 5. Controls: a planted weakening each check must see. Without these, a check that can't see
# anything would look like a pass.
controls() {
  note controls; mkdir -p "$OUT/controls"
  # A: an assertion removed and a test skipped. The count comparison must show exactly those.
  harness_in
  git -C "$VITEST_DIR" apply "$H/controls/a-counts.diff"
  vitest_counted controls/a-vitest test:backend
  git -C "$VITEST_DIR" checkout -q -- server
  n node "$H/compare-results.js" "$OUT/unit-vitest.json" "$OUT/controls/a-vitest.json" > "$OUT/controls/a-compare.txt"
  expect "control A: the count comparison sees a removed assertion and a skipped test" "$OUT/controls/a-compare.txt" "$E/control-a.txt"
  # A on Jest: the same planting moves Jest's own counts the same way.
  local files='server/tests/utils/encryption.test.ts server/tests/utils/mask-contact.test.ts'
  (cd "$JEST_DIR" && n pnpm exec jest -c jest.config.server.js $files --json --outputFile="$OUT/controls/a-jest-before.json") > "$OUT/controls/a-jest-before.log" 2>&1
  git -C "$JEST_DIR" apply "$H/controls/a-counts-jest.diff"
  (cd "$JEST_DIR" && n pnpm exec jest -c jest.config.server.js $files --json --outputFile="$OUT/controls/a-jest-after.json") > "$OUT/controls/a-jest-after.log" 2>&1
  git -C "$JEST_DIR" checkout -q -- server
  n node "$H/compare-results.js" "$OUT/controls/a-jest-before.json" "$OUT/controls/a-jest-after.json" > "$OUT/controls/a-jest-compare.txt"
  expect "control A on Jest: Jest's counts move the same way" "$OUT/controls/a-jest-compare.txt" "$E/control-a-jest.txt"
  # B: a test mocks the module it tests. Results and counts can't see it; coverage must.
  git -C "$VITEST_DIR" apply "$H/controls/b-coverage.diff"
  (cd "$VITEST_DIR" && RECIPE_SETUP=$COUNTER n pnpm exec vitest run --config vitest.recipe.config.mjs --project unit --maxWorkers=3 --reporter=dot \
    --reporter=json --outputFile.json="$OUT/controls/b-vitest.raw.json" \
    --coverage.enabled --coverage.reporter=json --coverage.reportsDirectory="$OUT/controls/b-coverage") > "$OUT/controls/b-vitest.log" 2>&1
  git -C "$VITEST_DIR" checkout -q -- server
  n node "$H/to-jest-shape.js" "$OUT/controls/b-vitest.raw.json" "$OUT/controls/b-vitest.json" > /dev/null
  n node "$H/compare-results.js" "$OUT/unit-vitest.json" "$OUT/controls/b-vitest.json" > "$OUT/controls/b-results.txt"
  expect "control B: results and counts don't change when a test mocks what it tests" "$OUT/controls/b-results.txt" "$E/control-b-results.txt"
  n node "$H/compare-coverage.js" "$OUT/coverage/unit-vitest/coverage-final.json" "$OUT/controls/b-coverage/coverage-final.json" > "$OUT/controls/b-coverage.txt"
  expect "control B: coverage sees the line the mock stopped running" "$OUT/controls/b-coverage.txt" "$E/control-b-coverage.txt"
  harness_out controls
  # C: weakened tests. The mutant comparison must show the kills they lose.
  cp "$H/vitest.stryker.config.mjs" "$VITEST_MUTATE_DIR/"
  for c in c0 c1; do
    [ $c = c1 ] && git -C "$VITEST_MUTATE_DIR" apply "$H/controls/c-mutation.diff"
    n node "$H/stryker-config.js" vitest "$H/controls/c-sources.txt" "$OUT/controls/$c.json" > "$OUT/controls/$c.stryker.json"
    (cd "$VITEST_MUTATE_DIR" && n npx stryker run "$OUT/controls/$c.stryker.json") > "$OUT/controls/$c.log" 2>&1
  done
  git -C "$VITEST_MUTATE_DIR" checkout -q -- server
  rm -rf "$VITEST_MUTATE_DIR/vitest.stryker.config.mjs" "${VITEST_MUTATE_DIR:?}/.stryker-tmp-recipe"
  n node "$H/compare-mutants.js" "$OUT/controls/c0.json" "$OUT/controls/c1.json" > "$OUT/controls/c-compare.txt"
  grep -v '^NEW KILL' "$OUT/controls/c-compare.txt" > "$OUT/controls/c-lost.txt"
  expect "control C: the mutant comparison sees the kills weakened tests lose" "$OUT/controls/c-lost.txt" "$E/control-c.txt"
}

# 6. The unit suite 20 more times on Vitest: the same result every time (the route-test flake
# MR 1 fixed stays gone), and each worker's peak memory (Jest's workers grew to ~3 GB on Node 26).
repeat() {
  note repeat; mkdir -p "$OUT/repeat"; harness_in
  printf 'run\texit\tseconds\tmatches_expected\tworkers\tpeak_worker_mb\tmedian_worker_mb\n' > "$OUT/repeat/summary.tsv"
  local runs=${REPEAT_RUNS:-20} bad=0
  for i in $(seq 1 "$runs"); do
    local start=$SECONDS
    (cd "$VITEST_DIR" && RECIPE_SETUP=$COUNTER RSS_LOG="$OUT/repeat/rss$i.ndjson" n pnpm run test:backend --config vitest.recipe.config.mjs \
      --reporter=dot --reporter=json --outputFile.json="$OUT/repeat/run$i.raw.json") > "$OUT/repeat/run$i.log" 2>&1
    local rc=$? secs=$((SECONDS - start)) same=no
    n node "$H/to-jest-shape.js" "$OUT/repeat/run$i.raw.json" "$OUT/repeat/run$i.json" > /dev/null
    n node "$H/compare-results.js" "$OUT/unit-jest.json" "$OUT/repeat/run$i.json" > "$OUT/repeat/compare$i.txt"
    [ -z "$(unexpected "$OUT/repeat/compare$i.txt" "$E/unit.txt")" ] && same=yes
    [ "$rc" = 0 ] && [ $same = yes ] || bad=$((bad + 1))
    local mem
    mem=$(python3 -c '
import json, statistics, sys
peak = {}
for l in open(sys.argv[1]):
    r = json.loads(l); peak[r["pid"]] = max(peak.get(r["pid"], 0), r["maxRSSKB"])
v = sorted(x // 1024 for x in peak.values())
print(f"{len(v)}\t{v[-1]}\t{int(statistics.median(v))}")' "$OUT/repeat/rss$i.ndjson")
    printf '%s\t%s\t%s\t%s\t%s\n' "$i" "$rc" "$secs" "$same" "$mem" >> "$OUT/repeat/summary.tsv"
    [ "$rc" = 0 ] && [ $same = yes ] && rm -f "$OUT/repeat/run$i.raw.json" "$OUT/repeat/run$i.json" "$OUT/repeat/run$i.log"
  done
  harness_out repeat
  exit_is_0 "unit suite $runs times: every run passes and matches Jest as expected" $bad \
    "$(awk -F'\t' 'NR>1 { if ($6 > p) p = $6; s += $3 } END { printf "peak worker %d MB, mean %d s a run", p, s / (NR - 1) }' "$OUT/repeat/summary.tsv")"
}

# 7. Mutation: Stryker plants small bugs in 28 source files, the ones tested by the unit tests
# tests.patch edits by hand and by the 5 the spike found risky (3 are in both), and runs those
# same test files (mutation-tests.txt) on both runners. Vitest runs every mutant; Jest runs the
# lines of every mutant Vitest's tests didn't kill, which is all a lost kill can be. A lost kill
# Jest only scored by running out of Stryker's time is run again by hand.
mutation() {
  note mutation; mkdir -p "$OUT/mutation"
  cp "$H/vitest.stryker.config.mjs" "$VITEST_MUTATE_DIR/"
  n node "$H/stryker-config.js" vitest "$H/mutation-sources.txt" "$OUT/mutation/vitest.json" > "$OUT/mutation/vitest.stryker.json"
  (cd "$VITEST_MUTATE_DIR" && n npx stryker run "$OUT/mutation/vitest.stryker.json") > "$OUT/mutation/vitest.log" 2>&1
  exit_is_0 "mutation, Vitest: Stryker ran" $?
  rm -rf "$VITEST_MUTATE_DIR/vitest.stryker.config.mjs" "${VITEST_MUTATE_DIR:?}/.stryker-tmp-recipe"

  n node "$H/mutant-lines.js" "$OUT/mutation/vitest.json" > "$OUT/mutation/jest-ranges.json"
  cp "$H/jest.stryker.config.js" "$JEST_MUTATE_DIR/"
  n node "$H/stryker-config.js" jest "$H/mutation-sources.txt" "$OUT/mutation/jest.json" "$OUT/mutation/jest-ranges.json" > "$OUT/mutation/jest.stryker.json"
  (cd "$JEST_MUTATE_DIR" && n npx stryker run "$OUT/mutation/jest.stryker.json") > "$OUT/mutation/jest.log" 2>&1
  exit_is_0 "mutation, Jest: Stryker ran" $?
  rm -rf "${JEST_MUTATE_DIR:?}/.stryker-tmp-recipe"

  n node "$H/compare-mutants.js" "$OUT/mutation/jest.json" "$OUT/mutation/vitest.json" > "$OUT/mutation-compare.txt" 2>&1
  local compared=$? summary unchecked
  summary=$(head -1 "$OUT/mutation-compare.txt")
  unchecked=$(grep -c '^NOT RUN BEFORE' "$OUT/mutation-compare.txt")
  [ $compared = 0 ] || unchecked="compare-mutants failed:"
  exit_is_0 "mutation: Jest ran every mutant Vitest didn't kill" "$unchecked" "$summary"
  (cd "$JEST_MUTATE_DIR" && n python3 "$H/by-hand.py" "$OUT/mutation/jest.json" "$OUT/mutation-compare.txt" "$OUT/mutation-by-hand.tsv") > "$OUT/mutation/by-hand.log" 2>&1
  exit_is_0 "mutation: no mutant Jest's tests catch is missed by Vitest's (each lost kill run by hand; control fails)" $? "$(tail -1 "$OUT/mutation/by-hand.log")"
  rm -f "$JEST_MUTATE_DIR/jest.stryker.config.js"
  for d in "$JEST_MUTATE_DIR" "$VITEST_MUTATE_DIR"; do
    local left
    left=$(git -C "$d" status --porcelain | grep -v -e ' package.json$' -e ' pnpm-lock.yaml$')
    [ -z "$left" ] || check "mutation checkout clean after" FAIL "$d: $left"
  done
}

main() {
  local all=(checkouts results coverage lines e2e controls repeat mutation) phases=("$@") version
  [ ${#phases[@]} = 0 ] && phases=("${all[@]}")
  version=$(find "$here/run.sh" "$H" "$E" -type f | sort | xargs cat | shasum | cut -c1-12)
  mkdir -p "$OUT/checks"
  for p in "${phases[@]}"; do
    PHASE=$p
    echo "# $p: recipe $version, $(date -u '+%Y-%m-%d %H:%M UTC')" > "$OUT/checks/$p.txt"
    "$p"
  done
  for p in "${all[@]}"; do [ -f "$OUT/checks/$p.txt" ] && cat "$OUT/checks/$p.txt"; done > "$OUT/checks.txt"
  note done
}
main "$@"; exit

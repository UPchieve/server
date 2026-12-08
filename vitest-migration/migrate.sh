#!/bin/bash
# Rebuilds MR 2 from the commit it builds on and checks the result is MR 2's commit, file for file: the codemod
# over every test file, then the edits it doesn't make, stored in migration/:
#   setup.patch     the Vitest configs, package.json, and the Jest configs it deletes
#   lockfile.patch  what pnpm wrote to pnpm-lock.yaml for those package.json changes
#   tests.patch     the test edits beyond the codemod
# Ends with a PASS or FAIL line in results/migrate.txt.
#
#   ./migrate.sh          rebuild and check
#   ./migrate.sh --make   first write the three patches from MR 2's commit (when MR 2 changes)
#
# Needs JEST_DIR, JEST_COMMIT, VITEST_COMMIT and NODE_VERSION from env.sh. It works in a
# temporary worktree of JEST_DIR's repository and leaves the checkouts as they were.
set -u
here=$(cd "$(dirname "$0")" && pwd)
M=$here/migration
. "${RECIPE_ENV:-$here/env.sh}"
OUT=${RECIPE_OUT:-$here/results}
mkdir -p "$OUT/migrate"
n() { fnm exec --using="$NODE_VERSION" -- "$@"; }
check() { printf '%s\t%s\t%s\n' "$1" "$2" "$3" | tee -a "$OUT/migrate.txt"; }
stat() { git diff --shortstat "$@" | sed 's/^ *//'; }

version=$(find "$here/migrate.sh" "$M" -type f | sort | xargs cat | shasum | cut -c1-12)
echo "# migrate: recipe $version, $(date -u '+%Y-%m-%d %H:%M UTC')" > "$OUT/migrate.txt"

tmp=$(mktemp -d)
tree=$tmp/subway
git -C "$JEST_DIR" worktree add -q --detach "$tree" "$JEST_COMMIT" || exit 1
trap 'git -C "$JEST_DIR" worktree remove --force "$tree"; rmdir "$tmp"' EXIT
cd "$tree" || exit 1

# The codemod loads TypeScript from the checkout it rewrites, and Prettier runs from there too.
ln -s "$JEST_DIR/node_modules" node_modules
git ls-files -z 'server/tests/*.ts' 'server/tests/*.js' 'server/__mocks__/*' |
  KEEP_RESETS=1 xargs -0 fnm exec --using="$NODE_VERSION" -- node "$M/jest-to-vitest.js" "$tree" \
    > "$OUT/migrate/codemod.log" 2>&1
# jest-runner-groups goes with Jest, and with it the group docblock atop each database test.
git grep -lz '^ \* @group ' -- server/tests | xargs -0 perl -0pi -e 's{\A/\*\*\n \* \@group [^\n]*\n \*/\n\n?}{}'
git diff --name-only -z | xargs -0 fnm exec --using="$NODE_VERSION" -- node_modules/.bin/prettier --write > /dev/null
rm node_modules
git add -A
codemod=$(git write-tree)

if [ "${1:-}" = --make ]; then
  git diff "$codemod" "$VITEST_COMMIT" -- . ':!pnpm-lock.yaml' ':!server/tests' ':!server/__mocks__' > "$M/setup.patch"
  git diff "$codemod" "$VITEST_COMMIT" -- pnpm-lock.yaml > "$M/lockfile.patch"
  git diff "$codemod" "$VITEST_COMMIT" -- server/tests server/__mocks__ > "$M/tests.patch"
fi

for p in setup lockfile tests; do
  git apply --index "$M/$p.patch" || { check "migrate: $p.patch applies" FAIL "see above"; exit 1; }
done
got=$(git write-tree)
want=$(git rev-parse "$VITEST_COMMIT^{tree}")
detail="scripted: $(stat HEAD "$codemod"); setup.patch: $(stat "$codemod" "$want" -- . ':!pnpm-lock.yaml' ':!server/tests' ':!server/__mocks__'); tests.patch: $(stat "$codemod" "$want" -- server/tests server/__mocks__)"
if [ "$got" = "$want" ]; then
  check "migrate: codemod plus migration/ is MR 2, file for file" PASS "$detail"
else
  git diff --stat "$want" "$got" > "$OUT/migrate/differs.txt"
  check "migrate: codemod plus migration/ is MR 2, file for file" FAIL "differs in $(wc -l < "$OUT/migrate/differs.txt") files: migrate/differs.txt"
  exit 1
fi

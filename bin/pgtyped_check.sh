#! /usr/bin/env bash
set -eo pipefail

if [ "$GIT_HOOK" ] && git diff --quiet HEAD -- '*.sql' '*.queries.ts'; then
  echo "No changed SQL to check."
  exit 0
fi

if ! diff <(git ls-files database/migrations | cut -d / -f 3 | cut -d _ -f 1) \
  <(git show :database/db_init/schema.sql | sed -nE "s/^ +\('([0-9]+)'\).*/\1/p"); then
  echo "schema.sql doesn't have the same migrations as database/migrations, please run pnpm run db:dump and stage the files."
  exit 1
fi

. ./bin/use_postgres.sh
# Your dev database can have another branch's migrations, so check against one built from this
# branch's schema.sql. The file's hash is in the name, so it's only built again when the file changes.
export PGDATABASE="schema_$(git hash-object database/db_init/schema.sql)"

is_built() { psql -c 'SELECT FROM public.schema_migrations' &> /dev/null; }

if ! is_built; then
  createdb "$PGDATABASE" || true
  # It loads in one transaction, so a half-built database never looks built. If another commit is
  # building the same one, this waits, fails and finds it built.
  psql -1 -v ON_ERROR_STOP=1 -f database/db_init/schema.sql -c "ALTER DATABASE $PGDATABASE SET search_path = upchieve" > /dev/null || is_built
fi

npx pgtyped -c pgtyped.config.json

if ! git --no-pager diff --exit-code -- "*.queries.ts" database/db_init/schema.sql; then
  echo "These files have unstaged changes, please stage them and try again."
  exit 1
fi

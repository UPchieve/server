#! /usr/bin/env bash
# Rebuilds the files exactly as they're defined in the current branch or commit, running through
# db_init on a clean, temporary database. It (1) loads main's copy, (2) undoes the migrations and
# seed updates this branch deleted, (3) runs the ones it added, and finally (4) writes the files.
set -eo pipefail

. ./bin/use_postgres.sh
export PGDATABASE="dump_$$"
export DATABASE_URL="postgres://$PGUSER:$PGPASSWORD@$PGHOST:$PGPORT/$PGDATABASE?sslmode=disable"
# MERGE_HEAD is there while you merge main in, and then main's newer copy is the one to start from.
main=$(git merge-base origin/main HEAD $(git rev-parse -q --verify MERGE_HEAD))

createdb "$PGDATABASE"
removed=$(mktemp -d)
trap 'dropdb "$PGDATABASE"; rm -r "$removed"' EXIT
git show "$main":database/db_init/{schema,test_seeds,seed_migrations}.sql | psql -1 -v ON_ERROR_STOP=1 > /dev/null

# Say you revert a migration that's already on main. main's copy still has its changes, so without
# this they'd end up back in schema.sql. This runs the deleted file's migrate:down in the temporary
# database, newest first. Renaming a file doesn't count as deleting it.
roll_back() {
  for file in $(git diff --name-only -M100% --diff-filter=D "$main" -- "database/$1" | sort -r); do
    git show "$main:$file" > "$removed/$(basename "$file")"
    dbmate -d "$removed" --migrations-table="$2" --no-dump-schema down
  done
}
roll_back seed-updates seed_migrations
roll_back migrations schema_migrations

dbmate -d ./database/migrations -s ./database/db_init/schema.sql up
dbmate -d ./database/seed-updates --migrations-table=seed_migrations --no-dump-schema up
pg_dump -a -n upchieve -f database/db_init/test_seeds.sql
pg_dump -a -t seed_migrations -f database/db_init/seed_migrations.sql

# These lines differ between dumps and pg_dump versions, and Postgres 15 can't load the last one.
perl -ni -e 'print unless /^(-- Dumped |\\(un)?restrict |SET transaction_timeout)/' database/db_init/{schema,test_seeds,seed_migrations}.sql

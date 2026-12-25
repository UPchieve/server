#! /usr/bin/env bash
# Rebuilds db_init from main's copy and this branch's migrations and seed updates, so nothing else
# in your dev database gets in.
set -eo pipefail

export PGHOST="${PGHOST:-localhost}" PGPORT="${PGPORT:-5432}" PGUSER=admin PGPASSWORD=Password123 PGDATABASE="dump_$$"
export DATABASE_URL="postgres://$PGUSER:$PGPASSWORD@$PGHOST:$PGPORT/$PGDATABASE?sslmode=disable"
# MERGE_HEAD is there while you merge main in, and then main's newer copy is the one to start from.
main=$(git merge-base origin/main HEAD $(git rev-parse -q --verify MERGE_HEAD))

createdb "$PGDATABASE"
trap 'dropdb "$PGDATABASE"' EXIT
git show "$main":database/db_init/{schema,test_seeds,seed_migrations}.sql | psql -1 -v ON_ERROR_STOP=1 > /dev/null

dbmate -d ./database/migrations -s ./database/db_init/schema.sql up
dbmate -d ./database/seed-updates --migrations-table=seed_migrations --no-dump-schema up
pg_dump -a -n upchieve -f database/db_init/test_seeds.sql
pg_dump -a -t seed_migrations -f database/db_init/seed_migrations.sql

# These lines differ between dumps and pg_dump versions, and Postgres 15 can't load the last one.
perl -ni -e 'print unless /^(-- Dumped |\\(un)?restrict |SET transaction_timeout)/' database/db_init/{schema,test_seeds,seed_migrations}.sql

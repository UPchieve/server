# Sourced to fetch or build a database, either the one on PGHOST and PGPORT, or a throwaway one
# if nothing is running there.
export PGHOST="${PGHOST:-localhost}" PGPORT="${PGPORT:-5432}" PGUSER=admin PGPASSWORD=Password123
pg_isready -q && return

PGHOST=127.0.0.1
name="postgres_$$"

remove_when_script_ends() {
  while kill -0 $$; do sleep 0.2; done
  docker rm -fv "$name"
}

# Ctrl-C would stop docker halfway and leave the container behind. set -m puts this out of its reach.
set -m
(
  docker run -d --rm --name "$name" -p "$PGHOST::5432" -e POSTGRES_USER="$PGUSER" \
    -e POSTGRES_PASSWORD="$PGPASSWORD" "$(docker compose config --images database-ci)" > /dev/null
  remove_when_script_ends &> /dev/null &
) &
set +m
wait $!

PGPORT=$(docker port "$name" 5432 | cut -d : -f 2)
dbmate --wait-interval 100ms --url "postgres://$PGUSER:$PGPASSWORD@$PGHOST:$PGPORT/postgres?sslmode=disable" wait
# Migrations grant to these roles.
grep '^CREATE ROLE' database/db_init/auth.sql | psql -q -v ON_ERROR_STOP=1 postgres

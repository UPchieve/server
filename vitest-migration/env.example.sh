# Copy to env.sh and fill in. Four checkouts of subway, each installed with
# `fnm exec --using=26.13.1 pnpm install --frozen-lockfile`:
JEST_COMMIT=e97c69136  # main, the commit MR 2 builds on, on Jest
VITEST_COMMIT=eddc55011 # MR 2, on Vitest: the parent of the commit that added this folder
JEST_DIR=/path/to/subway-at-e97c69136
VITEST_DIR=/path/to/subway-at-eddc55011
# The same commits again, each with Stryker added:
#   pnpm add -D @stryker-mutator/core@10.1.1 @stryker-mutator/jest-runner@10.1.1     (Jest's)
#   pnpm add -D @stryker-mutator/core@10.1.1 @stryker-mutator/vitest-runner@10.1.1   (Vitest's)
JEST_MUTATE_DIR=/path/to/subway-at-e97c69136-with-stryker
VITEST_MUTATE_DIR=/path/to/subway-at-eddc55011-with-stryker
NODE_VERSION=26.13.1

# The database suites start the test database themselves (docker compose up --wait). On a slow
# machine, give its health check longer:
# export COMPOSE_FILE="docker-compose.yml:$here/harness/db-start-period.yml"
# Containers named for this run, so the e2e containers don't collide with others on the machine:
# E2E_COMPOSE_OVERRIDE=$here/harness/e2e-own-names.yml
# To run the database and e2e commands some other way (a container stack of your own), define:
# db_run() { your-wrapper "$@"; }

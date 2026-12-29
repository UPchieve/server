# UPchieve API Server and Worker

> Web app providing api endpoints and serving a SPA frontend.

[![Contributor Covenant](https://img.shields.io/badge/Contributor%20Covenant-v2.0%20adopted-ff69b4.svg)](CODE_OF_CONDUCT.md)

[Contributing Guide](https://gitlab.com/groups/upchieve/-/wikis/1-Community-Development)

## GITLAB

NOTE: Active development on this project has moved to https://gitlab.com/upchieve/subway, no more pushes should go straight to the Github repo.

## IMPORTANT: THE FRONTEND IS IN A SEPARATE REPOSITORY

This repository is the backend API server and queue worker only. To work on the frontend, you also need to follow [the readme for the frontend repo](https://gitlab.com/upchieve/application/high-line).

**Table of Contents**

- [UPchieve API Server and Worker](#upchieve-api-server-and-worker)
  - [GITLAB](#gitlab)
  - [IMPORTANT: THE FRONTEND IS IN A SEPARATE REPOSITORY](#important-the-frontend-is-in-a-separate-repository)
  - [Local Development](#local-development)
    - [Local Dependencies](#local-dependencies)
    - [Package Manager](#package-manager)
    - [App Dependencies](#app-dependencies)
    - [Prepare to run the server](#prepare-to-run-the-server)
    - [Run the app](#run-the-app)
      - [IMPORTANT: THE FRONTEND IS IN A SEPARATE REPOSITORY](#important-the-frontend-is-in-a-separate-repository-1)
    - [Database updates](#database-updates)
      - [Important files](#important-files)
      - [Package.json Scripts](#packagejson-scripts)
      - [Migrations](#migrations)
  - [Test Users](#test-users)
  - [Structure](#structure)
  - [Server](#server)
    - [Config](#config)
    - [Models](#models)
    - [Router](#router)
    - [Services](#services)
  - [Endpoints](#endpoints)
  - [Worker](#worker)
    - [Testing locally](#testing-locally)
  - [Socket IO Admin UI](#socket-io-admin-ui)

## Local Development

### Local Dependencies

The recommended tool for runtime version management is [`nvm`][nvm]. To use `nvm` on Windows, first install the appropriate Linux shell distribution using [`WSL`][wsl] (Windows Subsystem for Linux). We currently run on Node v26.13.1, you can switch to this using

```shell
$ nvm install v26.13.1 && nvm use v26.13.1
$ npm install -g corepack@0.36.0 && corepack enable pnpm
```

Node 26 ships without corepack, so the second line installs it and sets up pnpm. After switching Node versions using nvm, you will need to run `$ pnpm install`. Next install [`Docker`][Docker] and start according to their instructions for your operating system.

[nvm]: https://github.com/nvm-sh/nvm
[wsl]: https://docs.microsoft.com/en-us/windows/wsl/install-win10
[Docker]: https://www.docker.com/products/docker-desktop

### Package Manager

This project uses [pnpm](https://pnpm.io/) instead of npm. Once [installed](https://pnpm.io/installation), use `pnpm install <dependency>` to install dependencies, and `pnpm run <script>` to run scripts.

### Git Hooks
We have both pre-commit and pre-push Git hooks. When you first run `pn install`, Git will point to `.githooks` (which we do commit), via the `core.hooksPath` setting, when running hooks, instead of `.git/hooks` (which is not committed).

NEVER skip pre-push hooks. This runs the local secret scanner, and will save you from pushing a secret to our public repository. Not that you should have a secret in your local files anyways!

### Detecting Secrets
We use [Betterleaks](https://github.com/betterleaks/betterleaks) as part of pre-commit and pre-push steps to unsure we are not accidentally pushing secrets to our public repository.

The scanner runs in Docker, so there is nothing to install beyond Docker itself. The image is pulled automatically on first use, but to fetch it ahead of time, run:
```shell
pn secrets:setup
```

- **pre-commit** scans your staged changes.
- **pre-push** scans _every commit_ you are pushing that isn't on remote yet.
  - Purposefully set-up so a secret added in one commit and deleted in a later one (which would still expose the secret on remote!) **is caught**.

If the scanner detects a secret, don't just ignore or skip the command!

1. Is it actually a secret? REMOVE IT, and ask yourself why you were copying secrets into your code in the first place. Is there a process to be improved?
2. Is it not actually a secret? Add `// betterleaks:allow` as an in-line comment.

#### Pre-Push with Alternative VCS
**If you use an alternative VCS that does not support the Git pre-push hook, you are responsible for finding a solution.**

If you use jj (the Right Choice 🌠), a solution has been created for you already! Check out `bin/jj_pre_push.sh` for the shim to add to your `.bashrc` or equivalent.

### App Dependencies

On Linux systems you may need to install [`docker-compose` manually](https://docs.docker.com/compose/install/); on Windows and MacOS it ships with base docker. A docker-compose yaml specifies how to spin up Redis, PostgreSQL, PGAdmin and graffiti (the whiteboard server) containers to support the server, and also seeds the PostgreSQL database with test data.

1. Run the following command to start the containers

```shell
$ pnpm run dev:services
```

2. Confirm PostgreSQL is running and the database is properly seeded by making a query in a DB admin tool
   - connect via `$ psql --host 127.0.0.1 --port 5432 --username admin --dbname upchieve` and password `Password123` OR
   - use PGAdmin at [`http://localhost:80`](http://localhost:80) with username `admin@upchieve.org` and password `Password123`

When you want to stop and remove the containers, run:

```shell
$ docker-compose --profile dev down -v
```

### Prepare to run the server

1. Set local environment variables by installing 1Password and Doppler CLIs.
Instead of copying secrets to an unencrypted `.env` file, we inject the **dev** secrets when starting up the local Node server with `pnpm run dev:backend` using a Doppler service token (scoped to read-access of the dev secrets only) stored in 1Password engineering vault.

You'll need read access to the `engineering` vault in 1Password, and to login to 1Password from the CLI before starting the server. Since we use a Doppler service token, you do **not** need to login to Doppler.

2. Confirm the database container dependencies above are running with `docker ps`.
3. (optional) Run `pnpm run dev:worker` to start the worker process. The dev worker will automatically attempt to connect to your local Redis instance and read jobs from there. Additionally, you can run `pnpm run add-cron-jobs` to add all repeatable jobs to the job queue.

### Run the app

#### IMPORTANT: THE FRONTEND IS IN A SEPARATE REPOSITORY

This repository is the backend API server and queue worker only. To work on the frontend, you also need to follow [the readme for the frontend repo](https://gitlab.com/upchieve/application/high-line).

Once you have the dependencies running and installed, you can run the following

```
$ pnpm run dev:backend
```

to start the dev server and a watch for changes to the server code. Once you also have the frontend running you can visit http://localhost:8080 and you're good to go!

### Database updates

If you change anything in the `.sql` files in `server/models`, run [`pnpm run pgtyped`](https://pgtyped.vercel.app/) to pick up the changes and regenerate the associated `.ts` files. This generates typescript versions of the queries that can be referenced in code, as well as entity types. It reads your local db, so if another branch's migrations are in there, run `pnpm run pgtyped:check` instead, which uses this branch's `schema.sql`.

#### Important files

All database administration files live in `/database`. The `db_init` directory houses files used to bring up a fresh database for local dev or staging. To bring up a fresh database run:

1. `schema.sql` to create the UPchieve schema
2. `auth.sql` to create relevant app roles and grant them permission over the schema
3. `test_seeds.sql` to fill the db with static seeds and test data for local development
4. `seed_migrations.sql` to populate the `public.seed_migrations` table so we know how to apply future seed migrations

#### Package.json Scripts

1. `db:reset`: resets the local postgres container's `pchieve` database to an empty state
2. `db:schema`: applies `db_init/schema.sql` to the local db
3. `db:auth`: applies `db_init/auth.sql` to the local tb
4. `db:seeds`: applies `db_init/test_seeds.sql` to the local db
5. `db:reset-schema`: runs 1-3 above
6. `db:reset-seeds`: runs 1-4 above; equivalent to restarting the docker container
7. `db:dump`: rebuilds `schema.sql`, `test_seeds.sql`, and `seed_migrations.sql` from main's copies plus this branch's migrations and seed updates. It doesn't read your local db, so add new test data to `test_seeds.sql` by hand, after your last dump. Until that's on main, another dump drops it
8. `db:schema-new`: creates a new blank schema migration (same as `dbmate new`)
9. `db:seeds-new`: creates a new blank seed migration (same as `dbmate new`)
10. `db:schema-up`: applies any pending schema migrations without writing out the new schema
11. `db:schema-down`: rollsback the most recent applied schema migration without writing out the new schema
12. `db:seeds-up` applies any pending seed migrations

Every one of these talks to `localhost:5432` unless `PGHOST` or `PGPORT` says otherwise. Set them to point the whole set — dbmate, psql, pg_dump and pgtyped alike — at a different database:

```bash
PGPORT=5932 pnpm run db:schema-up
```

This matters when you run more than one stack at a time, since each gets its own postgres on its own port. Without it, a migration run from a second checkout silently lands in the first one's database.

`db:dump` and `pgtyped:check` build a database of their own, so if nothing is running there they start a throwaway Postgres.

#### Migrations

When writing a schema migration include both rollout and rollback instructions - for example:

```sql
-- migrate:up
ALTER TABLE upchieve.schools
  ADD COLUMN legacy_city_name text;

-- migrate:down
ALTER TABLE upchieve.schools
  DROP COLUMN legacy_city_name;
```

Test that the rollback script actually works by running `pnpm run db:schema-down`. Note that a `seeds-down` script does not exist because writing reversible seed migrations is often mroe trouble than it's worth.

Notes:

- If the database/schema end up in an irrecoverable state, you can drop everything with `pnpm run db:reset-seeds` to get the database to a fresh state (alternatively destroy and rebuild the container)
- After verifying the migrations are good dump the schema and data for the next developer with `pnpm run db:dump`
- Everything in `db_init` is programmatically generated and can be ignored in diff examinations, except test data added to `test_seeds.sql` by hand
- `dbmate` keeps track of migrations that have been run in the `schema_migrations` table. This ensures that migrations are only ever run once.
- When writing migrations do not use `IF EXISTS` and `IF NOT EXISTS` checks, we want incorrect migrations explicitly fail. For example: running a migration that tries to create another `users` table should fail. With `IF EXISTS` it instead will run but silently do nothing.

## Test Users

The database is populated with the following users for local development:

| email                     | password      | properties                                             |
| :------------------------ | :------------ | ------------------------------------------------------ |
| `student1@upchieve.org`   | `Password123` | approved school                                        |
| `student2@upchieve.org`   | `Password123` | partner student, approved school                       |
| `student3@upchieve.org`   | `Password123` | partner student, no school                             |
| `volunteer1@upchieve.org` | `Password123` | approved, onboarded, partner volunteer                 |
| `volunteer2@upchieve.org` | `Password123` | approved, onboarded, gets special reporting            |
| `volunteer3@upchieve.org` | `Password123` | approved, onboarded, open sign up, different time zone |
| `volunteer4@upchieve.org` | `Password123` | approved, not onboarded                                |
| `volunteer5@upchieve.org` | `Password123` | not approved, not onboarded                            |
| `volunteer6@upchieve.org` | `Password123` | admin                                                  |
| `teacher1@upchieve.org`   | `Password123` | approved school                                        |
| `teacher2@upchieve.org`   | `Password123` | partner school                                         |

## Structure

The app is split into two components, the server/worker, and the frontend Vue SPA.

Server code is found in the `server` directory, and SPA code in a [separate repository](https://gitlab.com/upchieve/application/high-line).

## Server

The `server` folder of the repository provides the bootstrap file `main.ts` and a
package definitions file.

### Config

`config.ts` contains a map of configuration keys for running the server. All
keys and sensitive information should be placed in this file.

### Models

Model definitions that map to database models, along with related methods to act
on those models, such as parsing, validation, and data transformations. Ideally models are
encapsulated in their files, and only expose methods that return interfaces of data,
rather than actual Mongo Documents. We are in the process of migrating to this
practice across all models.

### Router

Directory structure mimics the endpoint structure exposed by the server. Each
file provides one or more endpoint routes, responsible for request
acceptance/rejection and error handling.

### Services

Routes use services to perform the business logic of the server, providing
separation of concerns: the services have no need to be aware of how the
endpoints work. Instead, a controller provides ways to allow the routes to
trigger something (a user update, e.g.).

## Endpoints

See all current endpoints in the [Swagger UI](./server/swagger/swagger.yaml) documentation

If you have the local backend dev running you can go [here](https://localhost:3000/docs) for a local version.

## Worker

Our application runs several asynchronous jobs. These jobs are put into a queue, managed by [BullMQ](https://github.com/OptimalBits/bull), that lives in a Redis instance.
These jobs might be triggered programmatically, on a schedule, or manually using BullMQ's UI called TaskForce.sh.

- Job definitions live in `worker/jobs`
- Jobs need to be registered in the jobProcessors list in `worker/jobs/index.ts`

There are three ways to enqueue jobs:

- Schedule them in `worker/jobs/addScheduledJobs.ts`, which will insert them into the local Redis database. Do this for jobs that need to repeat regularly.
- Programmatically (example: search code base for `QueueService.add(...)`)
- Manually using the TaskForce.sh UI (Ask a teammate to add you!)
  - Go to TaskForce -> Dashboard -> Production queue -> "Add a new job"

### Testing locally

For service integration tests, run `pnpm dev:test:integration` with Docker running.
This starts the E2E services, runs the tests, and stops the services. To run only
the tests against already-running services, use `pnpm test:integration`. The
E2E service setup removes its test database volume when it starts and stops.

The separate `pnpm test:integration:live` suite calls live providers, requires
1Password and Doppler credentials, and can incur charges. When it passes, it
saves Bedrock's and Foundry's replies in `server/tests/fakes/recordings`, which
the other tests answer from.

You can run the worker queue locally as well as enqueue specific jobs:

- To run the queue, do `pnpm run dev:worker`
- To enqueue jobs locally, we use the script `server/scripts/testing-jobs.ts`
  - Simply edit the value of `jobToQueue` with the job you want
- Then, in another terminal, run the script to enqueue the job: `pnpm exec ts-node server/scripts/testing-jobs.ts`
- To connect your local Redis instance to Taskforce.sh, copy the [connection token here](https://taskforce.sh/account/token) then run the following command:
  `pnpx taskforce-connector --team "Engineering" -n "<your name> local" -t connection-token-goes-here`

## Socket IO Admin UI

You can visualize the state of the application's sockets using the [Socket IO Admin UI](https://socket.io/docs/v4/admin-ui/). In non-development environments, you will need to authenticate to view the UI. See 1Pass for login instructions.

## Deploying hotfixes

If you're in a situation where you need to rush a deploy out and don't want to wait for tests to pass, here's what you do:

1. Open your MR.
2. In the GitLab UI, cancel the pipeline that gets automatically created.
3. Create a new pipeline by clicking Run pipeline -> **Run pipeline with modified values**
4. Add the `TEST_DISABLED` variable and set the value to a brief reason for our own tracking purposes.
5. Done. Now the pipeline will run and skip the tests.
6. Repeat 2-5 once your MR is merged into main.

A technical note: when TEST_DISABLED is set, test_backend is left out of the pipeline. The deploy jobs list test_backend under `needs`, which would normally make the pipeline fail because the job is missing, but setting it to `optional: true` lets the deploys run without it. When tests do run, the deploys still wait for them and won’t run if they fail.

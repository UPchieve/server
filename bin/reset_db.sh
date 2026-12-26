#! /usr/bin/env bash

# exit with nonzero code on any errors
set -o errexit

PGPASSWORD=Password123 dropdb -h "${PGHOST:-localhost}" -p "${PGPORT:-5432}" -U admin -w --if-exists --force upchieve 1> /dev/null
PGPASSWORD=Password123 psql -w -h "${PGHOST:-localhost}" -p "${PGPORT:-5432}" -d postgres -U admin -c "create database upchieve;" 1> /dev/null

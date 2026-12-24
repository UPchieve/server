#! /usr/bin/env bash
set -e

npx pgtyped -c pgtyped.config.json

if ! git --no-pager diff --exit-code -- "*.queries.ts"; then
  echo "Changes made by pgtyped, please stage the files and try again."
  exit 1
fi

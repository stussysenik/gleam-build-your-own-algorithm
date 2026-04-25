#!/usr/bin/env sh
set -eu

gleam test
gleam run -m lustre/dev build
bun run test:api
bun run test:e2e

test -f dist/index.html
ls dist/*.js >/dev/null 2>&1
test -f dist/style.css
test -f dist/tokens.css
test -f dist/important.css
test -f dist/components.css
test -f backend/config.ru

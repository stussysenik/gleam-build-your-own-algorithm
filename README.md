# Build Your Own Algorithm

A Gleam/Lustre frontend and Rails API that turn the BYOA product shape into a small, inspectable, two-runtime system.

## Table of Contents

- [Why This Exists](#why-this-exists)
- [What Is True Now](#what-is-true-now)
- [Architecture](#architecture)
- [Quick Start](#quick-start)
- [Command Surface](#command-surface)
- [API Surface](#api-surface)
- [Design System](#design-system)
- [OpenSpec](#openspec)
- [Constraints](#constraints)
- [Repo Map](#repo-map)

## Why This Exists

This repo exists to make BYOA teachable.

The original Redwood product has a strong product shape and visual language, but it is tied to a much larger service stack. This port keeps the interesting parts explicit:

- a typed Gleam/Lustre UI
- a small Rails API with SQLite persistence
- immutable frontend state and clear reducer boundaries
- a local design-system surface at `/storybook`
- OpenSpec slices that explain why each batch was added

The point is not to recreate the full production backend. The point is to preserve the product ideas while shrinking the stack enough that one person can read the whole thing, run it locally, and change it without guessing.

## What Is True Now

- The frontend is still Gleam/Lustre.
- The backend now owns cards, links, spaces, review items, and lightweight auth under `backend/`.
- The frontend hydrates from Rails through `/api/v1/bootstrap` and writes card/review/auth changes through HTTP effects instead of local repository mutations.
- The in-browser AI seam is still intentionally local. Persistence moved to Rails; metadata suggestion did not.
- `bun run dev:full` is the main “run the actual app” command.

## Architecture

There are two explicit runtimes:

1. Gleam/Lustre on `http://localhost:1234`
2. Rails API on `http://127.0.0.1:3000`

The frontend owns:

- routing
- reducer state
- search/filtering
- graph presentation
- design tokens and storybook
- local AI helpers

The backend owns:

- seeded archive records
- CRUD for cards
- links, spaces, and review-item reads
- auth signup/login validation
- the bootstrap payload used to hydrate the frontend

The seam is deliberate: views stay pure, reducers stay typed, and side effects sit in narrow adapter modules such as [src/byoa/api.gleam](/Users/s3nik/Desktop/gleam-build-your-own-algorithm/src/byoa/api.gleam).

## Quick Start

```sh
bun run setup:api
bun run dev:full
```

Then open `http://localhost:1234`.

Use one of the seeded accounts:

```text
builder@example.com
123456

admin@example.com
admin
```

If you only want the frontend bundle or design-system work, `bun run dev` still starts Lustre without Rails, but sign-in and persisted mutations require the API to be running.

## Command Surface

```sh
bun run dev        # Lustre dev server only
bun run dev:api    # Rails API only
bun run dev:full   # Both runtimes
bun run setup:api  # Bundle, prepare DB, seed data
bun run test:api   # Rails/API smoke validation
bun run test:e2e   # Headless Playwright route/design smoke tests
bun run test       # Gleam tests
bun run build      # Dist build
bun run repro      # Full validation pass
```

Raw fallback:

```sh
gleam run -m lustre/dev start
gleam test
gleam run -m lustre/dev build
```

## API Surface

- `GET /api/v1/bootstrap`
- `GET /api/v1/health`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/signup`
- `GET /api/v1/cards`
- `POST /api/v1/cards`
- `PATCH /api/v1/cards/:id`
- `GET /api/v1/links`
- `GET /api/v1/spaces`
- `GET /api/v1/spaces/:id`
- `GET /api/v1/review_items`
- `PATCH /api/v1/review_items/:id`
- `POST /api/v1/review_items/:id/apply`
- `POST /api/v1/review_items/:id/dismiss`
- `GET /api/v1/export`

The frontend boot path currently uses `bootstrap`, and mutation paths use auth/cards/review endpoints directly.

## Design System

The app includes a first-class in-app Storybook route at `/storybook`.

- Token source: [src/theme/tokens.json](/Users/s3nik/Desktop/gleam-build-your-own-algorithm/src/theme/tokens.json)
- Local design contract: [DESIGN.md](/Users/s3nik/Desktop/gleam-build-your-own-algorithm/DESIGN.md)
- Figma variable mapping: [docs/figma-variables.md](/Users/s3nik/Desktop/gleam-build-your-own-algorithm/docs/figma-variables.md)
- Shared UI primitives: [src/byoa/ui.gleam](/Users/s3nik/Desktop/gleam-build-your-own-algorithm/src/byoa/ui.gleam)
- Storybook surface: [src/byoa/storybook.gleam](/Users/s3nik/Desktop/gleam-build-your-own-algorithm/src/byoa/storybook.gleam)

## OpenSpec

OpenSpec is the planning surface for this repo. The important slices are:

- [openspec/changes/port-route-level-parity/proposal.md](/Users/s3nik/Desktop/gleam-build-your-own-algorithm/openspec/changes/port-route-level-parity/proposal.md)
- [openspec/changes/setup-bun-dev-workflow/proposal.md](/Users/s3nik/Desktop/gleam-build-your-own-algorithm/openspec/changes/setup-bun-dev-workflow/proposal.md)
- [openspec/changes/introduce-rails-api-backend/proposal.md](/Users/s3nik/Desktop/gleam-build-your-own-algorithm/openspec/changes/introduce-rails-api-backend/proposal.md)
- [openspec/changes/wire-frontend-to-rails-api/proposal.md](/Users/s3nik/Desktop/gleam-build-your-own-algorithm/openspec/changes/wire-frontend-to-rails-api/proposal.md)

If you want to continue the project, start there before adding new code.

## Constraints

- Host Ruby is `2.6.10`, so the backend is pinned to Rails `6.0.6.1` with compatible gems. That is a compatibility bridge, not the desired long-term stack.
- Auth is intentionally lightweight. It validates against persisted users but does not implement a full session/token system.
- The AI assistant remains browser-local by design in this batch.
- Headless route/design checks now live under Playwright so direct-path regressions such as `/login` and `/storybook` can be caught automatically.
- The repo directory currently has no `.git` metadata in this workspace copy, so git landing steps depend on restoring the actual repository root first.

## Repo Map

- `src/`: Gleam/Lustre app and adapter seams
- `assets/`: token, foundation, and component CSS
- `backend/`: Rails API, schema, seeds, and controllers
- `scripts/`: root orchestration scripts
- `openspec/`: change proposals, designs, and task slices
- `docs/`: design-system reference notes
- `SESSION.md` and `SESSION.json`: narrative and machine-readable session history

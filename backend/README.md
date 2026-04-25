# BYOA Backend

Rails API for the Gleam BYOA port.

## Table of Contents

- [Why This Exists](#why-this-exists)
- [Current Role](#current-role)
- [Data Model](#data-model)
- [Endpoints](#endpoints)
- [Boot And Seeds](#boot-and-seeds)
- [Constraints](#constraints)

## Why This Exists

The frontend reached route and UI parity before it had real persistence. This backend exists so the archive can stop pretending:

- cards can be created and updated
- review items can be applied or dismissed
- spaces and links come from a database instead of only seed modules
- auth flows hit a real server boundary

It stays intentionally small so the repo remains readable end to end.

## Current Role

The Rails app is responsible for:

- lightweight signup/login
- bootstrap hydration for the frontend
- persisted cards, links, spaces, and review items
- JSON endpoints that map closely to the frontend types

The frontend is still the primary application shell and still renders export previews plus local AI suggestions on its side of the seam.

## Data Model

- `users`
- `cards`
- `links`
- `spaces`
- `review_items`

The schema keeps the existing BYOA string identifiers for cards, spaces, and review items so the frontend wire format can stay close to the original local model.

## Endpoints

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

`bootstrap` exists specifically to keep frontend hydration simple and explicit.

## Boot And Seeds

From the repo root:

```sh
bun run setup:api
bun run dev:api
```

Seeded login:

```text
builder@example.com
123456
```

The backend enables CORS for `http://localhost:1234` and `http://127.0.0.1:1234` so the Lustre dev server can talk to it directly during local development.

## Constraints

- Ruby is pinned to `2.6.10` on this machine.
- Rails is pinned to `6.0.6.1` to stay compatible with that Ruby version.
- Auth is deliberately minimal and should be treated as a development bridge, not a production security model.

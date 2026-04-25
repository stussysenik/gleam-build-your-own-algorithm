# Design: Gleam Frontend + Rails API

## Summary

The system is now split into two explicit runtimes:

- Gleam/Lustre frontend on port `1234`
- Rails API on port `3000`

The backend mirrors the current frontend domain almost directly so adapter work
stays mechanical.

## Data Model

- `users`
- `cards`
- `links`
- `spaces`
- `review_items`

The schema uses the existing BYOA string ids for cards, spaces, and review
items. That keeps the future frontend adapter simple because the wire format can
match the current local model.

## API Surface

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

## Runtime Constraint

The host Ruby is `2.6.10`, so the backend is pinned to Rails `6.0.6.1` and a
compatible gem set under `.rails-bootstrap/`. This is a compatibility bridge,
not the final infrastructure target.

## Follow-On Work

1. Replace frontend local data and local auth with API-backed adapters.
2. Move AI requests behind Rails endpoints instead of browser-local FFI.
3. Upgrade Ruby and Rails to a supported modern stack once the host toolchain is
   ready.

# Design: Frontend HTTP Adapters Over Explicit Reducers

## Summary

The Lustre app keeps its reducer-owned model, but the source of truth for archive data moves to Rails.

The key rule stays intact:

- reducers remain pure and typed
- views remain presentational
- HTTP effects sit in a narrow adapter module

## Boot Flow

On startup, the frontend requests `GET /api/v1/bootstrap`.

That payload contains:

- `cards`
- `links`
- `spaces`
- `review_items`

The app can still render seeded placeholder data while the API is booting, but the first successful bootstrap replaces that snapshot with backend state.

## Mutation Flow

- login/signup -> Rails auth endpoints
- save capture -> `POST /api/v1/cards`
- archive/restore/trash actions -> `PATCH /api/v1/cards/:id`
- review apply/dismiss -> review-item member endpoints

After a successful mutation, the reducer applies the matching state transition locally and then triggers a background bootstrap refresh to keep frontend and backend aligned.

## Rationale

This keeps the frontend responsive without pushing business logic into views or inventing a heavy client cache layer for a tiny dataset.

## Constraints

- No persistent browser session yet
- No server-side AI yet
- Rails remains pinned to a Ruby-2.6-compatible stack

# Proposal: Introduce Rails API Backend

## Why

The Gleam rewrite now covers the product shell well, but it still runs on
in-memory seed data. To move toward a real product shape, the repo needs a
backend that can own cards, spaces, review items, and authentication flows.

Rails is the pragmatic choice here because it gives us:

- quick API scaffolding
- SQLite-backed persistence now
- a clean path to jobs, admin surfaces, and richer auth later

## What Changes

- Add a Rails API app under `backend/`.
- Mirror the existing Gleam BYOA domain into Rails models and seed data.
- Add JSON endpoints for health, auth, cards, links, spaces, review items, and export.
- Add repo scripts so frontend and backend can run together from the same root.

## Non-Goals

- Production-grade auth/session security in this first slice
- Full frontend integration of all data calls inside Gleam
- Upgrading the machine's Ruby toolchain in this same batch

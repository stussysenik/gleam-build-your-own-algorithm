# Tasks

## Phase 1: Scaffold

1. Add a Rails API app under `backend/`.
2. Pin Ruby-compatible gem versions and establish a runnable bundle path.
3. Add setup and dev scripts at the repo root.

## Phase 2: Domain Port

4. Create Rails models and schema for users, cards, links, spaces, and review
   items.
5. Seed the backend with the same baseline data the Gleam app currently uses.
6. Expose JSON endpoints that match the current frontend shape closely.

## Phase 3: Validation

7. Add a backend smoke test runnable from the repo root.
8. Extend `repro.sh` so frontend and backend validation both run.

## Phase 4: Remaining Integration

9. Replace the frontend local repositories with HTTP adapters.
10. Route AI work through Rails-backed endpoints.
11. Upgrade the Ruby/Rails toolchain once the machine can support a modern Rails release.

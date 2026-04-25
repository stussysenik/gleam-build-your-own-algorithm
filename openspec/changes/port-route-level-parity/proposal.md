# Proposal: Port Route-Level BYOA Parity

## Why

The current Gleam/Lustre rewrite only covers the signed-in archive shell:
library, spaces, graph, serendipity, and settings. The Redwood source app also
ships additional first-class product surfaces and states:

- marketing landing
- login and signup
- home/archive/trash distinctions
- individual space detail
- review queue
- theme editor

Without those surfaces, the rewrite preserves the design language but not the
full application shape.

## What Changes

- Add typed local-state routes for the remaining major Redwood surfaces.
- Keep the port local-first and in-memory: no GraphQL, Prisma, Supabase, or
  enrichment worker dependencies in this batch.
- Introduce seed data for archived and trashed cards, review items, and richer
  spaces so the missing surfaces are navigable and demonstrable.
- Preserve the existing app shell while adding a guest-facing landing/auth shell.

## Non-Goals

- Real authentication
- Backend persistence
- Full feature parity with Redwood services
- Browser-history routing in this batch if it materially expands the diff beyond
  the route-surface port itself

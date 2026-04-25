# Design: Port Route-Level BYOA Parity

## Feature Summary

The Gleam rewrite should preserve the shape of the full BYOA product, not only
its signed-in archive shell. The primary audience remains visual designers,
researchers, and creatives building a private reference corpus that must feel
calm, dense, and precise rather than dashboard-like.

## Primary User Action

The user should be able to move through the whole product narrative:
discover the product, enter the app, browse and recover cards, inspect spaces,
jump into the graph, review metadata suggestions, and tune the visual system.

## Design Direction

Use the Redwood design context as the stable north star:

- crystalline
- deliberate
- connective

This means:

- content first, chrome second
- light by default, dark graph always available
- blue-biased neutrals and restrained accents
- dense but touch-safe layouts
- zero ornamental components without an information role

## Layout Strategy

- Guest state: one-column editorial hero plus preview grid.
- Signed-in state: persistent shell with sidebar, search, metrics, and route body.
- High-signal surfaces use the same card language to teach reuse:
  library, archive, trash, space detail, and editor preview all reuse the same
  card object with different filters and actions.

## Key States

- Landing
- Login
- Signup
- Signed-in home
- Archive
- Spaces index
- Space detail
- Graph
- Serendipity
- Review empty
- Review item present
- Trash recoverable
- Settings and editor
- Not found

## Interaction Model

- All navigation is driven by explicit screen messages.
- Card movement is a pure state transition between `Active`, `Archived`, and
  `Trashed`.
- Review resolution is a pure state transition that either applies or discards
  a suggestion.
- Search and focus-tag filters are orthogonal so the graph language remains
  visible across surfaces.

## Content Requirements

- All visible copy continues to flow through `src/byoa/messages.gleam`.
- Typed seed data must include:
  - active, archived, and trashed cards
  - spaces
  - links
  - review items
- Comments should explain reducer boundaries and the shared visual system where
  that helps a human reader learn the architecture.

## Recommended References

- `/Users/s3nik/Desktop/redwood-mymind-clone-web/.impeccable.md`
- `/Users/s3nik/Desktop/redwood-mymind-clone-web/VISION.md`
- `/Users/s3nik/Desktop/redwood-mymind-clone-web/ROADMAP.md`

## Open Questions

- Whether to add browser-history routing in the next batch or keep the port as a
  pure internal-state SPA until persistence lands.
- How much of the Redwood theme system should move from “editor preview” to
  first-class app settings without inflating local-state complexity.
- Which backend-adapter seam should be introduced first: auth, card CRUD, or
  search.

## Validation

- `gleam format --check .`
- `./repro.sh`

# Tasks

## Phase 1: Route Parity

1. Add typed screen and seed-data support for missing Redwood app surfaces.
2. Implement guest landing and auth views with in-memory transitions.
3. Implement home/archive/trash/space/review/editor surfaces inside the Lustre app shell.
4. Verify formatting and the existing build script.

## Phase 2: Navigation Fidelity

5. Introduce browser URL and history sync for the screen model.
6. Split route parsing/formatting into a small pure module so screen transitions
   stay separate from view code.
7. Add route-oriented tests for auth gating, invalid paths, and deep links to
   spaces.

## Phase 3: Product Behavior Parity

8. Port add/save flows into typed commands with local reducers first, then add
   an adapter seam for real persistence.
9. Expand card actions to cover restore, archive, delete, and collection
   management without embedding workflow rules into tile components.
10. Flesh out review editing, not just apply/dismiss, while keeping review items
    as data rather than hidden form state.

## Phase 4: Graph And Discovery Depth

11. Port richer graph focus, filters, and list/detail affordances from Redwood.
12. Add the next graph roadmap slice in order of value:
    pinboard, user edges, cluster annotations, or renderer controls.
13. Preserve the rule that shared tags lead the explanation of any connection.

## Phase 5: Backend Adapters

14. Introduce small boundary modules for:
    - auth
    - card repository
    - search
    - review queue
    - export
15. Keep the reducers pure and let adapter modules translate side effects into
    typed messages.

## Phase 6: Verification And Teaching Value

16. Add route and reducer tests for card-status transitions, auth gating, and
    review application.
17. Keep short human comments only around architecture boundaries, not obvious
    assignments.
18. Continue logging progress in `SESSION.md` and `SESSION.json` after each
    validated batch.

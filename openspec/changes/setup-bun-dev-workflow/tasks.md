# Tasks

## Phase 1: Local Commands

1. Add a minimal `package.json` with Bun script wrappers for dev, build, test,
   and repro.
2. Verify Bun is installed and the wrapper commands execute in the current
   environment.

## Phase 2: Developer Guidance

3. Update README so the shortest path to running the app is `bun run dev`.
4. Document the raw Gleam fallback command so the workflow is still legible
   without Bun.

## Phase 3: Next Slice Planning

5. Record the remaining polish scope as OpenSpec follow-on work:
   - final design-system verification pass
   - optional browser smoke coverage
   - decision on whether Storybook remains secondary or becomes a primary
     teaching route

# Design: Bun As A Thin Entry Layer

## Summary

Use Bun only as a task runner. Gleam and Lustre remain the source of truth for
the app runtime, build output, and hot-reload workflow.

## Command Mapping

- `bun run dev` -> `gleam run -m lustre/dev start`
- `bun run build` -> `gleam run -m lustre/dev build`
- `bun run test` -> `gleam test`
- `bun run repro` -> `./repro.sh`

## Architectural Rule

The project stays pure in its important boundaries:

- UI and behavior remain in Gleam/Lustre
- tokens remain in CSS and token JSON
- OpenSpec remains the planning surface
- Bun only shortens human-facing commands

## Follow-On Scope

After the Bun wrapper lands, the remaining product work is mostly polish and
teaching-value work:

1. Add a final OpenSpec slice for design-system verification states.
2. Decide whether `/storybook` should become the default post-login teaching
   surface or remain a secondary route.
3. Add a lightweight browser smoke-test script only if the project starts
   accumulating regressions that unit tests do not catch.

## Validation

- `bun run test`
- `bun run build`
- `bun run repro`

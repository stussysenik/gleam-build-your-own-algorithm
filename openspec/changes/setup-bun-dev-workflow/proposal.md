# Proposal: Setup Bun Dev Workflow

## Why

The Gleam BYOA port already builds and runs, but the repo still requires the
developer to remember raw Gleam commands. That adds friction precisely where the
project now wants to be easy to run, demo, and iterate on.

The immediate need is a stable command surface:

- `bun run dev`
- `bun run build`
- `bun run test`
- `bun run repro`

This keeps local operation simple without introducing a second runtime or
changing the canonical Lustre/Gleam build flow.

## What Changes

- Add a minimal `package.json` with Bun scripts that wrap the existing Gleam
  commands.
- Document the Bun workflow in the README.
- Capture the final remaining polish work in OpenSpec so the next slice is
  explicit rather than conversational.

## Non-Goals

- Adding React, Vite, Rails, or a second frontend toolchain
- Replacing the Lustre dev server
- Adding npm dependencies just to alias shell commands

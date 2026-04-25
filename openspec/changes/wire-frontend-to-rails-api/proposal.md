# Proposal: Wire Frontend To Rails API

## Why

The repo already had the two runtimes, but the frontend was still mostly acting like the backend did not exist. That left the architecture in an awkward middle state:

- Rails persisted the archive
- the Gleam app still wrote to local reducers as if persistence were fake
- the README could not honestly say the product was API-backed

This slice closes that gap.

## What Changes

- Add a frontend bootstrap adapter for cards, links, spaces, and review items.
- Replace local auth submission with Rails-backed login/signup effects.
- Replace local card capture/status writes with Rails-backed mutations.
- Replace review apply/dismiss writes with Rails-backed mutations.
- Document the resulting two-runtime architecture at the repo root.

## Non-Goals

- Full session or token auth
- Server-side AI suggestions
- A production-ready Rails stack upgrade in the same batch

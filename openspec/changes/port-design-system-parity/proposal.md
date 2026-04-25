# Proposal: Port Design System Parity from Redwood Reference

## Summary

Bring the full visual design system from `redwood-mymind-clone-web` into the Gleam app — 1:1 parity on typography, theming, animation, surfaces, and component styling. The reference app has 9 themes, 6 skins, 5 typography pairings, physics-based animations, and a rich surface/interaction system. The Gleam app currently has Light/Dark + 4 accents with Work Sans/Literata. We're closing this gap entirely.

## Motivation

The Gleam app is functionally complete (all 15 routes work, CRUD round-trips, auth) but visually thin compared to the reference. The reference's design is the canonical "human ergonomics" direction — warm typography, fluid animations, layered surfaces, and editorial personality. This change makes the Gleam app feel identical to the reference at the rendering composite level.

## Scope

### In Scope
1. **Theme engine** — Port all 9 theme token blocks (`default`, `byoa`, `brutalist`, `neubrutalism`, `muji`, `glassmorphism`, `nasa`, `nord`, `retro-terminal`) as CSS `[data-theme]` blocks
2. **Skins** — Port all 6 skins (`default`, `shadcn`, `material`, `brutalist`, `glassmorphic`, `native`) as `[data-skin]` blocks
3. **Typography pairings** — Port all 5 pairings (`editorial`, `technical`, `warm`, `helvetica`, `inter`) with self-hosted WOFF2 font files
4. **Animation system** — Port all physics-based animations, stagger, shimmer, modal transitions, card-arrive, serendipity slide, tag-appear
5. **Surface system** — Port the full `--surface-*`, `--border-*`, `--shadow-*`, `--glow-*` token palette
6. **Component CSS parity** — Align `.card-base`, `.feed-card-shell`, `.feed-list-item`, `.tag-pill`, `.tactile-btn`, `.hover-lift`, surface classes, mobile layout classes
7. **Settings page** — Add theme picker, skin picker, typography pairing selector to the Gleam Settings screen
8. **TDD** — Write CSS token validation tests + Playwright visual regression tests

### Out of Scope
- Porting platform-specific card components (Twitter, Instagram, etc.)
- Porting WebGL/Three.js graph renderer
- Porting GraphQL/Supabase data layer
- Porting local AI pipeline (Transformers.js, DSPy)
- Porting export builder CSV/JSONL logic
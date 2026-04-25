# BYOA DESIGN.md

This local file overrides the global design manifest for the Gleam BYOA port.

## 1. The Vibe
- Tone: Editorial, observatory-like, calm under density
- Visual Metaphor: A research desk that can collapse into a constellation map
- Core Principle: Knowledge first, chrome second
- Audience:
  People curating a private research archive of links, notes, books, and media.
- Primary Jobs:
  Save fragments quickly, recover them later, and explain relationships through tags before any backend exists.

## 2. Color Palette
- Primary: `oklch(58% 0.16 255)` for the default cobalt signal
- Secondary: `oklch(48% 0.025 248)` for low-emphasis copy
- Background: `oklch(97% 0.01 248)` light canvas
- Surface: `oklch(94.5% 0.012 248)` panels and cards
- Success/Ready: driven from accent tokens
- Warning: `oklch(53% 0.10 80)`
- Error: `oklch(46% 0.14 20)`

## 3. Typography
- Display: `Sora`
- Body: `Public Sans`
- Monospace: `JetBrains Mono`
- Rule:
  Display type is reserved for titles and card headlines. Body copy stays restrained and readable.

## 4. Spacing & Geometry
- Base unit: `4px`
- Spacing scale:
  `4 8 12 16 24 32 48 64`
- Radius:
  `6px 14px 24px 999px`
- Layout:
  Grid and flex only. No decorative absolute positioning outside the graph stage.

## 5. Workflow
### Phase A: Token Studio Sync
1. Export tokens into [src/theme/tokens.json](/Users/s3nik/Desktop/gleam-build-your-own-algorithm/src/theme/tokens.json).
2. Mirror generated CSS variables in [assets/tokens.css](/Users/s3nik/Desktop/gleam-build-your-own-algorithm/assets/tokens.css).

### Phase B: Figma Variables
1. Use the exact mapping in [docs/figma-variables.md](/Users/s3nik/Desktop/gleam-build-your-own-algorithm/docs/figma-variables.md).
2. Keep `Light` and `Dark` modes aligned with `[data-theme]` selectors.

### Phase C: Storybook
1. The Storybook surface lives in-app at `/storybook` so the Gleam component model stays canonical.
2. Reusable atoms live in [src/byoa/ui.gleam](/Users/s3nik/Desktop/gleam-build-your-own-algorithm/src/byoa/ui.gleam).
3. The compositional design-lab screen lives in [src/byoa/storybook.gleam](/Users/s3nik/Desktop/gleam-build-your-own-algorithm/src/byoa/storybook.gleam).

## 6. Constraints
- Do not add a second UI runtime beside Lustre just to host component docs.
- Do not hardcode raw colors in component files when a token can carry the meaning.
- Keep state changes explicit in the reducer; component modules stay pure and presentational.

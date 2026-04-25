# Tasks

## Phase 1: Foundation (CSS Token Layer)

- [ ] Task: Create `assets/fonts.css` with WOFF2 @font-face declarations for all 6 families (Playfair Display, Inter, IBM Plex Sans, Fraunces, Source Sans 3, JetBrains Mono) + Rubik Mono One
  - Acceptance: All 20+ @font-face rules load without 404s; browser renders each family
  - Verify: `bun run build` succeeds; open Storybook and check computed font-family on each pairing
  - Files: `assets/fonts.css`, `assets/fonts/*.woff2`

- [ ] Task: Copy all WOFF2 font files from reference `web/public/fonts/` into `assets/fonts/`
  - Acceptance: Every WOFF2 referenced in `fonts.css` exists on disk
  - Verify: `ls assets/fonts/*.woff2 | wc -l` matches expected count (~20)
  - Files: `assets/fonts/*.woff2`

- [ ] Task: Create `assets/themes.css` with all 9 theme token blocks
  - Acceptance: Each `[data-theme="name"]` block contains ~80 CSS custom properties; `default` theme matches reference exactly
  - Verify: Token validation script passes
  - Files: `assets/themes.css`

- [ ] Task: Create `assets/skins.css` with all 6 skin blocks
  - Acceptance: Each `[data-skin="name"]` block overrides card, chip, input, and button styles
  - Verify: Toggle skin attribute on `<html>` and see visual change
  - Files: `assets/skins.css`

- [ ] Task: Create `assets/typography.css` with all 5 pairing blocks
  - Acceptance: Each `[data-typography="name"]` block overrides `--font-display`, `--font-body`, `--font-ui`
  - Verify: Toggle typography attribute and see font change
  - Files: `assets/typography.css`

## Phase 2: Animation & Surface Layer

- [ ] Task: Create `assets/animations.css` with all keyframes and utility classes
  - Acceptance: All animation keyframes from reference ported; utility classes work when applied
  - Verify: Add `.animate-fade-up` test class in Storybook and see animation
  - Files: `assets/animations.css`

- [ ] Task: Expand `assets/tokens.css` with reference's full surface/border/shadow/glow/radius/scrollbar system
  - Acceptance: All `--surface-*`, `--border-*`, `--shadow-*`, `--glow-*`, `--radius-*`, `--scrollbar-*`, `--shimmer-*`, `--duration-*`, `--ease-*` tokens present
  - Verify: Token validation script passes
  - Files: `assets/tokens.css`

- [ ] Task: Expand `assets/components.css` with reference's full component classes
  - Acceptance: `.card-base`, `.feed-card-shell`, `.feed-list-item`, `.feed-card-label`, `.tag-pill`, `.tactile-btn`, `.hover-lift`, `.surface-*`, `.mobile-toolbar-grid`, `.app-shell`, `.app-header`, `.app-main`, `.app-bottom-nav` all present
  - Verify: Apply classes in Storybook and see visual match
  - Files: `assets/components.css`

- [ ] Task: Update `assets/important.css` with reference's full base styles
  - Acceptance: Body styles, scrollbar styles, focus styles, heading font-family, dark mode override, mobile-first layout all present
  - Verify: Visual regression test passes
  - Files: `assets/important.css`

- [ ] Task: Update `assets/style.css` import order to include all new CSS files
  - Acceptance: All CSS files load in correct cascade order (tokens → fonts → themes → skins → typography → important → animations → components)
  - Verify: `bun run build` succeeds
  - Files: `assets/style.css`

## Phase 3: Gleam View Layer

- [ ] Task: Extend theme type from `Light | Dark` to 9 theme variants
  - Acceptance: `Theme` type has 9 constructors; `update_model` handles `ThemeChanged` for all 9
  - Verify: `gleam test` passes
  - Files: `src/byoa/types.gleam`

- [ ] Task: Add `Skin` and `Typography` types to model
  - Acceptance: `Skin` type has 6 constructors; `Typography` type has 5 constructors; `Model` includes both fields
  - Verify: `gleam test` passes
  - Files: `src/byoa/types.gleam`, `src/byoa.gleam`

- [ ] Task: Add Msg variants for skin/typography changes and update model reducer
  - Acceptance: `SkinChanged(Skin)` and `TypographyChanged(Typography)` handled in `update_model`
  - Verify: `gleam test` passes
  - Files: `src/byoa.gleam`

- [ ] Task: Add browser FFI for skin and typography persistence
  - Acceptance: `persist_skin`, `load_skin`, `persist_typography`, `load_typography` all work via localStorage
  - Verify: Set skin in Settings; reload page; skin persists
  - Files: `src/byoa/browser_ffi.mjs`, `src/byoa/browser.gleam`

- [ ] Task: Update Settings view with theme/skin/typography pickers
  - Acceptance: Settings page shows 9 theme tiles, 6 skin tiles, 5 typography tiles; clicking each updates the UI immediately
  - Verify: Playwright test clicks each tile and verifies DOM attribute change
  - Files: `src/byoa.gleam` (settings view section)

- [ ] Task: Update `init_model` to load saved skin/typography from localStorage
  - Acceptance: Saved preferences are restored on page load
  - Verify: Set skin/typography; refresh; values persist
  - Files: `src/byoa.gleam`

## Phase 4: Testing & Parity Verification

- [ ] Task: Write CSS token validation test script
  - Acceptance: Script parses all CSS files; asserts required tokens per theme/skin/typography block; exits 0 on pass
  - Verify: Run `node scripts/validate_tokens.mjs`; exit code 0
  - Files: `scripts/validate_tokens.mjs`

- [ ] Task: Write Playwright visual regression tests for theme parity
  - Acceptance: Tests visit Storybook under ~12 representative theme/skin/typography combos and compare screenshots
  - Verify: `bun run test:e2e` passes
  - Files: `tests/e2e/theme-parity.spec.ts`

- [ ] Task: Write Gleam unit tests for Theme/Skin/Typography types and update function
  - Acceptance: All type constructors covered; update function returns correct model for each Msg variant
  - Verify: `gleam test` passes
  - Files: `test/byoa_test.gleam`

- [ ] Task: End-to-end smoke test — full app loads, theme switches, all 15 routes render correctly
  - Acceptance: `bun run dev:full` starts; switching themes visually changes the entire UI; no console errors
  - Verify: Manual check + Playwright smoke test
  - Files: `tests/e2e/smoke.spec.ts`
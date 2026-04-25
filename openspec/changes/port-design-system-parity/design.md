# Design: Port Design System Parity

## Architecture Decision

CSS-first approach. The design system is **pure CSS custom properties + classes**. The Gleam app renders HTML via Lustre — we match the reference by porting the CSS as-is and adding corresponding `data-*` attributes and class names in the Gleam view layer.

No Node build step. Fonts are self-hosted WOFF2. Theme switching is `document.documentElement.setAttribute('data-theme', theme)` via `browser_ffi.mjs`.

## File Map

| Asset | Source (Reference) | Target (Gleam) | Status |
|---|---|---|---|
| Theme tokens | `web/src/lib/themes/generated/themes.css` | `assets/themes.css` | New |
| Skins | `web/src/lib/themes/skins/*.css` | `assets/skins.css` | New |
| Typography pairings | `web/src/index.css` `[data-typography]` blocks | `assets/typography.css` | New |
| Font files | `web/public/fonts/*.woff2` | `assets/fonts/*.woff2` | New |
| Font declarations | `web/src/lib/fonts.css` | `assets/fonts.css` | New |
| Animations | `web/src/index.css` animation keyframes + utility classes | `assets/animations.css` | New |
| Surface system | `web/src/index.css` `:root` surface tokens + classes | Merged into `assets/tokens.css` | Expand |
| Component classes | `web/src/index.css` component classes | Merged into `assets/components.css` | Expand |
| Typography base | `assets/important.css` | `assets/important.css` | Update |
| Entry point | `assets/style.css` | `assets/style.css` | Update imports |

## Theme Token Strategy

Each reference theme is a `[data-theme="name"] { ... }` block containing ~80 CSS custom properties. We port them directly with minimal adaptation:

- Keep `--font-display`, `--font-body`, `--font-ui` (reference uses `--font-ui` where Gleam uses `--font-mono`; we keep both as aliases)
- Keep `--surface-*` naming from reference, map Gleam's `--color-surface-*` tokens as aliases
- Keep `--accent-primary` (reference) alongside `--color-accent` (Gleam) — both point to same value
- Keep reference's `--phi` golden-ratio spacing alongside Gleam's `--space-*` scale

## Skin Strategy

Skins apply orthogonal visual treatments via `[data-skin="name"]`. Each skin overrides card, chip, input, and button styling. Ported directly from reference.

## Typography Pairing Strategy

5 pairings as `[data-typography="name"]` blocks:
1. **editorial** (default) — Playfair Display + Inter + JetBrains Mono
2. **technical** — IBM Plex Sans + JetBrains Mono
3. **warm** — Fraunces + Source Sans 3 + JetBrains Mono
4. **helvetica** — Helvetica Neue + JetBrains Mono
5. **inter** — Inter + JetBrains Mono

Each pairing only overrides `--font-display`, `--font-body`, and `--font-ui`.

## Animation Strategy

Port all keyframes and utility classes directly:
- `fade-up`, `scale-in`, `bounce-in`, `card-arrive`, `slide-in-right`, `slide-in-left`
- `shimmer-fast`, `physics-pulse`, `modal-enter`, `modal-vanish`, `backdrop-enter`, `backdrop-vanish`
- `subtle-shake`, `badge-pulse`, `bounce-short`
- Stagger utilities: `.stagger-children`, `.animate-fade-up-stagger`, `.animate-tag-stagger`
- Transition tokens: `--duration-instant/fast/normal/slow`, `--ease-*`
- Interaction classes: `.tactile-btn`, `.hover-lift`, `.physics-press`, `.elastic-tap`

## Settings UI Changes

The Settings page (`byoa.gleam` view) gains three new panels:
1. **Theme** — 9 tiles (default, byoa, brutalist, neubrutalism, muji, glassmorphism, nasa, nord, retro-terminal)
2. **Skin** — 6 tiles (default, shadcn, material, brutalist, glassmorphic, native)
3. **Typography** — 5 tiles (editorial, technical, warm, helvetica, inter)

Model changes:
- `Model.theme` extends from `Light | Dark` to include all 9 theme names
- `Model.skin` adds (`default | shadcn | material | brutalist | glassmorphic | native`)
- `Model.typography` adds (`editorial | technical | warm | helvetica | inter`)

Browser FFI additions:
- `persist_skin(skin)` / `load_skin()` → localStorage `byoa-skin`
- `persist_typography(typo)` / `load_typography()` → localStorage `byoa-typography`

## Test Strategy (TDD)

1. **CSS Token Validation** — A Node script that parses `tokens.css` + `themes.css` and asserts:
   - Every `[data-theme]` block has all required tokens (~80 per theme)
   - Every `[data-skin]` block has required overrides
   - Every `[data-typography]` block has `--font-display`, `--font-body`, `--font-ui`
   - No duplicate custom properties within the same block
   - All WOFF2 font files referenced in `fonts.css` exist on disk

2. **Playwright Visual Regression** — Snapshot the Storybook page under each theme+skin+typography combo (9×6×5 = 270 combos; we sample a representative 12-15 combos). Assert no visual regressions vs baseline.

3. **Gleam Unit Tests** — Theme/Skin/Typography type definitions, update function branches for new Msg variants, browser FFI round-trips.
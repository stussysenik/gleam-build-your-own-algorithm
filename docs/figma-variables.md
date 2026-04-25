# Figma Variables

Use these names verbatim in Figma Variables and Token Studio so the JSON, CSS, and Lustre surfaces stay aligned.

| CSS variable | Figma variable | Source |
| --- | --- | --- |
| `--color-bg-canvas` | `color/bg/canvas` | `semantic.light.color.bg.canvas` |
| `--color-surface-0` | `color/surface/0` | `semantic.light.color.surface.0` |
| `--color-surface-1` | `color/surface/1` | `semantic.light.color.surface.1` |
| `--color-text-strong` | `color/text/strong` | `semantic.light.color.text.strong` |
| `--color-text-soft` | `color/text/soft` | `semantic.light.color.text.soft` |
| `--color-line-soft` | `color/line/soft` | `semantic.light.color.line.soft` |
| `--color-accent` | `color/accent/current` | `semantic.accent.current` |
| `--color-accent-soft` | `color/accent/soft` | `semantic.accent.soft` |
| `--space-1` | `space/1` | `core.space.1` |
| `--space-5` | `space/5` | `core.space.5` |
| `--radius-sm` | `radius/sm` | `core.radius.sm` |
| `--radius-md` | `radius/md` | `core.radius.md` |

Modes:
- `Light` maps to default `:root`
- `Dark` maps to `[data-theme="dark"]`
- Accent variants map to `[data-accent="cobalt|ember|moss|rose"]`

Component ownership:
- Atoms and reusable fields live in `src/byoa/ui.gleam`
- The design-lab layout lives in `src/byoa/storybook.gleam`
- Runtime component styles live in `assets/components.css`

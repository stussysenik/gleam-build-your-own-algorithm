import byoa/messages
import byoa/types.{
  type Accent, type Density, type Theme, Cobalt, Compact, Cozy, Dark, Default,
  Ember, Moss, Rose, Storybook,
}
import byoa/ui
import gleam/list
import lustre/attribute
import lustre/element.{type Element}
import lustre/element/html

pub type Controls(msg) {
  Controls(
    theme: Theme,
    accent: Accent,
    density: Density,
    ai_enabled: Bool,
    ai_status_label: String,
    ai_status_class: String,
    title: String,
    source: String,
    blurb: String,
    tags: String,
    preview_cards: List(Element(msg)),
    on_theme: fn(Theme) -> msg,
    on_accent: fn(Accent) -> msg,
    on_density: fn(Density) -> msg,
    on_toggle_ai: msg,
    on_title: fn(String) -> msg,
    on_source: fn(String) -> msg,
    on_blurb: fn(String) -> msg,
    on_tags: fn(String) -> msg,
  )
}

type TokenSample {
  TokenSample(
    label: String,
    css_name: String,
    figma_name: String,
    sample_value: String,
    preview_style: String,
    note: String,
  )
}

pub fn view(copy: messages.Messages, controls: Controls(msg)) -> Element(msg) {
  let Controls(
    theme: theme,
    accent: accent,
    density: density,
    ai_enabled: ai_enabled,
    ai_status_label: ai_status_label,
    ai_status_class: ai_status_class,
    title: title,
    source: source,
    blurb: blurb,
    tags: tags,
    preview_cards: preview_cards,
    on_theme: on_theme,
    on_accent: on_accent,
    on_density: on_density,
    on_toggle_ai: on_toggle_ai,
    on_title: on_title,
    on_source: on_source,
    on_blurb: on_blurb,
    on_tags: on_tags,
  ) = controls

  let section = messages.section(Storybook)

  html.section([attribute.class("storybook-shell")], [
    html.article([attribute.class("storybook-surface storybook-hero")], [
      html.p([attribute.class("eyebrow")], [html.text(section.label)]),
      html.h3([attribute.class("page-title storybook-title")], [
        html.text(section.title),
      ]),
      html.p([attribute.class("page-body")], [html.text(section.body)]),
      html.ul([attribute.class("storybook-foundation-list")], [
        html.li([], [
          html.text(
            "FRP: every preview here is a pure projection of the shared Lustre model.",
          ),
        ]),
        html.li([], [
          html.text(
            "SRP: small primitives live in byoa/ui.gleam, while this surface only composes and explains them.",
          ),
        ]),
        html.li([], [
          html.text(
            "Token Studio and Figma variables map directly to CSS custom properties under src/theme/tokens.json.",
          ),
        ]),
      ]),
    ]),
    html.div([attribute.class("storybook-grid")], [
      html.article([attribute.class("storybook-surface")], [
        html.p([attribute.class("eyebrow")], [html.text("Live controls")]),
        html.h3([attribute.class("space-title")], [html.text("System state")]),
        html.div([attribute.class("storybook-control-stack")], [
          html.div([attribute.class("toggle-row")], [
            ui.toggle_button("Default", theme == Default, on_theme(Default)),
            ui.toggle_button("Dark", theme == Dark, on_theme(Dark)),
          ]),
          html.div([attribute.class("swatch-row")], [
            ui.swatch(copy.accent_cobalt, Cobalt, accent, on_accent(Cobalt)),
            ui.swatch(copy.accent_orange, Ember, accent, on_accent(Ember)),
            ui.swatch(copy.accent_green, Moss, accent, on_accent(Moss)),
            ui.swatch(copy.accent_rose, Rose, accent, on_accent(Rose)),
          ]),
          html.div([attribute.class("toggle-row")], [
            ui.toggle_button("Compact", density == Compact, on_density(Compact)),
            ui.toggle_button("Cozy", density == Cozy, on_density(Cozy)),
          ]),
          html.div([attribute.class("storybook-inline")], [
            ui.status_badge(ai_status_label, ai_status_class),
            ui.toggle_button(
              case ai_enabled {
                True -> copy.settings_ai_disable
                False -> copy.settings_ai_enable
              },
              ai_enabled,
              on_toggle_ai,
            ),
          ]),
        ]),
      ]),
      html.article([attribute.class("storybook-surface")], [
        html.p([attribute.class("eyebrow")], [html.text("Atoms")]),
        html.h3([attribute.class("space-title")], [
          html.text("Buttons, badges, and inputs"),
        ]),
        html.div([attribute.class("storybook-control-stack")], [
          html.div([attribute.class("space-actions")], [
            html.button(
              [attribute.class("primary-action"), attribute.type_("button")],
              [
                html.text("Primary action"),
              ],
            ),
            html.button(
              [attribute.class("ghost-action"), attribute.type_("button")],
              [
                html.text("Ghost action"),
              ],
            ),
            html.button(
              [attribute.class("focus-chip active"), attribute.type_("button")],
              [
                html.text("#focused"),
              ],
            ),
          ]),
          html.div([attribute.class("storybook-inline")], [
            ui.status_badge("Ready", "is-ready"),
            ui.status_badge("Thinking", "is-busy"),
            ui.status_badge("Disabled", "is-disabled"),
          ]),
          ui.form_field("Title", title, on_title),
          ui.form_field("Source", source, on_source),
          ui.text_area_field("Description", blurb, on_blurb),
          ui.form_field("Tags", tags, on_tags),
        ]),
      ]),
      html.article([attribute.class("storybook-surface storybook-wide")], [
        html.p([attribute.class("eyebrow")], [html.text("Tokens")]),
        html.h3([attribute.class("space-title")], [
          html.text("CSS variables mapped to Figma"),
        ]),
        html.div(
          [attribute.class("token-grid")],
          list.map(token_samples(), with: fn(sample) { token_card(sample) }),
        ),
      ]),
      html.article([attribute.class("storybook-surface")], [
        html.p([attribute.class("eyebrow")], [html.text("Compositions")]),
        html.h3([attribute.class("space-title")], [
          html.text("Small surfaces built from the same atoms"),
        ]),
        html.div([attribute.class("metric-strip")], [
          ui.metric_card("Cards", "128", "Count keeps the live shell legible."),
          ui.metric_card(
            "Spaces",
            "12",
            "Collections stay reusable and explicit.",
          ),
          ui.metric_card(
            "Edges",
            "486",
            "Graph links inherit shared token styling.",
          ),
        ]),
      ]),
      html.article([attribute.class("storybook-surface storybook-wide")], [
        html.p([attribute.class("eyebrow")], [html.text("Preview")]),
        html.h3([attribute.class("space-title")], [
          html.text("Production cards inside the system lab"),
        ]),
        html.div([attribute.class("feed-grid preview-only")], preview_cards),
      ]),
    ]),
  ])
}

fn token_samples() -> List(TokenSample) {
  [
    TokenSample(
      "Canvas",
      "--color-bg-canvas",
      "color/bg/canvas",
      "oklch(0.97 0.01 248)",
      "background: oklch(0.97 0.01 248);",
      "Primary app canvas for light mode.",
    ),
    TokenSample(
      "Surface",
      "--color-surface-1",
      "color/surface/1",
      "oklch(0.94 0.01 248)",
      "background: oklch(0.94 0.01 248);",
      "Default cards, panels, and inspection surfaces.",
    ),
    TokenSample(
      "Text",
      "--color-text-strong",
      "color/text/strong",
      "oklch(0.24 0.03 252)",
      "background: oklch(0.24 0.03 252);",
      "High-emphasis product copy.",
    ),
    TokenSample(
      "Accent",
      "--color-accent",
      "color/accent/current",
      "oklch(0.58 0.16 255)",
      "background: oklch(0.58 0.16 255);",
      "Mutable signal color chosen in settings.",
    ),
    TokenSample(
      "Line",
      "--color-line-soft",
      "color/line/soft",
      "oklch(0.84 0.018 248)",
      "background: oklch(0.84 0.018 248);",
      "Low-contrast borders that keep the shell quiet.",
    ),
    TokenSample(
      "Space",
      "--space-5",
      "space/5",
      "24px",
      "background: linear-gradient(90deg, oklch(0.92 0.03 252), oklch(0.92 0.03 252)) no-repeat center / 24px 100%;",
      "Primary comfortable gap used in layouts and panels.",
    ),
  ]
}

fn token_card(sample: TokenSample) -> Element(msg) {
  html.article([attribute.class("token-card")], [
    html.div(
      [
        attribute.class("token-swatch"),
        attribute.attribute("style", preview_style(sample)),
      ],
      [],
    ),
    html.div([attribute.class("token-meta")], [
      html.p([attribute.class("eyebrow")], [html.text(label(sample))]),
      html.p([attribute.class("token-code")], [html.text(css_name(sample))]),
      html.p([attribute.class("page-body compact")], [html.text(note(sample))]),
      html.p([attribute.class("token-subtle")], [
        html.text(figma_name(sample) <> " -> " <> sample_value(sample)),
      ]),
    ]),
  ])
}

fn label(sample: TokenSample) -> String {
  let TokenSample(label:, ..) = sample
  label
}

fn css_name(sample: TokenSample) -> String {
  let TokenSample(css_name:, ..) = sample
  css_name
}

fn figma_name(sample: TokenSample) -> String {
  let TokenSample(figma_name:, ..) = sample
  figma_name
}

fn sample_value(sample: TokenSample) -> String {
  let TokenSample(sample_value:, ..) = sample
  sample_value
}

fn note(sample: TokenSample) -> String {
  let TokenSample(note:, ..) = sample
  note
}

fn preview_style(sample: TokenSample) -> String {
  let TokenSample(preview_style:, ..) = sample
  preview_style
}

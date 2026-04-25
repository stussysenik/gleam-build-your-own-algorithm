import * as $list from "../../gleam_stdlib/gleam/list.mjs";
import * as $attribute from "../../lustre/lustre/attribute.mjs";
import * as $element from "../../lustre/lustre/element.mjs";
import * as $html from "../../lustre/lustre/element/html.mjs";
import * as $messages from "../byoa/messages.mjs";
import * as $types from "../byoa/types.mjs";
import { Cobalt, Compact, Cozy, Dark, Default, Ember, Moss, Rose, Storybook } from "../byoa/types.mjs";
import * as $ui from "../byoa/ui.mjs";
import { toList, CustomType as $CustomType } from "../gleam.mjs";

export class Controls extends $CustomType {
  constructor(theme, accent, density, ai_enabled, ai_status_label, ai_status_class, title, source, blurb, tags, preview_cards, on_theme, on_accent, on_density, on_toggle_ai, on_title, on_source, on_blurb, on_tags) {
    super();
    this.theme = theme;
    this.accent = accent;
    this.density = density;
    this.ai_enabled = ai_enabled;
    this.ai_status_label = ai_status_label;
    this.ai_status_class = ai_status_class;
    this.title = title;
    this.source = source;
    this.blurb = blurb;
    this.tags = tags;
    this.preview_cards = preview_cards;
    this.on_theme = on_theme;
    this.on_accent = on_accent;
    this.on_density = on_density;
    this.on_toggle_ai = on_toggle_ai;
    this.on_title = on_title;
    this.on_source = on_source;
    this.on_blurb = on_blurb;
    this.on_tags = on_tags;
  }
}
export const Controls$Controls = (theme, accent, density, ai_enabled, ai_status_label, ai_status_class, title, source, blurb, tags, preview_cards, on_theme, on_accent, on_density, on_toggle_ai, on_title, on_source, on_blurb, on_tags) =>
  new Controls(theme,
  accent,
  density,
  ai_enabled,
  ai_status_label,
  ai_status_class,
  title,
  source,
  blurb,
  tags,
  preview_cards,
  on_theme,
  on_accent,
  on_density,
  on_toggle_ai,
  on_title,
  on_source,
  on_blurb,
  on_tags);
export const Controls$isControls = (value) => value instanceof Controls;
export const Controls$Controls$theme = (value) => value.theme;
export const Controls$Controls$0 = (value) => value.theme;
export const Controls$Controls$accent = (value) => value.accent;
export const Controls$Controls$1 = (value) => value.accent;
export const Controls$Controls$density = (value) => value.density;
export const Controls$Controls$2 = (value) => value.density;
export const Controls$Controls$ai_enabled = (value) => value.ai_enabled;
export const Controls$Controls$3 = (value) => value.ai_enabled;
export const Controls$Controls$ai_status_label = (value) =>
  value.ai_status_label;
export const Controls$Controls$4 = (value) => value.ai_status_label;
export const Controls$Controls$ai_status_class = (value) =>
  value.ai_status_class;
export const Controls$Controls$5 = (value) => value.ai_status_class;
export const Controls$Controls$title = (value) => value.title;
export const Controls$Controls$6 = (value) => value.title;
export const Controls$Controls$source = (value) => value.source;
export const Controls$Controls$7 = (value) => value.source;
export const Controls$Controls$blurb = (value) => value.blurb;
export const Controls$Controls$8 = (value) => value.blurb;
export const Controls$Controls$tags = (value) => value.tags;
export const Controls$Controls$9 = (value) => value.tags;
export const Controls$Controls$preview_cards = (value) => value.preview_cards;
export const Controls$Controls$10 = (value) => value.preview_cards;
export const Controls$Controls$on_theme = (value) => value.on_theme;
export const Controls$Controls$11 = (value) => value.on_theme;
export const Controls$Controls$on_accent = (value) => value.on_accent;
export const Controls$Controls$12 = (value) => value.on_accent;
export const Controls$Controls$on_density = (value) => value.on_density;
export const Controls$Controls$13 = (value) => value.on_density;
export const Controls$Controls$on_toggle_ai = (value) => value.on_toggle_ai;
export const Controls$Controls$14 = (value) => value.on_toggle_ai;
export const Controls$Controls$on_title = (value) => value.on_title;
export const Controls$Controls$15 = (value) => value.on_title;
export const Controls$Controls$on_source = (value) => value.on_source;
export const Controls$Controls$16 = (value) => value.on_source;
export const Controls$Controls$on_blurb = (value) => value.on_blurb;
export const Controls$Controls$17 = (value) => value.on_blurb;
export const Controls$Controls$on_tags = (value) => value.on_tags;
export const Controls$Controls$18 = (value) => value.on_tags;

class TokenSample extends $CustomType {
  constructor(label, css_name, figma_name, sample_value, preview_style, note) {
    super();
    this.label = label;
    this.css_name = css_name;
    this.figma_name = figma_name;
    this.sample_value = sample_value;
    this.preview_style = preview_style;
    this.note = note;
  }
}

function sample_value(sample) {
  let sample_value$1;
  sample_value$1 = sample.sample_value;
  return sample_value$1;
}

function figma_name(sample) {
  let figma_name$1;
  figma_name$1 = sample.figma_name;
  return figma_name$1;
}

function note(sample) {
  let note$1;
  note$1 = sample.note;
  return note$1;
}

function css_name(sample) {
  let css_name$1;
  css_name$1 = sample.css_name;
  return css_name$1;
}

function label(sample) {
  let label$1;
  label$1 = sample.label;
  return label$1;
}

function preview_style(sample) {
  let preview_style$1;
  preview_style$1 = sample.preview_style;
  return preview_style$1;
}

function token_card(sample) {
  return $html.article(
    toList([$attribute.class$("token-card")]),
    toList([
      $html.div(
        toList([
          $attribute.class$("token-swatch"),
          $attribute.attribute("style", preview_style(sample)),
        ]),
        toList([]),
      ),
      $html.div(
        toList([$attribute.class$("token-meta")]),
        toList([
          $html.p(
            toList([$attribute.class$("eyebrow")]),
            toList([$html.text(label(sample))]),
          ),
          $html.p(
            toList([$attribute.class$("token-code")]),
            toList([$html.text(css_name(sample))]),
          ),
          $html.p(
            toList([$attribute.class$("page-body compact")]),
            toList([$html.text(note(sample))]),
          ),
          $html.p(
            toList([$attribute.class$("token-subtle")]),
            toList([
              $html.text((figma_name(sample) + " -> ") + sample_value(sample)),
            ]),
          ),
        ]),
      ),
    ]),
  );
}

function token_samples() {
  return toList([
    new TokenSample(
      "Canvas",
      "--color-bg-canvas",
      "color/bg/canvas",
      "oklch(0.97 0.01 248)",
      "background: oklch(0.97 0.01 248);",
      "Primary app canvas for light mode.",
    ),
    new TokenSample(
      "Surface",
      "--color-surface-1",
      "color/surface/1",
      "oklch(0.94 0.01 248)",
      "background: oklch(0.94 0.01 248);",
      "Default cards, panels, and inspection surfaces.",
    ),
    new TokenSample(
      "Text",
      "--color-text-strong",
      "color/text/strong",
      "oklch(0.24 0.03 252)",
      "background: oklch(0.24 0.03 252);",
      "High-emphasis product copy.",
    ),
    new TokenSample(
      "Accent",
      "--color-accent",
      "color/accent/current",
      "oklch(0.58 0.16 255)",
      "background: oklch(0.58 0.16 255);",
      "Mutable signal color chosen in settings.",
    ),
    new TokenSample(
      "Line",
      "--color-line-soft",
      "color/line/soft",
      "oklch(0.84 0.018 248)",
      "background: oklch(0.84 0.018 248);",
      "Low-contrast borders that keep the shell quiet.",
    ),
    new TokenSample(
      "Space",
      "--space-5",
      "space/5",
      "24px",
      "background: linear-gradient(90deg, oklch(0.92 0.03 252), oklch(0.92 0.03 252)) no-repeat center / 24px 100%;",
      "Primary comfortable gap used in layouts and panels.",
    ),
  ]);
}

export function view(copy, controls) {
  let theme;
  let accent;
  let density;
  let ai_enabled;
  let ai_status_label;
  let ai_status_class;
  let title;
  let source;
  let blurb;
  let tags;
  let preview_cards;
  let on_theme;
  let on_accent;
  let on_density;
  let on_toggle_ai;
  let on_title;
  let on_source;
  let on_blurb;
  let on_tags;
  theme = controls.theme;
  accent = controls.accent;
  density = controls.density;
  ai_enabled = controls.ai_enabled;
  ai_status_label = controls.ai_status_label;
  ai_status_class = controls.ai_status_class;
  title = controls.title;
  source = controls.source;
  blurb = controls.blurb;
  tags = controls.tags;
  preview_cards = controls.preview_cards;
  on_theme = controls.on_theme;
  on_accent = controls.on_accent;
  on_density = controls.on_density;
  on_toggle_ai = controls.on_toggle_ai;
  on_title = controls.on_title;
  on_source = controls.on_source;
  on_blurb = controls.on_blurb;
  on_tags = controls.on_tags;
  let section = $messages.section(new Storybook());
  return $html.section(
    toList([$attribute.class$("storybook-shell")]),
    toList([
      $html.article(
        toList([$attribute.class$("storybook-surface storybook-hero")]),
        toList([
          $html.p(
            toList([$attribute.class$("eyebrow")]),
            toList([$html.text(section.label)]),
          ),
          $html.h3(
            toList([$attribute.class$("page-title storybook-title")]),
            toList([$html.text(section.title)]),
          ),
          $html.p(
            toList([$attribute.class$("page-body")]),
            toList([$html.text(section.body)]),
          ),
          $html.ul(
            toList([$attribute.class$("storybook-foundation-list")]),
            toList([
              $html.li(
                toList([]),
                toList([
                  $html.text(
                    "FRP: every preview here is a pure projection of the shared Lustre model.",
                  ),
                ]),
              ),
              $html.li(
                toList([]),
                toList([
                  $html.text(
                    "SRP: small primitives live in byoa/ui.gleam, while this surface only composes and explains them.",
                  ),
                ]),
              ),
              $html.li(
                toList([]),
                toList([
                  $html.text(
                    "Token Studio and Figma variables map directly to CSS custom properties under src/theme/tokens.json.",
                  ),
                ]),
              ),
            ]),
          ),
        ]),
      ),
      $html.div(
        toList([$attribute.class$("storybook-grid")]),
        toList([
          $html.article(
            toList([$attribute.class$("storybook-surface")]),
            toList([
              $html.p(
                toList([$attribute.class$("eyebrow")]),
                toList([$html.text("Live controls")]),
              ),
              $html.h3(
                toList([$attribute.class$("space-title")]),
                toList([$html.text("System state")]),
              ),
              $html.div(
                toList([$attribute.class$("storybook-control-stack")]),
                toList([
                  $html.div(
                    toList([$attribute.class$("toggle-row")]),
                    toList([
                      $ui.toggle_button(
                        "Default",
                        theme instanceof Default,
                        on_theme(new Default()),
                      ),
                      $ui.toggle_button(
                        "Dark",
                        theme instanceof Dark,
                        on_theme(new Dark()),
                      ),
                    ]),
                  ),
                  $html.div(
                    toList([$attribute.class$("swatch-row")]),
                    toList([
                      $ui.swatch(
                        copy.accent_cobalt,
                        new Cobalt(),
                        accent,
                        on_accent(new Cobalt()),
                      ),
                      $ui.swatch(
                        copy.accent_orange,
                        new Ember(),
                        accent,
                        on_accent(new Ember()),
                      ),
                      $ui.swatch(
                        copy.accent_green,
                        new Moss(),
                        accent,
                        on_accent(new Moss()),
                      ),
                      $ui.swatch(
                        copy.accent_rose,
                        new Rose(),
                        accent,
                        on_accent(new Rose()),
                      ),
                    ]),
                  ),
                  $html.div(
                    toList([$attribute.class$("toggle-row")]),
                    toList([
                      $ui.toggle_button(
                        "Compact",
                        density instanceof Compact,
                        on_density(new Compact()),
                      ),
                      $ui.toggle_button(
                        "Cozy",
                        density instanceof Cozy,
                        on_density(new Cozy()),
                      ),
                    ]),
                  ),
                  $html.div(
                    toList([$attribute.class$("storybook-inline")]),
                    toList([
                      $ui.status_badge(ai_status_label, ai_status_class),
                      $ui.toggle_button(
                        (() => {
                          if (ai_enabled) {
                            return copy.settings_ai_disable;
                          } else {
                            return copy.settings_ai_enable;
                          }
                        })(),
                        ai_enabled,
                        on_toggle_ai,
                      ),
                    ]),
                  ),
                ]),
              ),
            ]),
          ),
          $html.article(
            toList([$attribute.class$("storybook-surface")]),
            toList([
              $html.p(
                toList([$attribute.class$("eyebrow")]),
                toList([$html.text("Atoms")]),
              ),
              $html.h3(
                toList([$attribute.class$("space-title")]),
                toList([$html.text("Buttons, badges, and inputs")]),
              ),
              $html.div(
                toList([$attribute.class$("storybook-control-stack")]),
                toList([
                  $html.div(
                    toList([$attribute.class$("space-actions")]),
                    toList([
                      $html.button(
                        toList([
                          $attribute.class$("primary-action"),
                          $attribute.type_("button"),
                        ]),
                        toList([$html.text("Primary action")]),
                      ),
                      $html.button(
                        toList([
                          $attribute.class$("ghost-action"),
                          $attribute.type_("button"),
                        ]),
                        toList([$html.text("Ghost action")]),
                      ),
                      $html.button(
                        toList([
                          $attribute.class$("focus-chip active"),
                          $attribute.type_("button"),
                        ]),
                        toList([$html.text("#focused")]),
                      ),
                    ]),
                  ),
                  $html.div(
                    toList([$attribute.class$("storybook-inline")]),
                    toList([
                      $ui.status_badge("Ready", "is-ready"),
                      $ui.status_badge("Thinking", "is-busy"),
                      $ui.status_badge("Disabled", "is-disabled"),
                    ]),
                  ),
                  $ui.form_field("Title", title, on_title),
                  $ui.form_field("Source", source, on_source),
                  $ui.text_area_field("Description", blurb, on_blurb),
                  $ui.form_field("Tags", tags, on_tags),
                ]),
              ),
            ]),
          ),
          $html.article(
            toList([$attribute.class$("storybook-surface storybook-wide")]),
            toList([
              $html.p(
                toList([$attribute.class$("eyebrow")]),
                toList([$html.text("Tokens")]),
              ),
              $html.h3(
                toList([$attribute.class$("space-title")]),
                toList([$html.text("CSS variables mapped to Figma")]),
              ),
              $html.div(
                toList([$attribute.class$("token-grid")]),
                $list.map(
                  token_samples(),
                  (sample) => { return token_card(sample); },
                ),
              ),
            ]),
          ),
          $html.article(
            toList([$attribute.class$("storybook-surface")]),
            toList([
              $html.p(
                toList([$attribute.class$("eyebrow")]),
                toList([$html.text("Compositions")]),
              ),
              $html.h3(
                toList([$attribute.class$("space-title")]),
                toList([$html.text("Small surfaces built from the same atoms")]),
              ),
              $html.div(
                toList([$attribute.class$("metric-strip")]),
                toList([
                  $ui.metric_card(
                    "Cards",
                    "128",
                    "Count keeps the live shell legible.",
                  ),
                  $ui.metric_card(
                    "Spaces",
                    "12",
                    "Collections stay reusable and explicit.",
                  ),
                  $ui.metric_card(
                    "Edges",
                    "486",
                    "Graph links inherit shared token styling.",
                  ),
                ]),
              ),
            ]),
          ),
          $html.article(
            toList([$attribute.class$("storybook-surface storybook-wide")]),
            toList([
              $html.p(
                toList([$attribute.class$("eyebrow")]),
                toList([$html.text("Preview")]),
              ),
              $html.h3(
                toList([$attribute.class$("space-title")]),
                toList([$html.text("Production cards inside the system lab")]),
              ),
              $html.div(
                toList([$attribute.class$("feed-grid preview-only")]),
                preview_cards,
              ),
            ]),
          ),
        ]),
      ),
    ]),
  );
}

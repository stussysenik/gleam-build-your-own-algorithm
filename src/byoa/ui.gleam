import byoa/types.{type Accent, Cobalt, Ember, Moss, Rose}
import lustre/attribute
import lustre/element.{type Element}
import lustre/element/html
import lustre/event

pub fn metric_card(label: String, value: String, body: String) -> Element(msg) {
  html.article([attribute.class("metric-card")], [
    html.p([attribute.class("eyebrow")], [html.text(label)]),
    html.p([attribute.class("metric-value")], [html.text(value)]),
    html.p([attribute.class("page-body compact")], [html.text(body)]),
  ])
}

pub fn mini_stat(label: String, value: String) -> Element(msg) {
  html.div([attribute.class("mini-stat")], [
    html.span([attribute.class("eyebrow")], [html.text(label)]),
    html.span([attribute.class("mini-stat-value")], [html.text(value)]),
  ])
}

pub fn stat_row(label: String, value: String) -> Element(msg) {
  html.div([attribute.class("stat-row")], [
    html.dt([], [html.text(label)]),
    html.dd([], [html.text(value)]),
  ])
}

pub fn toggle_button(
  label: String,
  active: Bool,
  on_click: msg,
) -> Element(msg) {
  html.button(
    [
      attribute.class(class_when(
        active,
        "toggle-button active",
        "toggle-button",
      )),
      attribute.type_("button"),
      attribute.aria_pressed(class_when(active, "true", "false")),
      event.on_click(on_click),
    ],
    [html.text(label)],
  )
}

pub fn status_badge(label: String, tone_class: String) -> Element(msg) {
  html.span([attribute.class("status-badge " <> tone_class)], [html.text(label)])
}

pub fn swatch(
  label: String,
  accent: Accent,
  current: Accent,
  on_click: msg,
) -> Element(msg) {
  html.button(
    [
      attribute.class(class_when(accent == current, "swatch active", "swatch")),
      attribute.type_("button"),
      attribute.attribute("data-swatch", accent_name(accent)),
      event.on_click(on_click),
      attribute.aria_label(label),
      attribute.title(label),
    ],
    [html.text(label)],
  )
}

pub fn form_field(
  label: String,
  value: String,
  on_input: fn(String) -> msg,
) -> Element(msg) {
  html.label([attribute.class("search-wrap")], [
    html.span([attribute.class("search-label")], [html.text(label)]),
    html.input([
      attribute.class("search-input"),
      attribute.type_("text"),
      attribute.value(value),
      attribute.aria_label(label),
      event.on_input(on_input),
    ]),
  ])
}

pub fn text_area_field(
  label: String,
  value: String,
  on_input: fn(String) -> msg,
) -> Element(msg) {
  html.label([attribute.class("search-wrap wide-field")], [
    html.span([attribute.class("search-label")], [html.text(label)]),
    html.textarea(
      [
        attribute.class("search-input review-input"),
        attribute.value(value),
        attribute.attribute("rows", "5"),
        attribute.aria_label(label),
        event.on_input(on_input),
      ],
      value,
    ),
  ])
}

fn accent_name(accent: Accent) -> String {
  case accent {
    Cobalt -> "cobalt"
    Ember -> "ember"
    Moss -> "moss"
    Rose -> "rose"
  }
}

fn class_when(
  condition: Bool,
  when_true: String,
  when_false: String,
) -> String {
  case condition {
    True -> when_true
    False -> when_false
  }
}

import * as $attribute from "../../lustre/lustre/attribute.mjs";
import * as $element from "../../lustre/lustre/element.mjs";
import * as $html from "../../lustre/lustre/element/html.mjs";
import * as $event from "../../lustre/lustre/event.mjs";
import * as $types from "../byoa/types.mjs";
import { Cobalt, Ember, Moss, Rose } from "../byoa/types.mjs";
import { toList, isEqual } from "../gleam.mjs";

export function metric_card(label, value, body) {
  return $html.article(
    toList([$attribute.class$("metric-card")]),
    toList([
      $html.p(
        toList([$attribute.class$("eyebrow")]),
        toList([$html.text(label)]),
      ),
      $html.p(
        toList([$attribute.class$("metric-value")]),
        toList([$html.text(value)]),
      ),
      $html.p(
        toList([$attribute.class$("page-body compact")]),
        toList([$html.text(body)]),
      ),
    ]),
  );
}

export function mini_stat(label, value) {
  return $html.div(
    toList([$attribute.class$("mini-stat")]),
    toList([
      $html.span(
        toList([$attribute.class$("eyebrow")]),
        toList([$html.text(label)]),
      ),
      $html.span(
        toList([$attribute.class$("mini-stat-value")]),
        toList([$html.text(value)]),
      ),
    ]),
  );
}

export function stat_row(label, value) {
  return $html.div(
    toList([$attribute.class$("stat-row")]),
    toList([
      $html.dt(toList([]), toList([$html.text(label)])),
      $html.dd(toList([]), toList([$html.text(value)])),
    ]),
  );
}

function class_when(condition, when_true, when_false) {
  if (condition) {
    return when_true;
  } else {
    return when_false;
  }
}

export function toggle_button(label, active, on_click) {
  return $html.button(
    toList([
      $attribute.class$(
        class_when(active, "toggle-button active", "toggle-button"),
      ),
      $attribute.type_("button"),
      $attribute.aria_pressed(class_when(active, "true", "false")),
      $event.on_click(on_click),
    ]),
    toList([$html.text(label)]),
  );
}

export function status_badge(label, tone_class) {
  return $html.span(
    toList([$attribute.class$("status-badge " + tone_class)]),
    toList([$html.text(label)]),
  );
}

function accent_name(accent) {
  if (accent instanceof Cobalt) {
    return "cobalt";
  } else if (accent instanceof Ember) {
    return "ember";
  } else if (accent instanceof Moss) {
    return "moss";
  } else {
    return "rose";
  }
}

export function swatch(label, accent, current, on_click) {
  return $html.button(
    toList([
      $attribute.class$(
        class_when(isEqual(accent, current), "swatch active", "swatch"),
      ),
      $attribute.type_("button"),
      $attribute.attribute("data-swatch", accent_name(accent)),
      $event.on_click(on_click),
      $attribute.aria_label(label),
      $attribute.title(label),
    ]),
    toList([$html.text(label)]),
  );
}

export function form_field(label, value, on_input) {
  return $html.label(
    toList([$attribute.class$("search-wrap")]),
    toList([
      $html.span(
        toList([$attribute.class$("search-label")]),
        toList([$html.text(label)]),
      ),
      $html.input(
        toList([
          $attribute.class$("search-input"),
          $attribute.type_("text"),
          $attribute.value(value),
          $attribute.aria_label(label),
          $event.on_input(on_input),
        ]),
      ),
    ]),
  );
}

export function text_area_field(label, value, on_input) {
  return $html.label(
    toList([$attribute.class$("search-wrap wide-field")]),
    toList([
      $html.span(
        toList([$attribute.class$("search-label")]),
        toList([$html.text(label)]),
      ),
      $html.textarea(
        toList([
          $attribute.class$("search-input review-input"),
          $attribute.value(value),
          $attribute.attribute("rows", "5"),
          $attribute.aria_label(label),
          $event.on_input(on_input),
        ]),
        value,
      ),
    ]),
  );
}

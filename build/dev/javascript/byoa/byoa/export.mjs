import * as $int from "../../gleam_stdlib/gleam/int.mjs";
import * as $list from "../../gleam_stdlib/gleam/list.mjs";
import * as $string from "../../gleam_stdlib/gleam/string.mjs";
import * as $search from "../byoa/search.mjs";
import * as $types from "../byoa/types.mjs";
import { Active, Archived, Trashed } from "../byoa/types.mjs";
import { CustomType as $CustomType } from "../gleam.mjs";

export class JsonExport extends $CustomType {}
export const ExportFormat$JsonExport = () => new JsonExport();
export const ExportFormat$isJsonExport = (value) => value instanceof JsonExport;

export class MarkdownExport extends $CustomType {}
export const ExportFormat$MarkdownExport = () => new MarkdownExport();
export const ExportFormat$isMarkdownExport = (value) =>
  value instanceof MarkdownExport;

function status_name(status) {
  if (status instanceof Active) {
    return "active";
  } else if (status instanceof Archived) {
    return "archived";
  } else {
    return "trashed";
  }
}

function render_markdown(cards, spaces, review_items) {
  let _block;
  let _pipe = cards;
  let _pipe$1 = $list.map(
    _pipe,
    (card) => {
      return (((("- " + card.title) + " [") + status_name(card.status)) + "] ") + $search.tag_string(
        card.tags,
      );
    },
  );
  _block = $string.join(_pipe$1, "\n");
  let card_lines = _block;
  let _block$1;
  let _pipe$2 = spaces;
  let _pipe$3 = $list.map(
    _pipe$2,
    (space) => { return (("- " + space.name) + " -> #") + space.focus_tag; },
  );
  _block$1 = $string.join(_pipe$3, "\n");
  let space_lines = _block$1;
  return (((("# BYOA export\n\n## Cards\n" + card_lines) + "\n\n## Spaces\n") + space_lines) + "\n\nPending review items: ") + $int.to_string(
    $list.length(review_items),
  );
}

function escape(value) {
  let _pipe = value;
  let _pipe$1 = $string.replace(_pipe, "\\", "\\\\");
  return $string.replace(_pipe$1, "\"", "\\\"");
}

function tags_json(tags) {
  let _pipe = tags;
  let _pipe$1 = $list.map(
    _pipe,
    (tag) => { return ("\"" + escape(tag)) + "\""; },
  );
  return $string.join(_pipe$1, ", ");
}

function render_json(cards, spaces, review_items) {
  let _block;
  let _pipe = cards;
  let _pipe$1 = $list.map(
    _pipe,
    (card) => {
      return ((((((("    {\"id\":\"" + card.id) + "\",\"title\":\"") + escape(
        card.title,
      )) + "\",\"status\":\"") + status_name(card.status)) + "\",\"tags\":[") + tags_json(
        card.tags,
      )) + "]}";
    },
  );
  _block = $string.join(_pipe$1, ",\n");
  let card_items = _block;
  let _block$1;
  let _pipe$2 = spaces;
  let _pipe$3 = $list.map(
    _pipe$2,
    (space) => {
      return ((((("    {\"id\":\"" + space.id) + "\",\"name\":\"") + escape(
        space.name,
      )) + "\",\"focusTag\":\"") + space.focus_tag) + "\"}";
    },
  );
  _block$1 = $string.join(_pipe$3, ",\n");
  let space_items = _block$1;
  return (((((((("{\n" + "  \"cards\": [\n") + card_items) + "\n  ],\n") + "  \"spaces\": [\n") + space_items) + "\n  ],\n") + "  \"pendingReviewCount\": ") + $int.to_string(
    $list.length(review_items),
  )) + "\n}";
}

export function render(cards, spaces, review_items, format) {
  if (format instanceof JsonExport) {
    return render_json(cards, spaces, review_items);
  } else {
    return render_markdown(cards, spaces, review_items);
  }
}

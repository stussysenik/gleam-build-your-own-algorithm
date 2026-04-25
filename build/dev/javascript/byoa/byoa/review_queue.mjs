import * as $list from "../../gleam_stdlib/gleam/list.mjs";
import * as $option from "../../gleam_stdlib/gleam/option.mjs";
import { None, Some } from "../../gleam_stdlib/gleam/option.mjs";
import * as $string from "../../gleam_stdlib/gleam/string.mjs";
import * as $types from "../byoa/types.mjs";
import { Card, Description, ReviewItem, Tags, Title } from "../byoa/types.mjs";
import { Ok, Empty as $Empty } from "../gleam.mjs";

export function current(items) {
  let $ = $list.first(items);
  if ($ instanceof Ok) {
    let item = $[0];
    return new Some(item);
  } else {
    return new None();
  }
}

export function update_proposed_value(items, id, value) {
  return $list.map(
    items,
    (item) => {
      let $ = item.id === id;
      if ($) {
        return new ReviewItem(
          item.id,
          item.card_id,
          item.kind,
          item.current_value,
          value,
          item.confidence,
          item.critique,
        );
      } else {
        return item;
      }
    },
  );
}

export function dismiss(items, id) {
  return $list.filter(items, (item) => { return item.id !== id; });
}

export function replace_suggestion(
  items,
  id,
  proposed_value,
  confidence,
  critique
) {
  return $list.map(
    items,
    (item) => {
      let $ = item.id === id;
      if ($) {
        return new ReviewItem(
          item.id,
          item.card_id,
          item.kind,
          item.current_value,
          proposed_value,
          confidence,
          critique,
        );
      } else {
        return item;
      }
    },
  );
}

function apply_to_card(card, item) {
  let $ = item.kind;
  if ($ instanceof Title) {
    return new Card(
      card.id,
      $string.trim(item.proposed_value),
      card.blurb,
      card.source,
      card.card_type,
      card.status,
      card.tags,
      card.palette,
      card.accent,
      card.x,
      card.y,
    );
  } else if ($ instanceof Description) {
    return new Card(
      card.id,
      card.title,
      $string.trim(item.proposed_value),
      card.source,
      card.card_type,
      card.status,
      card.tags,
      card.palette,
      card.accent,
      card.x,
      card.y,
    );
  } else {
    let _block;
    let _pipe = item.proposed_value;
    let _pipe$1 = $string.replace(_pipe, "·", ",");
    let _pipe$2 = $string.split(_pipe$1, ",");
    let _pipe$3 = $list.map(_pipe$2, $string.trim);
    _block = $list.filter(_pipe$3, (tag) => { return tag !== ""; });
    let tags = _block;
    if (tags instanceof $Empty) {
      return card;
    } else {
      return new Card(
        card.id,
        card.title,
        card.blurb,
        card.source,
        card.card_type,
        card.status,
        tags,
        card.palette,
        card.accent,
        card.x,
        card.y,
      );
    }
  }
}

function apply_item(cards, item) {
  return $list.map(
    cards,
    (card) => {
      let $ = card.id === item.card_id;
      if ($) {
        return apply_to_card(card, item);
      } else {
        return card;
      }
    },
  );
}

function find_item(items, id) {
  let $ = (() => {
    let _pipe = $list.filter(items, (item) => { return item.id === id; });
    return $list.first(_pipe);
  })();
  if ($ instanceof Ok) {
    let item = $[0];
    return new Some(item);
  } else {
    return new None();
  }
}

export function apply(cards, items, id) {
  let $ = find_item(items, id);
  if ($ instanceof Some) {
    let item = $[0];
    return [apply_item(cards, item), dismiss(items, id)];
  } else {
    return [cards, items];
  }
}

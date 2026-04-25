import * as $list from "../../gleam_stdlib/gleam/list.mjs";
import * as $option from "../../gleam_stdlib/gleam/option.mjs";
import { None, Some } from "../../gleam_stdlib/gleam/option.mjs";
import * as $string from "../../gleam_stdlib/gleam/string.mjs";
import * as $data from "../byoa/data.mjs";
import * as $types from "../byoa/types.mjs";
import { Trashed } from "../byoa/types.mjs";
import { Ok, isEqual } from "../gleam.mjs";

export function card_has_tag(card, tag) {
  return (() => {
    let _pipe = $list.filter(
      card.tags,
      (current) => { return current === tag; },
    );
    return $list.length(_pipe);
  })() > 0;
}

export function tag_string(tags) {
  return $string.join($list.map(tags, (tag) => { return "#" + tag; }), " · ");
}

function query_matches(card, query) {
  let $ = $string.length(query) === 0;
  if ($) {
    return $;
  } else {
    let lowered = $string.lowercase(query);
    let haystack = $string.lowercase(
      (((((card.title + " ") + card.blurb) + " ") + card.source) + " ") + tag_string(
        card.tags,
      ),
    );
    return $string.contains(haystack, lowered);
  }
}

export function visible_cards(cards, query, focus_tag) {
  let trimmed = $string.trim(query);
  let _pipe = cards;
  let _pipe$1 = $list.filter(
    _pipe,
    (card) => { return query_matches(card, trimmed); },
  );
  return $list.filter(
    _pipe$1,
    (card) => {
      if (focus_tag instanceof Some) {
        let tag = focus_tag[0];
        return card_has_tag(card, tag);
      } else {
        return true;
      }
    },
  );
}

function link_matches_focus(link, focus_tag) {
  if (focus_tag instanceof Some) {
    let tag = focus_tag[0];
    return link.shared_tag === tag;
  } else {
    return true;
  }
}

function card_exists(cards, id) {
  return (() => {
    let _pipe = $list.filter(cards, (card) => { return card.id === id; });
    return $list.length(_pipe);
  })() > 0;
}

export function visible_links(links, cards, min_weight, focus_tag) {
  return $list.filter(
    links,
    (link) => {
      return ((card_exists(cards, link.source_id) && card_exists(
        cards,
        link.target_id,
      )) && (link.weight >= min_weight)) && link_matches_focus(link, focus_tag);
    },
  );
}

export function browseable_cards(cards) {
  return $list.filter(
    cards,
    (card) => { return !(card.status instanceof Trashed); },
  );
}

export function status_cards(cards, status) {
  return $list.filter(cards, (card) => { return isEqual(card.status, status); });
}

export function workspace_cards_for_tag(cards, tag) {
  let _pipe = cards;
  let _pipe$1 = browseable_cards(_pipe);
  return $list.filter(_pipe$1, (card) => { return card_has_tag(card, tag); });
}

export function count_cards_for_tag(cards, tag) {
  let _pipe = cards;
  let _pipe$1 = $list.filter(
    _pipe,
    (card) => { return card_has_tag(card, tag); },
  );
  return $list.length(_pipe$1);
}

export function primary_tag(card) {
  let $ = $list.first(card.tags);
  if ($ instanceof Ok) {
    let tag = $[0];
    return tag;
  } else {
    return "untagged";
  }
}

function card_by_id(cards, id) {
  let $ = (() => {
    let _pipe = $list.filter(cards, (card) => { return card.id === id; });
    return $list.first(_pipe);
  })();
  if ($ instanceof Ok) {
    let card = $[0];
    return card;
  } else {
    return $data.fallback_card();
  }
}

export function graph_connections(cards, links, selected_id, min_weight) {
  let _pipe = links;
  let _pipe$1 = $list.filter(
    _pipe,
    (link) => {
      return (link.weight >= min_weight) && ((link.source_id === selected_id) || (link.target_id === selected_id));
    },
  );
  return $list.map(
    _pipe$1,
    (link) => {
      let _block;
      let $ = link.source_id === selected_id;
      if ($) {
        _block = link.target_id;
      } else {
        _block = link.source_id;
      }
      let target_id = _block;
      return [link, card_by_id(cards, target_id)];
    },
  );
}

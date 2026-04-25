import byoa/data
import byoa/types.{type Card, type CardStatus, type Link, Trashed}
import gleam/list
import gleam/option.{type Option, None, Some}
import gleam/string

pub fn visible_cards(
  cards: List(Card),
  query: String,
  focus_tag: Option(String),
) -> List(Card) {
  let trimmed = string.trim(query)

  cards
  |> list.filter(keeping: fn(card) { query_matches(card, trimmed) })
  |> list.filter(keeping: fn(card) {
    case focus_tag {
      Some(tag) -> card_has_tag(card, tag)
      None -> True
    }
  })
}

pub fn visible_links(
  links: List(Link),
  cards: List(Card),
  min_weight: Int,
  focus_tag: Option(String),
) -> List(Link) {
  list.filter(links, keeping: fn(link) {
    card_exists(cards, link.source_id)
    && card_exists(cards, link.target_id)
    && link.weight >= min_weight
    && link_matches_focus(link, focus_tag)
  })
}

pub fn browseable_cards(cards: List(Card)) -> List(Card) {
  list.filter(cards, keeping: fn(card) { card.status != Trashed })
}

pub fn status_cards(cards: List(Card), status: CardStatus) -> List(Card) {
  list.filter(cards, keeping: fn(card) { card.status == status })
}

pub fn workspace_cards_for_tag(cards: List(Card), tag: String) -> List(Card) {
  cards
  |> browseable_cards
  |> list.filter(keeping: fn(card) { card_has_tag(card, tag) })
}

pub fn count_cards_for_tag(cards: List(Card), tag: String) -> Int {
  cards
  |> list.filter(keeping: fn(card) { card_has_tag(card, tag) })
  |> list.length
}

pub fn card_has_tag(card: Card, tag: String) -> Bool {
  list.filter(card.tags, keeping: fn(current) { current == tag }) |> list.length
  > 0
}

pub fn primary_tag(card: Card) -> String {
  case list.first(card.tags) {
    Ok(tag) -> tag
    Error(_) -> "untagged"
  }
}

pub fn tag_string(tags: List(String)) -> String {
  string.join(list.map(tags, with: fn(tag) { "#" <> tag }), with: " · ")
}

pub fn graph_connections(
  cards: List(Card),
  links: List(Link),
  selected_id: String,
  min_weight: Int,
) -> List(#(Link, Card)) {
  links
  |> list.filter(keeping: fn(link) {
    link.weight >= min_weight
    && { link.source_id == selected_id || link.target_id == selected_id }
  })
  |> list.map(with: fn(link) {
    let target_id = case link.source_id == selected_id {
      True -> link.target_id
      False -> link.source_id
    }
    #(link, card_by_id(cards, target_id))
  })
}

fn query_matches(card: Card, query: String) -> Bool {
  case string.length(query) == 0 {
    True -> True
    False -> {
      let lowered = string.lowercase(query)
      let haystack =
        string.lowercase(
          card.title
          <> " "
          <> card.blurb
          <> " "
          <> card.source
          <> " "
          <> tag_string(card.tags),
        )

      string.contains(haystack, lowered)
    }
  }
}

fn link_matches_focus(link: Link, focus_tag: Option(String)) -> Bool {
  case focus_tag {
    Some(tag) -> link.shared_tag == tag
    None -> True
  }
}

fn card_exists(cards: List(Card), id: String) -> Bool {
  list.filter(cards, keeping: fn(card) { card.id == id }) |> list.length > 0
}

fn card_by_id(cards: List(Card), id: String) -> Card {
  case list.filter(cards, keeping: fn(card) { card.id == id }) |> list.first {
    Ok(card) -> card
    Error(_) -> data.fallback_card()
  }
}

import byoa/types.{
  type Card, type ReviewItem, Card, Description, ReviewItem, Tags, Title,
}
import gleam/list
import gleam/option.{type Option, None, Some}
import gleam/string

pub fn current(items: List(ReviewItem)) -> Option(ReviewItem) {
  case list.first(items) {
    Ok(item) -> Some(item)
    Error(_) -> None
  }
}

pub fn update_proposed_value(
  items: List(ReviewItem),
  id: String,
  value: String,
) -> List(ReviewItem) {
  list.map(items, with: fn(item) {
    case item.id == id {
      True -> ReviewItem(..item, proposed_value: value)
      False -> item
    }
  })
}

pub fn dismiss(items: List(ReviewItem), id: String) -> List(ReviewItem) {
  list.filter(items, keeping: fn(item) { item.id != id })
}

pub fn replace_suggestion(
  items: List(ReviewItem),
  id: String,
  proposed_value: String,
  confidence: Int,
  critique: String,
) -> List(ReviewItem) {
  list.map(items, with: fn(item) {
    case item.id == id {
      True ->
        ReviewItem(
          ..item,
          proposed_value: proposed_value,
          confidence: confidence,
          critique: critique,
        )
      False -> item
    }
  })
}

pub fn apply(
  cards: List(Card),
  items: List(ReviewItem),
  id: String,
) -> #(List(Card), List(ReviewItem)) {
  case find_item(items, id) {
    Some(item) -> #(apply_item(cards, item), dismiss(items, id))
    None -> #(cards, items)
  }
}

fn find_item(items: List(ReviewItem), id: String) -> Option(ReviewItem) {
  case list.filter(items, keeping: fn(item) { item.id == id }) |> list.first {
    Ok(item) -> Some(item)
    Error(_) -> None
  }
}

fn apply_item(cards: List(Card), item: ReviewItem) -> List(Card) {
  list.map(cards, with: fn(card) {
    case card.id == item.card_id {
      True -> apply_to_card(card, item)
      False -> card
    }
  })
}

fn apply_to_card(card: Card, item: ReviewItem) -> Card {
  case item.kind {
    Title -> Card(..card, title: string.trim(item.proposed_value))
    Description -> Card(..card, blurb: string.trim(item.proposed_value))
    Tags -> {
      let tags =
        item.proposed_value
        |> string.replace(each: "·", with: ",")
        |> string.split(on: ",")
        |> list.map(with: string.trim)
        |> list.filter(keeping: fn(tag) { tag != "" })

      case tags {
        [] -> card
        _ -> Card(..card, tags: tags)
      }
    }
  }
}

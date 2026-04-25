import byoa/search
import byoa/types.{
  type Card, type ReviewItem, type Space, Active, Archived, Trashed,
}
import gleam/int
import gleam/list
import gleam/string

pub type ExportFormat {
  JsonExport
  MarkdownExport
}

pub fn render(
  cards: List(Card),
  spaces: List(Space),
  review_items: List(ReviewItem),
  format: ExportFormat,
) -> String {
  case format {
    JsonExport -> render_json(cards, spaces, review_items)
    MarkdownExport -> render_markdown(cards, spaces, review_items)
  }
}

fn render_json(
  cards: List(Card),
  spaces: List(Space),
  review_items: List(ReviewItem),
) -> String {
  let card_items =
    cards
    |> list.map(with: fn(card) {
      "    {\"id\":\""
      <> card.id
      <> "\",\"title\":\""
      <> escape(card.title)
      <> "\",\"status\":\""
      <> status_name(card.status)
      <> "\",\"tags\":["
      <> tags_json(card.tags)
      <> "]}"
    })
    |> string.join(with: ",\n")

  let space_items =
    spaces
    |> list.map(with: fn(space) {
      "    {\"id\":\""
      <> space.id
      <> "\",\"name\":\""
      <> escape(space.name)
      <> "\",\"focusTag\":\""
      <> space.focus_tag
      <> "\"}"
    })
    |> string.join(with: ",\n")

  "{\n"
  <> "  \"cards\": [\n"
  <> card_items
  <> "\n  ],\n"
  <> "  \"spaces\": [\n"
  <> space_items
  <> "\n  ],\n"
  <> "  \"pendingReviewCount\": "
  <> int.to_string(list.length(review_items))
  <> "\n}"
}

fn render_markdown(
  cards: List(Card),
  spaces: List(Space),
  review_items: List(ReviewItem),
) -> String {
  let card_lines =
    cards
    |> list.map(with: fn(card) {
      "- "
      <> card.title
      <> " ["
      <> status_name(card.status)
      <> "] "
      <> search.tag_string(card.tags)
    })
    |> string.join(with: "\n")

  let space_lines =
    spaces
    |> list.map(with: fn(space) {
      "- " <> space.name <> " -> #" <> space.focus_tag
    })
    |> string.join(with: "\n")

  "# BYOA export\n\n## Cards\n"
  <> card_lines
  <> "\n\n## Spaces\n"
  <> space_lines
  <> "\n\nPending review items: "
  <> int.to_string(list.length(review_items))
}

fn tags_json(tags: List(String)) -> String {
  tags
  |> list.map(with: fn(tag) { "\"" <> escape(tag) <> "\"" })
  |> string.join(with: ", ")
}

fn status_name(status) -> String {
  case status {
    Active -> "active"
    Archived -> "archived"
    Trashed -> "trashed"
  }
}

fn escape(value: String) -> String {
  value
  |> string.replace(each: "\\", with: "\\\\")
  |> string.replace(each: "\"", with: "\\\"")
}

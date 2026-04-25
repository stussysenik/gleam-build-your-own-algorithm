import byoa/cards
import byoa/types.{
  type Card, type CardType, type ReviewItem, Article, Book, Description, Image,
  Note, Product, Social, Tags, Title, Video,
}
import gleam/dynamic/decode
import gleam/json
import gleam/string
import lustre/effect

pub type AiStatus {
  AiDisabled
  AiReady
  AiAnalyzing
  AiError(String)
}

pub type CaptureSuggestion {
  CaptureSuggestion(
    title: String,
    blurb: String,
    tags: String,
    card_type: CardType,
    confidence: Int,
    note: String,
  )
}

pub type ReviewSuggestion {
  ReviewSuggestion(proposed_value: String, confidence: Int, critique: String)
}

pub fn load_enabled(to_message: fn(Bool) -> msg) -> effect.Effect(msg) {
  effect.from(fn(dispatch) {
    load_enabled_internal(fn(enabled) { dispatch(to_message(enabled)) })
  })
}

pub fn persist_enabled(enabled: Bool) -> effect.Effect(msg) {
  effect.from(fn(_dispatch) { persist_enabled_internal(enabled) })
}

pub fn analyze_capture(
  draft: cards.CaptureDraft,
  on_success: fn(CaptureSuggestion) -> msg,
  on_error: fn(String) -> msg,
) -> effect.Effect(msg) {
  let cards.CaptureDraft(title:, source:, blurb:, tags:, card_type:) = draft
  let payload =
    json.object([
      #("title", json.string(title)),
      #("source", json.string(source)),
      #("blurb", json.string(blurb)),
      #("tags", json.string(tags)),
      #("card_type", json.string(card_type_name(card_type))),
    ])
    |> json.to_string

  effect.from(fn(dispatch) {
    analyze_capture_internal(
      payload,
      fn(raw) {
        case parse_capture_suggestion(raw) {
          Ok(suggestion) -> dispatch(on_success(suggestion))
          Error(message) -> dispatch(on_error(message))
        }
      },
      fn(message) { dispatch(on_error(message)) },
    )
  })
}

pub fn rewrite_review(
  card: Card,
  item: ReviewItem,
  on_success: fn(ReviewSuggestion) -> msg,
  on_error: fn(String) -> msg,
) -> effect.Effect(msg) {
  let payload =
    json.object([
      #("title", json.string(card.title)),
      #("source", json.string(card.source)),
      #("blurb", json.string(card.blurb)),
      #("tags", json.array(from: card.tags, of: json.string)),
      #("kind", json.string(review_kind_name(item.kind))),
      #("current_value", json.string(item.current_value)),
      #("proposed_value", json.string(item.proposed_value)),
    ])
    |> json.to_string

  effect.from(fn(dispatch) {
    rewrite_review_internal(
      payload,
      fn(raw) {
        case parse_review_suggestion(raw) {
          Ok(suggestion) -> dispatch(on_success(suggestion))
          Error(message) -> dispatch(on_error(message))
        }
      },
      fn(message) { dispatch(on_error(message)) },
    )
  })
}

fn parse_capture_suggestion(
  payload: String,
) -> Result(CaptureSuggestion, String) {
  case json.parse(payload, capture_suggestion_decoder()) {
    Ok(suggestion) -> Ok(suggestion)
    Error(_) -> Error("The local AI result could not be decoded.")
  }
}

fn parse_review_suggestion(
  payload: String,
) -> Result(ReviewSuggestion, String) {
  case json.parse(payload, review_suggestion_decoder()) {
    Ok(suggestion) -> Ok(suggestion)
    Error(_) -> Error("The local AI review result could not be decoded.")
  }
}

fn capture_suggestion_decoder() -> decode.Decoder(CaptureSuggestion) {
  use title <- decode.field("title", decode.string)
  use blurb <- decode.field("blurb", decode.string)
  use tags <- decode.field("tags", decode.list(of: decode.string))
  use card_type <- decode.field("card_type", card_type_decoder())
  use confidence <- decode.field("confidence", decode.int)
  use note <- decode.field("note", decode.string)
  decode.success(CaptureSuggestion(
    title: title,
    blurb: blurb,
    tags: string.join(tags, with: ", "),
    card_type: card_type,
    confidence: confidence,
    note: note,
  ))
}

fn review_suggestion_decoder() -> decode.Decoder(ReviewSuggestion) {
  use proposed_value <- decode.field("proposed_value", decode.string)
  use confidence <- decode.field("confidence", decode.int)
  use critique <- decode.field("critique", decode.string)
  decode.success(ReviewSuggestion(
    proposed_value: proposed_value,
    confidence: confidence,
    critique: critique,
  ))
}

fn card_type_decoder() -> decode.Decoder(CardType) {
  use value <- decode.then(decode.string)
  case value {
    "article" -> decode.success(Article)
    "image" -> decode.success(Image)
    "video" -> decode.success(Video)
    "note" -> decode.success(Note)
    "book" -> decode.success(Book)
    "social" -> decode.success(Social)
    "product" -> decode.success(Product)
    _ -> decode.failure(Article, expected: "CardType")
  }
}

fn card_type_name(card_type: CardType) -> String {
  case card_type {
    Article -> "article"
    Image -> "image"
    Video -> "video"
    Note -> "note"
    Book -> "book"
    Social -> "social"
    Product -> "product"
  }
}

fn review_kind_name(kind) -> String {
  case kind {
    Title -> "title"
    Description -> "description"
    Tags -> "tags"
  }
}

@external(javascript, "./ai_ffi.mjs", "loadEnabled")
fn load_enabled_internal(callback: fn(Bool) -> Nil) -> Nil

@external(javascript, "./ai_ffi.mjs", "persistEnabled")
fn persist_enabled_internal(enabled: Bool) -> Nil

@external(javascript, "./ai_ffi.mjs", "analyzeCapture")
fn analyze_capture_internal(
  payload: String,
  on_success: fn(String) -> Nil,
  on_error: fn(String) -> Nil,
) -> Nil

@external(javascript, "./ai_ffi.mjs", "rewriteReview")
fn rewrite_review_internal(
  payload: String,
  on_success: fn(String) -> Nil,
  on_error: fn(String) -> Nil,
) -> Nil

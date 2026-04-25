import byoa/types.{
  type Card, type CardStatus, type CardType, type Link, type ReviewItem,
  type ReviewKind, type Space, Active, Archived, Article, Book, Card,
  Description, Image, Link, Note, Product, ReviewItem, Social, Space, Tags,
  Title, Trashed, Video,
}
import gleam/dynamic/decode
import gleam/json
import lustre/effect

pub type BootPayload {
  BootPayload(
    cards: List(Card),
    links: List(Link),
    spaces: List(Space),
    review_items: List(ReviewItem),
  )
}

pub fn load_boot(
  on_success: fn(BootPayload) -> msg,
  on_error: fn(String) -> msg,
) -> effect.Effect(msg) {
  request(
    "GET",
    "/api/v1/bootstrap",
    "",
    fn(payload) {
      case json.parse(payload, boot_payload_decoder()) {
        Ok(data) -> on_success(data)
        Error(_) -> on_error("The Rails bootstrap payload could not be decoded.")
      }
    },
    on_error,
  )
}

pub fn login(
  email: String,
  password: String,
  on_success: fn(String) -> msg,
  on_error: fn(String) -> msg,
) -> effect.Effect(msg) {
  request(
    "POST",
    "/api/v1/auth/login",
    auth_payload(email, password),
    fn(payload) {
      case json.parse(payload, user_email_decoder()) {
        Ok(user_email) -> on_success(user_email)
        Error(_) -> on_error("The Rails auth response could not be decoded.")
      }
    },
    on_error,
  )
}

pub fn signup(
  email: String,
  password: String,
  on_success: fn(String) -> msg,
  on_error: fn(String) -> msg,
) -> effect.Effect(msg) {
  request(
    "POST",
    "/api/v1/auth/signup",
    auth_payload(email, password),
    fn(payload) {
      case json.parse(payload, user_email_decoder()) {
        Ok(user_email) -> on_success(user_email)
        Error(_) -> on_error("The Rails auth response could not be decoded.")
      }
    },
    on_error,
  )
}

pub fn create_card(
  card: Card,
  on_success: fn() -> msg,
  on_error: fn(String) -> msg,
) -> effect.Effect(msg) {
  request_without_response(
    "POST",
    "/api/v1/cards",
    card_payload(card),
    on_success,
    on_error,
  )
}

pub fn update_card_status(
  id: String,
  status: CardStatus,
  on_success: fn() -> msg,
  on_error: fn(String) -> msg,
) -> effect.Effect(msg) {
  request_without_response(
    "PATCH",
    "/api/v1/cards/" <> id,
    json.object([#("status", json.string(card_status_name(status)))])
    |> json.to_string,
    on_success,
    on_error,
  )
}

pub fn apply_review(
  item: ReviewItem,
  on_success: fn() -> msg,
  on_error: fn(String) -> msg,
) -> effect.Effect(msg) {
  request_without_response(
    "POST",
    "/api/v1/review_items/" <> item.id <> "/apply",
    review_item_payload(item),
    on_success,
    on_error,
  )
}

pub fn dismiss_review(
  id: String,
  on_success: fn() -> msg,
  on_error: fn(String) -> msg,
) -> effect.Effect(msg) {
  request_without_response(
    "POST",
    "/api/v1/review_items/" <> id <> "/dismiss",
    "",
    on_success,
    on_error,
  )
}

fn request_without_response(
  method: String,
  path: String,
  body: String,
  on_success: fn() -> msg,
  on_error: fn(String) -> msg,
) -> effect.Effect(msg) {
  request(
    method,
    path,
    body,
    fn(_payload) { on_success() },
    on_error,
  )
}

fn request(
  method: String,
  path: String,
  body: String,
  on_success: fn(String) -> msg,
  on_error: fn(String) -> msg,
) -> effect.Effect(msg) {
  effect.from(fn(dispatch) {
    request_internal(
      request_payload(method, path, body),
      fn(payload) { dispatch(on_success(payload)) },
      fn(message) { dispatch(on_error(message)) },
    )
  })
}

fn request_payload(method: String, path: String, body: String) -> String {
  json.object([
    #("method", json.string(method)),
    #("path", json.string(path)),
    #("body", json.string(body)),
  ])
  |> json.to_string
}

fn auth_payload(email: String, password: String) -> String {
  json.object([
    #("email", json.string(email)),
    #("password", json.string(password)),
  ])
  |> json.to_string
}

fn card_payload(card: Card) -> String {
  json.object([
    #("id", json.string(card.id)),
    #("title", json.string(card.title)),
    #("blurb", json.string(card.blurb)),
    #("source", json.string(card.source)),
    #("card_type", json.string(card_type_name(card.card_type))),
    #("status", json.string(card_status_name(card.status))),
    #("tags", json.array(from: card.tags, of: json.string)),
    #("palette", json.string(card.palette)),
    #("accent", json.string(card.accent)),
    #("x", json.int(card.x)),
    #("y", json.int(card.y)),
  ])
  |> json.to_string
}

fn review_item_payload(item: ReviewItem) -> String {
  json.object([
    #("proposed_value", json.string(item.proposed_value)),
    #("confidence", json.int(item.confidence)),
    #("critique", json.string(item.critique)),
  ])
  |> json.to_string
}

fn boot_payload_decoder() -> decode.Decoder(BootPayload) {
  use cards <- decode.field("cards", decode.list(of: card_decoder()))
  use links <- decode.field("links", decode.list(of: link_decoder()))
  use spaces <- decode.field("spaces", decode.list(of: space_decoder()))
  use review_items <-
    decode.field("review_items", decode.list(of: review_item_decoder()))
  decode.success(BootPayload(
    cards: cards,
    links: links,
    spaces: spaces,
    review_items: review_items,
  ))
}

fn user_email_decoder() -> decode.Decoder(String) {
  use user <- decode.field("user", nested_user_decoder())
  decode.success(user)
}

fn nested_user_decoder() -> decode.Decoder(String) {
  use email <- decode.field("email", decode.string)
  decode.success(email)
}

fn card_decoder() -> decode.Decoder(Card) {
  use id <- decode.field("id", decode.string)
  use title <- decode.field("title", decode.string)
  use blurb <- decode.field("blurb", decode.string)
  use source <- decode.field("source", decode.string)
  use card_type <- decode.field("card_type", card_type_decoder())
  use status <- decode.field("status", card_status_decoder())
  use tags <- decode.field("tags", decode.list(of: decode.string))
  use palette <- decode.field("palette", decode.string)
  use accent <- decode.field("accent", decode.string)
  use x <- decode.field("x", decode.int)
  use y <- decode.field("y", decode.int)
  decode.success(Card(
    id: id,
    title: title,
    blurb: blurb,
    source: source,
    card_type: card_type,
    status: status,
    tags: tags,
    palette: palette,
    accent: accent,
    x: x,
    y: y,
  ))
}

fn link_decoder() -> decode.Decoder(Link) {
  use source_id <- decode.field("source_id", decode.string)
  use target_id <- decode.field("target_id", decode.string)
  use shared_tag <- decode.field("shared_tag", decode.string)
  use label <- decode.field("label", decode.string)
  use weight <- decode.field("weight", decode.int)
  decode.success(Link(
    source_id: source_id,
    target_id: target_id,
    shared_tag: shared_tag,
    label: label,
    weight: weight,
  ))
}

fn space_decoder() -> decode.Decoder(Space) {
  use id <- decode.field("id", decode.string)
  use name <- decode.field("name", decode.string)
  use description <- decode.field("description", decode.string)
  use focus_tag <- decode.field("focus_tag", decode.string)
  use query_label <- decode.field("query_label", decode.string)
  decode.success(Space(
    id: id,
    name: name,
    description: description,
    focus_tag: focus_tag,
    query_label: query_label,
  ))
}

fn review_item_decoder() -> decode.Decoder(ReviewItem) {
  use id <- decode.field("id", decode.string)
  use card_id <- decode.field("card_id", decode.string)
  use kind <- decode.field("kind", review_kind_decoder())
  use current_value <- decode.field("current_value", decode.string)
  use proposed_value <- decode.field("proposed_value", decode.string)
  use confidence <- decode.field("confidence", decode.int)
  use critique <- decode.field("critique", decode.string)
  decode.success(ReviewItem(
    id: id,
    card_id: card_id,
    kind: kind,
    current_value: current_value,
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

fn card_status_decoder() -> decode.Decoder(CardStatus) {
  use value <- decode.then(decode.string)
  case value {
    "active" -> decode.success(Active)
    "archived" -> decode.success(Archived)
    "trashed" -> decode.success(Trashed)
    _ -> decode.failure(Active, expected: "CardStatus")
  }
}

fn review_kind_decoder() -> decode.Decoder(ReviewKind) {
  use value <- decode.then(decode.string)
  case value {
    "title" -> decode.success(Title)
    "description" -> decode.success(Description)
    "tags" -> decode.success(Tags)
    _ -> decode.failure(Title, expected: "ReviewKind")
  }
}

fn card_type_name(card_type) -> String {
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

fn card_status_name(status: CardStatus) -> String {
  case status {
    Active -> "active"
    Archived -> "archived"
    Trashed -> "trashed"
  }
}

@external(javascript, "./api_ffi.mjs", "request")
fn request_internal(
  payload: String,
  on_success: fn(String) -> Nil,
  on_error: fn(String) -> Nil,
) -> Nil

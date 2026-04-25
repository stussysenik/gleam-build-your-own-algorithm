import byoa/types.{
  type Card, type CardAction, type CardStatus, type CardType, type Screen,
  Active, ArchiveCard, Archived, Article, Book, Card, Image, MoveToTrash, Note,
  Product, RecoverToArchive, RecoverToLibrary, RestoreCard, Social, Trash,
  Trashed, Video,
}
import gleam/int
import gleam/list
import gleam/string

pub type CaptureDraft {
  CaptureDraft(
    title: String,
    source: String,
    blurb: String,
    tags: String,
    card_type: CardType,
  )
}

pub fn new_draft() -> CaptureDraft {
  CaptureDraft(title: "", source: "", blurb: "", tags: "", card_type: Note)
}

pub fn create(
  cards: List(Card),
  draft: CaptureDraft,
) -> Result(List(Card), String) {
  case prepare(cards, draft) {
    Ok(card) -> Ok(insert(cards, card))
    Error(message) -> Error(message)
  }
}

pub fn prepare(cards: List(Card), draft: CaptureDraft) -> Result(Card, String) {
  let title = string.trim(draft.title)
  let source = string.trim(draft.source)
  let blurb = string.trim(draft.blurb)
  let tags = parse_tags(draft.tags)

  case title == "" || source == "" || blurb == "" || tags == [] {
    True ->
      Error("Every capture needs a title, source, note, and at least one tag.")
    False -> {
      let index = list.length(cards) + 1
      let assert Ok(x_offset) = int.modulo(index * 17, by: 68)
      let assert Ok(y_offset) = int.modulo(index * 23, by: 68)
      Ok(Card(
        id: "c" <> int.to_string(index),
        title: title,
        blurb: blurb,
        source: source,
        card_type: draft.card_type,
        status: Active,
        tags: tags,
        palette: palette_for_type(draft.card_type),
        accent: accent_for_type(draft.card_type),
        x: 16 + x_offset,
        y: 16 + y_offset,
      ))
    }
  }
}

pub fn insert(cards: List(Card), card: Card) -> List(Card) {
  [card, ..cards]
}

pub fn apply_action(
  cards: List(Card),
  id: String,
  action: CardAction,
) -> List(Card) {
  let status = case action {
    ArchiveCard -> Archived
    RestoreCard | RecoverToLibrary -> Active
    MoveToTrash -> Trashed
    RecoverToArchive -> Archived
  }

  update_status(cards, id, status)
}

pub fn actions_for(screen: Screen, status: CardStatus) -> List(CardAction) {
  case status, screen {
    Active, _ -> [ArchiveCard, MoveToTrash]
    Archived, Trash -> [RecoverToLibrary, RecoverToArchive]
    Archived, _ -> [RestoreCard, MoveToTrash]
    Trashed, _ -> [RecoverToLibrary, RecoverToArchive]
  }
}

pub fn update_status(
  cards: List(Card),
  id: String,
  status: CardStatus,
) -> List(Card) {
  list.map(cards, with: fn(card) {
    case card.id == id {
      True -> Card(..card, status: status)
      False -> card
    }
  })
}

pub fn action_label(action: CardAction) -> String {
  case action {
    ArchiveCard -> "Archive"
    RestoreCard -> "Restore"
    MoveToTrash -> "Move to trash"
    RecoverToLibrary -> "Recover to library"
    RecoverToArchive -> "Recover to archive"
  }
}

fn parse_tags(source: String) -> List(String) {
  source
  |> string.replace(each: "·", with: ",")
  |> string.split(on: ",")
  |> list.map(with: string.trim)
  |> list.filter(keeping: fn(tag) { tag != "" })
}

fn palette_for_type(card_type: CardType) -> String {
  case card_type {
    Article ->
      "linear-gradient(145deg, oklch(0.83 0.03 245), oklch(0.6 0.08 255))"
    Image ->
      "linear-gradient(145deg, oklch(0.84 0.03 220), oklch(0.58 0.1 235))"
    Video ->
      "linear-gradient(145deg, oklch(0.76 0.05 300), oklch(0.47 0.12 290))"
    Note ->
      "linear-gradient(145deg, oklch(0.82 0.03 210), oklch(0.56 0.09 210))"
    Book -> "linear-gradient(145deg, oklch(0.83 0.04 85), oklch(0.64 0.1 70))"
    Social ->
      "linear-gradient(145deg, oklch(0.8 0.04 190), oklch(0.55 0.1 190))"
    Product ->
      "linear-gradient(145deg, oklch(0.79 0.03 45), oklch(0.56 0.09 36))"
  }
}

fn accent_for_type(card_type: CardType) -> String {
  case card_type {
    Article -> "oklch(0.58 0.16 255)"
    Image -> "oklch(0.61 0.14 235)"
    Video -> "oklch(0.63 0.18 290)"
    Note -> "oklch(0.55 0.14 210)"
    Book -> "oklch(0.66 0.15 80)"
    Social -> "oklch(0.59 0.14 190)"
    Product -> "oklch(0.62 0.14 45)"
  }
}

pub type Screen {
  Landing
  Login
  Signup
  Home
  Archive
  Spaces
  SpaceDetail(String)
  Graph
  Serendipity
  Review
  Settings
  Trash
  Editor
  Storybook
  NotFound
}

pub type GraphRenderer {
  Constellation
  Outline
}

pub type Theme {
  Default
  Byoa
  Brutalist
  Neubrutalism
  Muji
  Glassmorphism
  Nasa
  Nord
  RetroTerminal
  Dark
}

pub type Skin {
  SkinDefault
  Shadcn
  Material
  SkinBrutalist
  Glassmorphic
  Native
}

pub type Typography {
  Editorial
  Technical
  Warm
  Helvetica
  InterMono
}

pub type Accent {
  Cobalt
  Ember
  Moss
  Rose
}

pub type Density {
  Compact
  Cozy
}

pub type CardStatus {
  Active
  Archived
  Trashed
}

pub type CardType {
  Article
  Image
  Video
  Note
  Book
  Social
  Product
}

pub type Card {
  Card(
    id: String,
    title: String,
    blurb: String,
    source: String,
    card_type: CardType,
    status: CardStatus,
    tags: List(String),
    palette: String,
    accent: String,
    x: Int,
    y: Int,
  )
}

pub type Link {
  Link(
    source_id: String,
    target_id: String,
    shared_tag: String,
    label: String,
    weight: Int,
  )
}

pub type CardAction {
  ArchiveCard
  RestoreCard
  MoveToTrash
  RecoverToLibrary
  RecoverToArchive
}

pub type Space {
  Space(
    id: String,
    name: String,
    description: String,
    focus_tag: String,
    query_label: String,
  )
}

pub type ReviewKind {
  Title
  Description
  Tags
}

pub type ReviewItem {
  ReviewItem(
    id: String,
    card_id: String,
    kind: ReviewKind,
    current_value: String,
    proposed_value: String,
    confidence: Int,
    critique: String,
  )
}

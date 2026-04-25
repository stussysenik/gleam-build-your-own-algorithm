import byoa/types.{
  type Card, type CardStatus, type CardType, type Link, type ReviewItem,
  type ReviewKind, type Space, Active, Archived, Article, Book, Card,
  Description, Image, Link, Note, Product, ReviewItem, Social, Space, Tags,
  Title, Trashed, Video,
}

pub fn cards() -> List(Card) {
  [
    Card(
      id: "c1",
      title: "Museum labels for the internet",
      blurb: "A research note on how references, thumbnails, and tags can feel curated instead of dumped.",
      source: "Are.na essay",
      card_type: Article,
      status: Active,
      tags: ["design", "research", "systems"],
      palette: "linear-gradient(145deg, oklch(0.84 0.03 245), oklch(0.62 0.09 250))",
      accent: "oklch(0.58 0.16 255)",
      x: 18,
      y: 24,
    ),
    Card(
      id: "c2",
      title: "Monochrome lobby, Tokyo",
      blurb: "Architectural photograph with graphite flooring and cold daylight spilling across concrete.",
      source: "Photo archive",
      card_type: Image,
      status: Active,
      tags: ["design", "space", "architecture"],
      palette: "linear-gradient(150deg, oklch(0.76 0.02 250), oklch(0.49 0.03 248))",
      accent: "oklch(0.54 0.08 255)",
      x: 30,
      y: 62,
    ),
    Card(
      id: "c3",
      title: "Motion without ornament",
      blurb: "Captured patterns for transitions that feel native, directional, and absent of chrome.",
      source: "Talk notes",
      card_type: Note,
      status: Active,
      tags: ["motion", "systems", "design"],
      palette: "linear-gradient(140deg, oklch(0.82 0.04 225), oklch(0.58 0.1 220))",
      accent: "oklch(0.62 0.14 225)",
      x: 52,
      y: 18,
    ),
    Card(
      id: "c4",
      title: "The room tilt interaction",
      blurb: "A prototype study of a graph that looks 2D until the user physically lifts it into space.",
      source: "Prototype capture",
      card_type: Video,
      status: Active,
      tags: ["motion", "graph", "systems"],
      palette: "linear-gradient(145deg, oklch(0.72 0.06 275), oklch(0.43 0.12 270))",
      accent: "oklch(0.64 0.18 280)",
      x: 74,
      y: 30,
    ),
    Card(
      id: "c5",
      title: "Soft grids and private archives",
      blurb: "A book excerpt on collecting, display, and how interfaces become furniture for memory.",
      source: "Reading list",
      card_type: Book,
      status: Archived,
      tags: ["research", "archives", "design"],
      palette: "linear-gradient(145deg, oklch(0.84 0.04 80), oklch(0.63 0.09 65))",
      accent: "oklch(0.66 0.16 80)",
      x: 20,
      y: 82,
    ),
    Card(
      id: "c6",
      title: "Local-first intelligence",
      blurb: "A long thread about keeping AI close to the archive instead of outsourcing context to a black box.",
      source: "Saved thread",
      card_type: Social,
      status: Active,
      tags: ["systems", "research", "ai"],
      palette: "linear-gradient(150deg, oklch(0.76 0.03 190), oklch(0.55 0.08 190))",
      accent: "oklch(0.6 0.14 190)",
      x: 62,
      y: 74,
    ),
    Card(
      id: "c7",
      title: "Industrial shelf study",
      blurb: "Reference object with exposed screws, fine texture, and the exact restraint the product UI needs.",
      source: "Object board",
      card_type: Product,
      status: Active,
      tags: ["systems", "materials", "design"],
      palette: "linear-gradient(150deg, oklch(0.79 0.02 45), oklch(0.57 0.07 35))",
      accent: "oklch(0.62 0.14 45)",
      x: 84,
      y: 56,
    ),
    Card(
      id: "c8",
      title: "Cinema as interface pacing",
      blurb: "Editing references used to tune reveal timing, negative space, and the cadence of dense screens.",
      source: "Film notebook",
      card_type: Note,
      status: Archived,
      tags: ["cinema", "motion", "research"],
      palette: "linear-gradient(145deg, oklch(0.78 0.03 18), oklch(0.53 0.11 18))",
      accent: "oklch(0.61 0.18 18)",
      x: 43,
      y: 48,
    ),
    Card(
      id: "c9",
      title: "Tactile capture checklist",
      blurb: "A note card listing the minimum metadata required before a saved reference can be trusted again later.",
      source: "Ops notebook",
      card_type: Note,
      status: Active,
      tags: ["systems", "capture", "research"],
      palette: "linear-gradient(150deg, oklch(0.79 0.03 220), oklch(0.54 0.08 240))",
      accent: "oklch(0.58 0.12 235)",
      x: 12,
      y: 52,
    ),
    Card(
      id: "c10",
      title: "Signal colors in print rooms",
      blurb: "Reference scan showing how a restrained blue can still hold urgency against quiet paper stock.",
      source: "Print archive",
      card_type: Image,
      status: Archived,
      tags: ["design", "materials", "research"],
      palette: "linear-gradient(145deg, oklch(0.85 0.02 230), oklch(0.65 0.1 235))",
      accent: "oklch(0.56 0.13 238)",
      x: 88,
      y: 16,
    ),
    Card(
      id: "c11",
      title: "Delete-me duplicate screenshot",
      blurb: "An intentionally bad duplicate kept around to exercise the trash surface in the local rewrite.",
      source: "Import backlog",
      card_type: Image,
      status: Trashed,
      tags: ["cleanup", "space"],
      palette: "linear-gradient(145deg, oklch(0.72 0.01 250), oklch(0.46 0.03 250))",
      accent: "oklch(0.5 0.06 250)",
      x: 36,
      y: 90,
    ),
    Card(
      id: "c12",
      title: "Broken thumbnail fallback test",
      blurb: "A card retained to validate empty-image copy, archive resilience, and recoverable mistakes.",
      source: "QA queue",
      card_type: Product,
      status: Trashed,
      tags: ["cleanup", "systems"],
      palette: "linear-gradient(145deg, oklch(0.73 0.02 25), oklch(0.47 0.08 25))",
      accent: "oklch(0.54 0.12 25)",
      x: 58,
      y: 10,
    ),
  ]
}

pub fn links() -> List(Link) {
  [
    Link(
      source_id: "c1",
      target_id: "c3",
      shared_tag: "design",
      label: "Museum labels <> Motion without ornament",
      weight: 3,
    ),
    Link(
      source_id: "c1",
      target_id: "c5",
      shared_tag: "research",
      label: "Museum labels <> Soft grids and private archives",
      weight: 2,
    ),
    Link(
      source_id: "c3",
      target_id: "c4",
      shared_tag: "motion",
      label: "Motion without ornament <> The room tilt interaction",
      weight: 3,
    ),
    Link(
      source_id: "c3",
      target_id: "c7",
      shared_tag: "systems",
      label: "Motion without ornament <> Industrial shelf study",
      weight: 2,
    ),
    Link(
      source_id: "c4",
      target_id: "c6",
      shared_tag: "systems",
      label: "The room tilt interaction <> Local-first intelligence",
      weight: 2,
    ),
    Link(
      source_id: "c6",
      target_id: "c8",
      shared_tag: "research",
      label: "Local-first intelligence <> Cinema as interface pacing",
      weight: 1,
    ),
    Link(
      source_id: "c5",
      target_id: "c8",
      shared_tag: "research",
      label: "Soft grids <> Cinema as interface pacing",
      weight: 2,
    ),
    Link(
      source_id: "c2",
      target_id: "c7",
      shared_tag: "design",
      label: "Monochrome lobby <> Industrial shelf study",
      weight: 3,
    ),
    Link(
      source_id: "c9",
      target_id: "c6",
      shared_tag: "systems",
      label: "Capture checklist <> Local-first intelligence",
      weight: 2,
    ),
    Link(
      source_id: "c10",
      target_id: "c2",
      shared_tag: "design",
      label: "Signal colors <> Monochrome lobby",
      weight: 1,
    ),
  ]
}

pub fn spaces() -> List(Space) {
  [
    Space(
      id: "native-research",
      name: "Native research",
      description: "References that make the product feel cut from one material instead of assembled from UI tricks.",
      focus_tag: "systems",
      query_label: "smart space",
    ),
    Space(
      id: "editorial-motion",
      name: "Editorial motion",
      description: "Transitions, pacing studies, and composition notes for movement that stays quiet but exact.",
      focus_tag: "motion",
      query_label: "smart space",
    ),
    Space(
      id: "archive-grammar",
      name: "Archive grammar",
      description: "Examples of tags, metadata, and collections behaving like a language rather than a filing cabinet.",
      focus_tag: "research",
      query_label: "smart space",
    ),
    Space(
      id: "visual-restraint",
      name: "Visual restraint",
      description: "Architecture, objects, and interface fragments that feel precise, blue-tinted, and deliberately sparse.",
      focus_tag: "design",
      query_label: "manual space",
    ),
  ]
}

pub fn review_items() -> List(ReviewItem) {
  [
    ReviewItem(
      id: "r1",
      card_id: "c1",
      kind: Title,
      current_value: "Museum labels for the internet",
      proposed_value: "Museum labels for the visual internet",
      confidence: 92,
      critique: "The proposed title sharpens the subject without changing the tone of the source.",
    ),
    ReviewItem(
      id: "r2",
      card_id: "c6",
      kind: Description,
      current_value: "A long thread about keeping AI close to the archive instead of outsourcing context to a black box.",
      proposed_value: "A saved thread arguing for local AI that stays attached to the archive it is meant to understand.",
      confidence: 88,
      critique: "The rewrite removes black-box phrasing and makes the product implication easier to scan in dense lists.",
    ),
    ReviewItem(
      id: "r3",
      card_id: "c9",
      kind: Tags,
      current_value: "systems · capture · research",
      proposed_value: "systems, capture, metadata",
      confidence: 85,
      critique: "The replacement tag set preserves meaning while making the card more discoverable from operational queries.",
    ),
  ]
}

pub fn fallback_card() -> Card {
  Card(
    id: "fallback",
    title: "BYOA",
    blurb: "A visual archive baseline for the Gleam rewrite.",
    source: "Seed data",
    card_type: Note,
    status: Active,
    tags: ["design"],
    palette: "linear-gradient(145deg, oklch(0.82 0.03 245), oklch(0.6 0.08 255))",
    accent: "oklch(0.58 0.16 255)",
    x: 50,
    y: 50,
  )
}

pub fn card_type_label(card_type: CardType) -> String {
  case card_type {
    Article -> "Article"
    Image -> "Image"
    Video -> "Video"
    Note -> "Note"
    Book -> "Book"
    Social -> "Social"
    Product -> "Product"
  }
}

pub fn card_status_label(status: CardStatus) -> String {
  case status {
    Active -> "Library"
    Archived -> "Archive"
    Trashed -> "Trash"
  }
}

pub fn review_kind_label(kind: ReviewKind) -> String {
  case kind {
    Title -> "Title"
    Description -> "Description"
    Tags -> "Tags"
  }
}

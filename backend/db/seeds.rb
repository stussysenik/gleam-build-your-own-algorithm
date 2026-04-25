User.find_or_create_by!(id: "u-demo") do |user|
  user.email = "builder@example.com"
  user.password_hash = User.hash_password("123456")
end

User.find_or_create_by!(id: "u-admin") do |user|
  user.email = "admin@example.com"
  user.password_hash = User.hash_password("admin")
end

[
  {
    id: "c1", title: "Museum labels for the internet",
    blurb: "A research note on how references, thumbnails, and tags can feel curated instead of dumped.",
    source: "Are.na essay", card_type: "article", status: "active",
    tags: ["design", "research", "systems"],
    palette: "linear-gradient(145deg, oklch(0.84 0.03 245), oklch(0.62 0.09 250))",
    accent: "oklch(0.58 0.16 255)", x: 18, y: 24
  },
  {
    id: "c2", title: "Monochrome lobby, Tokyo",
    blurb: "Architectural photograph with graphite flooring and cold daylight spilling across concrete.",
    source: "Photo archive", card_type: "image", status: "active",
    tags: ["design", "space", "architecture"],
    palette: "linear-gradient(150deg, oklch(0.76 0.02 250), oklch(0.49 0.03 248))",
    accent: "oklch(0.54 0.08 255)", x: 30, y: 62
  },
  {
    id: "c3", title: "Motion without ornament",
    blurb: "Captured patterns for transitions that feel native, directional, and absent of chrome.",
    source: "Talk notes", card_type: "note", status: "active",
    tags: ["motion", "systems", "design"],
    palette: "linear-gradient(140deg, oklch(0.82 0.04 225), oklch(0.58 0.1 220))",
    accent: "oklch(0.62 0.14 225)", x: 52, y: 18
  },
  {
    id: "c4", title: "The room tilt interaction",
    blurb: "A prototype study of a graph that looks 2D until the user physically lifts it into space.",
    source: "Prototype capture", card_type: "video", status: "active",
    tags: ["motion", "graph", "systems"],
    palette: "linear-gradient(145deg, oklch(0.72 0.06 275), oklch(0.43 0.12 270))",
    accent: "oklch(0.64 0.18 280)", x: 74, y: 30
  },
  {
    id: "c5", title: "Soft grids and private archives",
    blurb: "A book excerpt on collecting, display, and how interfaces become furniture for memory.",
    source: "Reading list", card_type: "book", status: "archived",
    tags: ["research", "archives", "design"],
    palette: "linear-gradient(145deg, oklch(0.84 0.04 80), oklch(0.63 0.09 65))",
    accent: "oklch(0.66 0.16 80)", x: 20, y: 82
  },
  {
    id: "c6", title: "Local-first intelligence",
    blurb: "A long thread about keeping AI close to the archive instead of outsourcing context to a black box.",
    source: "Saved thread", card_type: "social", status: "active",
    tags: ["systems", "research", "ai"],
    palette: "linear-gradient(150deg, oklch(0.76 0.03 190), oklch(0.55 0.08 190))",
    accent: "oklch(0.6 0.14 190)", x: 62, y: 74
  },
  {
    id: "c7", title: "Industrial shelf study",
    blurb: "Reference object with exposed screws, fine texture, and the exact restraint the product UI needs.",
    source: "Object board", card_type: "product", status: "active",
    tags: ["systems", "materials", "design"],
    palette: "linear-gradient(150deg, oklch(0.79 0.02 45), oklch(0.57 0.07 35))",
    accent: "oklch(0.62 0.14 45)", x: 84, y: 56
  },
  {
    id: "c8", title: "Cinema as interface pacing",
    blurb: "Editing references used to tune reveal timing, negative space, and the cadence of dense screens.",
    source: "Film notebook", card_type: "note", status: "archived",
    tags: ["cinema", "motion", "research"],
    palette: "linear-gradient(145deg, oklch(0.78 0.03 18), oklch(0.53 0.11 18))",
    accent: "oklch(0.61 0.18 18)", x: 43, y: 48
  },
  {
    id: "c9", title: "Tactile capture checklist",
    blurb: "A note card listing the minimum metadata required before a saved reference can be trusted again later.",
    source: "Ops notebook", card_type: "note", status: "active",
    tags: ["systems", "capture", "research"],
    palette: "linear-gradient(150deg, oklch(0.79 0.03 220), oklch(0.54 0.08 240))",
    accent: "oklch(0.58 0.12 235)", x: 12, y: 52
  },
  {
    id: "c10", title: "Signal colors in print rooms",
    blurb: "Reference scan showing how a restrained blue can still hold urgency against quiet paper stock.",
    source: "Print archive", card_type: "image", status: "archived",
    tags: ["design", "materials", "research"],
    palette: "linear-gradient(145deg, oklch(0.85 0.02 230), oklch(0.65 0.1 235))",
    accent: "oklch(0.56 0.13 238)", x: 88, y: 16
  },
  {
    id: "c11", title: "Delete-me duplicate screenshot",
    blurb: "An intentionally bad duplicate kept around to exercise the trash surface in the local rewrite.",
    source: "Import backlog", card_type: "image", status: "trashed",
    tags: ["cleanup", "space"],
    palette: "linear-gradient(145deg, oklch(0.72 0.01 250), oklch(0.46 0.03 250))",
    accent: "oklch(0.5 0.06 250)", x: 36, y: 90
  },
  {
    id: "c12", title: "Broken thumbnail fallback test",
    blurb: "A card retained to validate empty-image copy, archive resilience, and recoverable mistakes.",
    source: "QA queue", card_type: "product", status: "trashed",
    tags: ["cleanup", "systems"],
    palette: "linear-gradient(145deg, oklch(0.73 0.02 25), oklch(0.47 0.08 25))",
    accent: "oklch(0.54 0.12 25)", x: 58, y: 10
  }
].each do |attributes|
  card = Card.find_or_initialize_by(id: attributes[:id])
  card.assign_attributes(attributes.except(:tags))
  card.tags = attributes[:tags]
  card.save!
end

[
  { source_id: "c1", target_id: "c3", shared_tag: "design", label: "Museum labels <> Motion without ornament", weight: 3 },
  { source_id: "c1", target_id: "c5", shared_tag: "research", label: "Museum labels <> Soft grids and private archives", weight: 2 },
  { source_id: "c3", target_id: "c4", shared_tag: "motion", label: "Motion without ornament <> The room tilt interaction", weight: 3 },
  { source_id: "c3", target_id: "c7", shared_tag: "systems", label: "Motion without ornament <> Industrial shelf study", weight: 2 },
  { source_id: "c4", target_id: "c6", shared_tag: "systems", label: "The room tilt interaction <> Local-first intelligence", weight: 2 },
  { source_id: "c6", target_id: "c8", shared_tag: "research", label: "Local-first intelligence <> Cinema as interface pacing", weight: 1 },
  { source_id: "c5", target_id: "c8", shared_tag: "research", label: "Soft grids <> Cinema as interface pacing", weight: 2 },
  { source_id: "c2", target_id: "c7", shared_tag: "design", label: "Monochrome lobby <> Industrial shelf study", weight: 3 },
  { source_id: "c9", target_id: "c6", shared_tag: "systems", label: "Capture checklist <> Local-first intelligence", weight: 2 },
  { source_id: "c10", target_id: "c2", shared_tag: "design", label: "Signal colors <> Monochrome lobby", weight: 1 }
].each do |attributes|
  Link.find_or_create_by!(attributes)
end

[
  {
    id: "native-research",
    name: "Native research",
    description: "References that make the product feel cut from one material instead of assembled from UI tricks.",
    focus_tag: "systems",
    query_label: "smart space"
  },
  {
    id: "editorial-motion",
    name: "Editorial motion",
    description: "Transitions, pacing studies, and composition notes for movement that stays quiet but exact.",
    focus_tag: "motion",
    query_label: "smart space"
  },
  {
    id: "archive-grammar",
    name: "Archive grammar",
    description: "Examples of tags, metadata, and collections behaving like a language rather than a filing cabinet.",
    focus_tag: "research",
    query_label: "smart space"
  },
  {
    id: "visual-restraint",
    name: "Visual restraint",
    description: "Architecture, objects, and interface fragments that feel precise, blue-tinted, and deliberately sparse.",
    focus_tag: "design",
    query_label: "manual space"
  }
].each do |attributes|
  Space.find_or_create_by!(attributes)
end

[
  {
    id: "r1", card_id: "c1", kind: "title",
    current_value: "Museum labels for the internet",
    proposed_value: "Museum labels for the visual internet",
    confidence: 92,
    critique: "The proposed title sharpens the subject without changing the tone of the source.",
    state: "pending"
  },
  {
    id: "r2", card_id: "c6", kind: "description",
    current_value: "A long thread about keeping AI close to the archive instead of outsourcing context to a black box.",
    proposed_value: "A saved thread arguing for local AI that stays attached to the archive it is meant to understand.",
    confidence: 88,
    critique: "The rewrite removes black-box phrasing and makes the product implication easier to scan in dense lists.",
    state: "pending"
  },
  {
    id: "r3", card_id: "c9", kind: "tags",
    current_value: "systems · capture · research",
    proposed_value: "systems, capture, metadata",
    confidence: 85,
    critique: "The replacement tag set preserves meaning while making the card more discoverable from operational queries.",
    state: "pending"
  }
].each do |attributes|
  ReviewItem.find_or_create_by!(id: attributes[:id]) do |item|
    item.assign_attributes(attributes)
  end
end

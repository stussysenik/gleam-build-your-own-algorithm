import * as $types from "../byoa/types.mjs";
import {
  Active,
  Archived,
  Article,
  Book,
  Card,
  Description,
  Image,
  Link,
  Note,
  Product,
  ReviewItem,
  Social,
  Space,
  Tags,
  Title,
  Trashed,
  Video,
} from "../byoa/types.mjs";
import { toList } from "../gleam.mjs";

export function cards() {
  return toList([
    new Card(
      "c1",
      "Museum labels for the internet",
      "A research note on how references, thumbnails, and tags can feel curated instead of dumped.",
      "Are.na essay",
      new Article(),
      new Active(),
      toList(["design", "research", "systems"]),
      "linear-gradient(145deg, oklch(0.84 0.03 245), oklch(0.62 0.09 250))",
      "oklch(0.58 0.16 255)",
      18,
      24,
    ),
    new Card(
      "c2",
      "Monochrome lobby, Tokyo",
      "Architectural photograph with graphite flooring and cold daylight spilling across concrete.",
      "Photo archive",
      new Image(),
      new Active(),
      toList(["design", "space", "architecture"]),
      "linear-gradient(150deg, oklch(0.76 0.02 250), oklch(0.49 0.03 248))",
      "oklch(0.54 0.08 255)",
      30,
      62,
    ),
    new Card(
      "c3",
      "Motion without ornament",
      "Captured patterns for transitions that feel native, directional, and absent of chrome.",
      "Talk notes",
      new Note(),
      new Active(),
      toList(["motion", "systems", "design"]),
      "linear-gradient(140deg, oklch(0.82 0.04 225), oklch(0.58 0.1 220))",
      "oklch(0.62 0.14 225)",
      52,
      18,
    ),
    new Card(
      "c4",
      "The room tilt interaction",
      "A prototype study of a graph that looks 2D until the user physically lifts it into space.",
      "Prototype capture",
      new Video(),
      new Active(),
      toList(["motion", "graph", "systems"]),
      "linear-gradient(145deg, oklch(0.72 0.06 275), oklch(0.43 0.12 270))",
      "oklch(0.64 0.18 280)",
      74,
      30,
    ),
    new Card(
      "c5",
      "Soft grids and private archives",
      "A book excerpt on collecting, display, and how interfaces become furniture for memory.",
      "Reading list",
      new Book(),
      new Archived(),
      toList(["research", "archives", "design"]),
      "linear-gradient(145deg, oklch(0.84 0.04 80), oklch(0.63 0.09 65))",
      "oklch(0.66 0.16 80)",
      20,
      82,
    ),
    new Card(
      "c6",
      "Local-first intelligence",
      "A long thread about keeping AI close to the archive instead of outsourcing context to a black box.",
      "Saved thread",
      new Social(),
      new Active(),
      toList(["systems", "research", "ai"]),
      "linear-gradient(150deg, oklch(0.76 0.03 190), oklch(0.55 0.08 190))",
      "oklch(0.6 0.14 190)",
      62,
      74,
    ),
    new Card(
      "c7",
      "Industrial shelf study",
      "Reference object with exposed screws, fine texture, and the exact restraint the product UI needs.",
      "Object board",
      new Product(),
      new Active(),
      toList(["systems", "materials", "design"]),
      "linear-gradient(150deg, oklch(0.79 0.02 45), oklch(0.57 0.07 35))",
      "oklch(0.62 0.14 45)",
      84,
      56,
    ),
    new Card(
      "c8",
      "Cinema as interface pacing",
      "Editing references used to tune reveal timing, negative space, and the cadence of dense screens.",
      "Film notebook",
      new Note(),
      new Archived(),
      toList(["cinema", "motion", "research"]),
      "linear-gradient(145deg, oklch(0.78 0.03 18), oklch(0.53 0.11 18))",
      "oklch(0.61 0.18 18)",
      43,
      48,
    ),
    new Card(
      "c9",
      "Tactile capture checklist",
      "A note card listing the minimum metadata required before a saved reference can be trusted again later.",
      "Ops notebook",
      new Note(),
      new Active(),
      toList(["systems", "capture", "research"]),
      "linear-gradient(150deg, oklch(0.79 0.03 220), oklch(0.54 0.08 240))",
      "oklch(0.58 0.12 235)",
      12,
      52,
    ),
    new Card(
      "c10",
      "Signal colors in print rooms",
      "Reference scan showing how a restrained blue can still hold urgency against quiet paper stock.",
      "Print archive",
      new Image(),
      new Archived(),
      toList(["design", "materials", "research"]),
      "linear-gradient(145deg, oklch(0.85 0.02 230), oklch(0.65 0.1 235))",
      "oklch(0.56 0.13 238)",
      88,
      16,
    ),
    new Card(
      "c11",
      "Delete-me duplicate screenshot",
      "An intentionally bad duplicate kept around to exercise the trash surface in the local rewrite.",
      "Import backlog",
      new Image(),
      new Trashed(),
      toList(["cleanup", "space"]),
      "linear-gradient(145deg, oklch(0.72 0.01 250), oklch(0.46 0.03 250))",
      "oklch(0.5 0.06 250)",
      36,
      90,
    ),
    new Card(
      "c12",
      "Broken thumbnail fallback test",
      "A card retained to validate empty-image copy, archive resilience, and recoverable mistakes.",
      "QA queue",
      new Product(),
      new Trashed(),
      toList(["cleanup", "systems"]),
      "linear-gradient(145deg, oklch(0.73 0.02 25), oklch(0.47 0.08 25))",
      "oklch(0.54 0.12 25)",
      58,
      10,
    ),
  ]);
}

export function links() {
  return toList([
    new Link(
      "c1",
      "c3",
      "design",
      "Museum labels <> Motion without ornament",
      3,
    ),
    new Link(
      "c1",
      "c5",
      "research",
      "Museum labels <> Soft grids and private archives",
      2,
    ),
    new Link(
      "c3",
      "c4",
      "motion",
      "Motion without ornament <> The room tilt interaction",
      3,
    ),
    new Link(
      "c3",
      "c7",
      "systems",
      "Motion without ornament <> Industrial shelf study",
      2,
    ),
    new Link(
      "c4",
      "c6",
      "systems",
      "The room tilt interaction <> Local-first intelligence",
      2,
    ),
    new Link(
      "c6",
      "c8",
      "research",
      "Local-first intelligence <> Cinema as interface pacing",
      1,
    ),
    new Link(
      "c5",
      "c8",
      "research",
      "Soft grids <> Cinema as interface pacing",
      2,
    ),
    new Link(
      "c2",
      "c7",
      "design",
      "Monochrome lobby <> Industrial shelf study",
      3,
    ),
    new Link(
      "c9",
      "c6",
      "systems",
      "Capture checklist <> Local-first intelligence",
      2,
    ),
    new Link("c10", "c2", "design", "Signal colors <> Monochrome lobby", 1),
  ]);
}

export function spaces() {
  return toList([
    new Space(
      "native-research",
      "Native research",
      "References that make the product feel cut from one material instead of assembled from UI tricks.",
      "systems",
      "smart space",
    ),
    new Space(
      "editorial-motion",
      "Editorial motion",
      "Transitions, pacing studies, and composition notes for movement that stays quiet but exact.",
      "motion",
      "smart space",
    ),
    new Space(
      "archive-grammar",
      "Archive grammar",
      "Examples of tags, metadata, and collections behaving like a language rather than a filing cabinet.",
      "research",
      "smart space",
    ),
    new Space(
      "visual-restraint",
      "Visual restraint",
      "Architecture, objects, and interface fragments that feel precise, blue-tinted, and deliberately sparse.",
      "design",
      "manual space",
    ),
  ]);
}

export function review_items() {
  return toList([
    new ReviewItem(
      "r1",
      "c1",
      new Title(),
      "Museum labels for the internet",
      "Museum labels for the visual internet",
      92,
      "The proposed title sharpens the subject without changing the tone of the source.",
    ),
    new ReviewItem(
      "r2",
      "c6",
      new Description(),
      "A long thread about keeping AI close to the archive instead of outsourcing context to a black box.",
      "A saved thread arguing for local AI that stays attached to the archive it is meant to understand.",
      88,
      "The rewrite removes black-box phrasing and makes the product implication easier to scan in dense lists.",
    ),
    new ReviewItem(
      "r3",
      "c9",
      new Tags(),
      "systems · capture · research",
      "systems, capture, metadata",
      85,
      "The replacement tag set preserves meaning while making the card more discoverable from operational queries.",
    ),
  ]);
}

export function fallback_card() {
  return new Card(
    "fallback",
    "BYOA",
    "A visual archive baseline for the Gleam rewrite.",
    "Seed data",
    new Note(),
    new Active(),
    toList(["design"]),
    "linear-gradient(145deg, oklch(0.82 0.03 245), oklch(0.6 0.08 255))",
    "oklch(0.58 0.16 255)",
    50,
    50,
  );
}

export function card_type_label(card_type) {
  if (card_type instanceof Article) {
    return "Article";
  } else if (card_type instanceof Image) {
    return "Image";
  } else if (card_type instanceof Video) {
    return "Video";
  } else if (card_type instanceof Note) {
    return "Note";
  } else if (card_type instanceof Book) {
    return "Book";
  } else if (card_type instanceof Social) {
    return "Social";
  } else {
    return "Product";
  }
}

export function card_status_label(status) {
  if (status instanceof Active) {
    return "Library";
  } else if (status instanceof Archived) {
    return "Archive";
  } else {
    return "Trash";
  }
}

export function review_kind_label(kind) {
  if (kind instanceof Title) {
    return "Title";
  } else if (kind instanceof Description) {
    return "Description";
  } else {
    return "Tags";
  }
}

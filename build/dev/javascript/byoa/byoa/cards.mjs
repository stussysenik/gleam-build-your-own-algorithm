import * as $int from "../../gleam_stdlib/gleam/int.mjs";
import * as $list from "../../gleam_stdlib/gleam/list.mjs";
import * as $string from "../../gleam_stdlib/gleam/string.mjs";
import * as $types from "../byoa/types.mjs";
import {
  Active,
  ArchiveCard,
  Archived,
  Article,
  Book,
  Card,
  Image,
  MoveToTrash,
  Note,
  Product,
  RecoverToArchive,
  RecoverToLibrary,
  RestoreCard,
  Social,
  Trash,
  Trashed,
  Video,
} from "../byoa/types.mjs";
import {
  Ok,
  Error,
  toList,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
  isEqual,
} from "../gleam.mjs";

const FILEPATH = "src/byoa/cards.gleam";

export class CaptureDraft extends $CustomType {
  constructor(title, source, blurb, tags, card_type) {
    super();
    this.title = title;
    this.source = source;
    this.blurb = blurb;
    this.tags = tags;
    this.card_type = card_type;
  }
}
export const CaptureDraft$CaptureDraft = (title, source, blurb, tags, card_type) =>
  new CaptureDraft(title, source, blurb, tags, card_type);
export const CaptureDraft$isCaptureDraft = (value) =>
  value instanceof CaptureDraft;
export const CaptureDraft$CaptureDraft$title = (value) => value.title;
export const CaptureDraft$CaptureDraft$0 = (value) => value.title;
export const CaptureDraft$CaptureDraft$source = (value) => value.source;
export const CaptureDraft$CaptureDraft$1 = (value) => value.source;
export const CaptureDraft$CaptureDraft$blurb = (value) => value.blurb;
export const CaptureDraft$CaptureDraft$2 = (value) => value.blurb;
export const CaptureDraft$CaptureDraft$tags = (value) => value.tags;
export const CaptureDraft$CaptureDraft$3 = (value) => value.tags;
export const CaptureDraft$CaptureDraft$card_type = (value) => value.card_type;
export const CaptureDraft$CaptureDraft$4 = (value) => value.card_type;

export function new_draft() {
  return new CaptureDraft("", "", "", "", new Note());
}

export function insert(cards, card) {
  return listPrepend(card, cards);
}

function accent_for_type(card_type) {
  if (card_type instanceof Article) {
    return "oklch(0.58 0.16 255)";
  } else if (card_type instanceof Image) {
    return "oklch(0.61 0.14 235)";
  } else if (card_type instanceof Video) {
    return "oklch(0.63 0.18 290)";
  } else if (card_type instanceof Note) {
    return "oklch(0.55 0.14 210)";
  } else if (card_type instanceof Book) {
    return "oklch(0.66 0.15 80)";
  } else if (card_type instanceof Social) {
    return "oklch(0.59 0.14 190)";
  } else {
    return "oklch(0.62 0.14 45)";
  }
}

function palette_for_type(card_type) {
  if (card_type instanceof Article) {
    return "linear-gradient(145deg, oklch(0.83 0.03 245), oklch(0.6 0.08 255))";
  } else if (card_type instanceof Image) {
    return "linear-gradient(145deg, oklch(0.84 0.03 220), oklch(0.58 0.1 235))";
  } else if (card_type instanceof Video) {
    return "linear-gradient(145deg, oklch(0.76 0.05 300), oklch(0.47 0.12 290))";
  } else if (card_type instanceof Note) {
    return "linear-gradient(145deg, oklch(0.82 0.03 210), oklch(0.56 0.09 210))";
  } else if (card_type instanceof Book) {
    return "linear-gradient(145deg, oklch(0.83 0.04 85), oklch(0.64 0.1 70))";
  } else if (card_type instanceof Social) {
    return "linear-gradient(145deg, oklch(0.8 0.04 190), oklch(0.55 0.1 190))";
  } else {
    return "linear-gradient(145deg, oklch(0.79 0.03 45), oklch(0.56 0.09 36))";
  }
}

function parse_tags(source) {
  let _pipe = source;
  let _pipe$1 = $string.replace(_pipe, "·", ",");
  let _pipe$2 = $string.split(_pipe$1, ",");
  let _pipe$3 = $list.map(_pipe$2, $string.trim);
  return $list.filter(_pipe$3, (tag) => { return tag !== ""; });
}

export function prepare(cards, draft) {
  let title = $string.trim(draft.title);
  let source = $string.trim(draft.source);
  let blurb = $string.trim(draft.blurb);
  let tags = parse_tags(draft.tags);
  let $ = (((title === "") || (source === "")) || (blurb === "")) || (isEqual(
    tags,
    toList([])
  ));
  if ($) {
    return new Error(
      "Every capture needs a title, source, note, and at least one tag.",
    );
  } else {
    let index = $list.length(cards) + 1;
    let $1 = $int.modulo(index * 17, 68);
    let x_offset;
    if ($1 instanceof Ok) {
      x_offset = $1[0];
    } else {
      throw makeError(
        "let_assert",
        FILEPATH,
        "byoa/cards",
        46,
        "prepare",
        "Pattern match failed, no pattern matched the value.",
        {
          value: $1,
          start: 1255,
          end: 1311,
          pattern_start: 1266,
          pattern_end: 1278
        }
      )
    }
    let $2 = $int.modulo(index * 23, 68);
    let y_offset;
    if ($2 instanceof Ok) {
      y_offset = $2[0];
    } else {
      throw makeError(
        "let_assert",
        FILEPATH,
        "byoa/cards",
        47,
        "prepare",
        "Pattern match failed, no pattern matched the value.",
        {
          value: $2,
          start: 1318,
          end: 1374,
          pattern_start: 1329,
          pattern_end: 1341
        }
      )
    }
    return new Ok(
      new Card(
        "c" + $int.to_string(index),
        title,
        blurb,
        source,
        draft.card_type,
        new Active(),
        tags,
        palette_for_type(draft.card_type),
        accent_for_type(draft.card_type),
        16 + x_offset,
        16 + y_offset,
      ),
    );
  }
}

export function create(cards, draft) {
  let $ = prepare(cards, draft);
  if ($ instanceof Ok) {
    let card = $[0];
    return new Ok(insert(cards, card));
  } else {
    return $;
  }
}

export function update_status(cards, id, status) {
  return $list.map(
    cards,
    (card) => {
      let $ = card.id === id;
      if ($) {
        return new Card(
          card.id,
          card.title,
          card.blurb,
          card.source,
          card.card_type,
          status,
          card.tags,
          card.palette,
          card.accent,
          card.x,
          card.y,
        );
      } else {
        return card;
      }
    },
  );
}

export function apply_action(cards, id, action) {
  let _block;
  if (action instanceof ArchiveCard) {
    _block = new Archived();
  } else if (action instanceof RestoreCard) {
    _block = new Active();
  } else if (action instanceof MoveToTrash) {
    _block = new Trashed();
  } else if (action instanceof RecoverToLibrary) {
    _block = new Active();
  } else {
    _block = new Archived();
  }
  let status = _block;
  return update_status(cards, id, status);
}

export function actions_for(screen, status) {
  if (status instanceof Active) {
    return toList([new ArchiveCard(), new MoveToTrash()]);
  } else if (status instanceof Archived) {
    if (screen instanceof Trash) {
      return toList([new RecoverToLibrary(), new RecoverToArchive()]);
    } else {
      return toList([new RestoreCard(), new MoveToTrash()]);
    }
  } else {
    return toList([new RecoverToLibrary(), new RecoverToArchive()]);
  }
}

export function action_label(action) {
  if (action instanceof ArchiveCard) {
    return "Archive";
  } else if (action instanceof RestoreCard) {
    return "Restore";
  } else if (action instanceof MoveToTrash) {
    return "Move to trash";
  } else if (action instanceof RecoverToLibrary) {
    return "Recover to library";
  } else {
    return "Recover to archive";
  }
}

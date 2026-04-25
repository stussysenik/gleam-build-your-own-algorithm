import * as $json from "../../gleam_json/gleam/json.mjs";
import * as $decode from "../../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $string from "../../gleam_stdlib/gleam/string.mjs";
import * as $effect from "../../lustre/lustre/effect.mjs";
import * as $cards from "../byoa/cards.mjs";
import * as $types from "../byoa/types.mjs";
import {
  Article,
  Book,
  Description,
  Image,
  Note,
  Product,
  Social,
  Tags,
  Title,
  Video,
} from "../byoa/types.mjs";
import { Ok, Error, toList, CustomType as $CustomType } from "../gleam.mjs";
import {
  loadEnabled as load_enabled_internal,
  persistEnabled as persist_enabled_internal,
  analyzeCapture as analyze_capture_internal,
  rewriteReview as rewrite_review_internal,
} from "./ai_ffi.mjs";

export class AiDisabled extends $CustomType {}
export const AiStatus$AiDisabled = () => new AiDisabled();
export const AiStatus$isAiDisabled = (value) => value instanceof AiDisabled;

export class AiReady extends $CustomType {}
export const AiStatus$AiReady = () => new AiReady();
export const AiStatus$isAiReady = (value) => value instanceof AiReady;

export class AiAnalyzing extends $CustomType {}
export const AiStatus$AiAnalyzing = () => new AiAnalyzing();
export const AiStatus$isAiAnalyzing = (value) => value instanceof AiAnalyzing;

export class AiError extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const AiStatus$AiError = ($0) => new AiError($0);
export const AiStatus$isAiError = (value) => value instanceof AiError;
export const AiStatus$AiError$0 = (value) => value[0];

export class CaptureSuggestion extends $CustomType {
  constructor(title, blurb, tags, card_type, confidence, note) {
    super();
    this.title = title;
    this.blurb = blurb;
    this.tags = tags;
    this.card_type = card_type;
    this.confidence = confidence;
    this.note = note;
  }
}
export const CaptureSuggestion$CaptureSuggestion = (title, blurb, tags, card_type, confidence, note) =>
  new CaptureSuggestion(title, blurb, tags, card_type, confidence, note);
export const CaptureSuggestion$isCaptureSuggestion = (value) =>
  value instanceof CaptureSuggestion;
export const CaptureSuggestion$CaptureSuggestion$title = (value) => value.title;
export const CaptureSuggestion$CaptureSuggestion$0 = (value) => value.title;
export const CaptureSuggestion$CaptureSuggestion$blurb = (value) => value.blurb;
export const CaptureSuggestion$CaptureSuggestion$1 = (value) => value.blurb;
export const CaptureSuggestion$CaptureSuggestion$tags = (value) => value.tags;
export const CaptureSuggestion$CaptureSuggestion$2 = (value) => value.tags;
export const CaptureSuggestion$CaptureSuggestion$card_type = (value) =>
  value.card_type;
export const CaptureSuggestion$CaptureSuggestion$3 = (value) => value.card_type;
export const CaptureSuggestion$CaptureSuggestion$confidence = (value) =>
  value.confidence;
export const CaptureSuggestion$CaptureSuggestion$4 = (value) =>
  value.confidence;
export const CaptureSuggestion$CaptureSuggestion$note = (value) => value.note;
export const CaptureSuggestion$CaptureSuggestion$5 = (value) => value.note;

export class ReviewSuggestion extends $CustomType {
  constructor(proposed_value, confidence, critique) {
    super();
    this.proposed_value = proposed_value;
    this.confidence = confidence;
    this.critique = critique;
  }
}
export const ReviewSuggestion$ReviewSuggestion = (proposed_value, confidence, critique) =>
  new ReviewSuggestion(proposed_value, confidence, critique);
export const ReviewSuggestion$isReviewSuggestion = (value) =>
  value instanceof ReviewSuggestion;
export const ReviewSuggestion$ReviewSuggestion$proposed_value = (value) =>
  value.proposed_value;
export const ReviewSuggestion$ReviewSuggestion$0 = (value) =>
  value.proposed_value;
export const ReviewSuggestion$ReviewSuggestion$confidence = (value) =>
  value.confidence;
export const ReviewSuggestion$ReviewSuggestion$1 = (value) => value.confidence;
export const ReviewSuggestion$ReviewSuggestion$critique = (value) =>
  value.critique;
export const ReviewSuggestion$ReviewSuggestion$2 = (value) => value.critique;

export function load_enabled(to_message) {
  return $effect.from(
    (dispatch) => {
      return load_enabled_internal(
        (enabled) => { return dispatch(to_message(enabled)); },
      );
    },
  );
}

export function persist_enabled(enabled) {
  return $effect.from((_) => { return persist_enabled_internal(enabled); });
}

function card_type_decoder() {
  return $decode.then$(
    $decode.string,
    (value) => {
      if (value === "article") {
        return $decode.success(new Article());
      } else if (value === "image") {
        return $decode.success(new Image());
      } else if (value === "video") {
        return $decode.success(new Video());
      } else if (value === "note") {
        return $decode.success(new Note());
      } else if (value === "book") {
        return $decode.success(new Book());
      } else if (value === "social") {
        return $decode.success(new Social());
      } else if (value === "product") {
        return $decode.success(new Product());
      } else {
        return $decode.failure(new Article(), "CardType");
      }
    },
  );
}

function capture_suggestion_decoder() {
  return $decode.field(
    "title",
    $decode.string,
    (title) => {
      return $decode.field(
        "blurb",
        $decode.string,
        (blurb) => {
          return $decode.field(
            "tags",
            $decode.list($decode.string),
            (tags) => {
              return $decode.field(
                "card_type",
                card_type_decoder(),
                (card_type) => {
                  return $decode.field(
                    "confidence",
                    $decode.int,
                    (confidence) => {
                      return $decode.field(
                        "note",
                        $decode.string,
                        (note) => {
                          return $decode.success(
                            new CaptureSuggestion(
                              title,
                              blurb,
                              $string.join(tags, ", "),
                              card_type,
                              confidence,
                              note,
                            ),
                          );
                        },
                      );
                    },
                  );
                },
              );
            },
          );
        },
      );
    },
  );
}

function parse_capture_suggestion(payload) {
  let $ = $json.parse(payload, capture_suggestion_decoder());
  if ($ instanceof Ok) {
    return $;
  } else {
    return new Error("The local AI result could not be decoded.");
  }
}

function card_type_name(card_type) {
  if (card_type instanceof Article) {
    return "article";
  } else if (card_type instanceof Image) {
    return "image";
  } else if (card_type instanceof Video) {
    return "video";
  } else if (card_type instanceof Note) {
    return "note";
  } else if (card_type instanceof Book) {
    return "book";
  } else if (card_type instanceof Social) {
    return "social";
  } else {
    return "product";
  }
}

export function analyze_capture(draft, on_success, on_error) {
  let title;
  let source;
  let blurb;
  let tags;
  let card_type;
  title = draft.title;
  source = draft.source;
  blurb = draft.blurb;
  tags = draft.tags;
  card_type = draft.card_type;
  let _block;
  let _pipe = $json.object(
    toList([
      ["title", $json.string(title)],
      ["source", $json.string(source)],
      ["blurb", $json.string(blurb)],
      ["tags", $json.string(tags)],
      ["card_type", $json.string(card_type_name(card_type))],
    ]),
  );
  _block = $json.to_string(_pipe);
  let payload = _block;
  return $effect.from(
    (dispatch) => {
      return analyze_capture_internal(
        payload,
        (raw) => {
          let $ = parse_capture_suggestion(raw);
          if ($ instanceof Ok) {
            let suggestion = $[0];
            return dispatch(on_success(suggestion));
          } else {
            let message = $[0];
            return dispatch(on_error(message));
          }
        },
        (message) => { return dispatch(on_error(message)); },
      );
    },
  );
}

function review_suggestion_decoder() {
  return $decode.field(
    "proposed_value",
    $decode.string,
    (proposed_value) => {
      return $decode.field(
        "confidence",
        $decode.int,
        (confidence) => {
          return $decode.field(
            "critique",
            $decode.string,
            (critique) => {
              return $decode.success(
                new ReviewSuggestion(proposed_value, confidence, critique),
              );
            },
          );
        },
      );
    },
  );
}

function parse_review_suggestion(payload) {
  let $ = $json.parse(payload, review_suggestion_decoder());
  if ($ instanceof Ok) {
    return $;
  } else {
    return new Error("The local AI review result could not be decoded.");
  }
}

function review_kind_name(kind) {
  if (kind instanceof Title) {
    return "title";
  } else if (kind instanceof Description) {
    return "description";
  } else {
    return "tags";
  }
}

export function rewrite_review(card, item, on_success, on_error) {
  let _block;
  let _pipe = $json.object(
    toList([
      ["title", $json.string(card.title)],
      ["source", $json.string(card.source)],
      ["blurb", $json.string(card.blurb)],
      ["tags", $json.array(card.tags, $json.string)],
      ["kind", $json.string(review_kind_name(item.kind))],
      ["current_value", $json.string(item.current_value)],
      ["proposed_value", $json.string(item.proposed_value)],
    ]),
  );
  _block = $json.to_string(_pipe);
  let payload = _block;
  return $effect.from(
    (dispatch) => {
      return rewrite_review_internal(
        payload,
        (raw) => {
          let $ = parse_review_suggestion(raw);
          if ($ instanceof Ok) {
            let suggestion = $[0];
            return dispatch(on_success(suggestion));
          } else {
            let message = $[0];
            return dispatch(on_error(message));
          }
        },
        (message) => { return dispatch(on_error(message)); },
      );
    },
  );
}

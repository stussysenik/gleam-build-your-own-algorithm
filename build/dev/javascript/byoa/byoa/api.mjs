import * as $json from "../../gleam_json/gleam/json.mjs";
import * as $decode from "../../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $effect from "../../lustre/lustre/effect.mjs";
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
import { Ok, toList, CustomType as $CustomType } from "../gleam.mjs";
import { request as request_internal } from "./api_ffi.mjs";

export class BootPayload extends $CustomType {
  constructor(cards, links, spaces, review_items) {
    super();
    this.cards = cards;
    this.links = links;
    this.spaces = spaces;
    this.review_items = review_items;
  }
}
export const BootPayload$BootPayload = (cards, links, spaces, review_items) =>
  new BootPayload(cards, links, spaces, review_items);
export const BootPayload$isBootPayload = (value) =>
  value instanceof BootPayload;
export const BootPayload$BootPayload$cards = (value) => value.cards;
export const BootPayload$BootPayload$0 = (value) => value.cards;
export const BootPayload$BootPayload$links = (value) => value.links;
export const BootPayload$BootPayload$1 = (value) => value.links;
export const BootPayload$BootPayload$spaces = (value) => value.spaces;
export const BootPayload$BootPayload$2 = (value) => value.spaces;
export const BootPayload$BootPayload$review_items = (value) =>
  value.review_items;
export const BootPayload$BootPayload$3 = (value) => value.review_items;

function review_kind_decoder() {
  return $decode.then$(
    $decode.string,
    (value) => {
      if (value === "title") {
        return $decode.success(new Title());
      } else if (value === "description") {
        return $decode.success(new Description());
      } else if (value === "tags") {
        return $decode.success(new Tags());
      } else {
        return $decode.failure(new Title(), "ReviewKind");
      }
    },
  );
}

function review_item_decoder() {
  return $decode.field(
    "id",
    $decode.string,
    (id) => {
      return $decode.field(
        "card_id",
        $decode.string,
        (card_id) => {
          return $decode.field(
            "kind",
            review_kind_decoder(),
            (kind) => {
              return $decode.field(
                "current_value",
                $decode.string,
                (current_value) => {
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
                                new ReviewItem(
                                  id,
                                  card_id,
                                  kind,
                                  current_value,
                                  proposed_value,
                                  confidence,
                                  critique,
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
    },
  );
}

function space_decoder() {
  return $decode.field(
    "id",
    $decode.string,
    (id) => {
      return $decode.field(
        "name",
        $decode.string,
        (name) => {
          return $decode.field(
            "description",
            $decode.string,
            (description) => {
              return $decode.field(
                "focus_tag",
                $decode.string,
                (focus_tag) => {
                  return $decode.field(
                    "query_label",
                    $decode.string,
                    (query_label) => {
                      return $decode.success(
                        new Space(id, name, description, focus_tag, query_label),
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

function link_decoder() {
  return $decode.field(
    "source_id",
    $decode.string,
    (source_id) => {
      return $decode.field(
        "target_id",
        $decode.string,
        (target_id) => {
          return $decode.field(
            "shared_tag",
            $decode.string,
            (shared_tag) => {
              return $decode.field(
                "label",
                $decode.string,
                (label) => {
                  return $decode.field(
                    "weight",
                    $decode.int,
                    (weight) => {
                      return $decode.success(
                        new Link(
                          source_id,
                          target_id,
                          shared_tag,
                          label,
                          weight,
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
}

function card_status_decoder() {
  return $decode.then$(
    $decode.string,
    (value) => {
      if (value === "active") {
        return $decode.success(new Active());
      } else if (value === "archived") {
        return $decode.success(new Archived());
      } else if (value === "trashed") {
        return $decode.success(new Trashed());
      } else {
        return $decode.failure(new Active(), "CardStatus");
      }
    },
  );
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

function card_decoder() {
  return $decode.field(
    "id",
    $decode.string,
    (id) => {
      return $decode.field(
        "title",
        $decode.string,
        (title) => {
          return $decode.field(
            "blurb",
            $decode.string,
            (blurb) => {
              return $decode.field(
                "source",
                $decode.string,
                (source) => {
                  return $decode.field(
                    "card_type",
                    card_type_decoder(),
                    (card_type) => {
                      return $decode.field(
                        "status",
                        card_status_decoder(),
                        (status) => {
                          return $decode.field(
                            "tags",
                            $decode.list($decode.string),
                            (tags) => {
                              return $decode.field(
                                "palette",
                                $decode.string,
                                (palette) => {
                                  return $decode.field(
                                    "accent",
                                    $decode.string,
                                    (accent) => {
                                      return $decode.field(
                                        "x",
                                        $decode.int,
                                        (x) => {
                                          return $decode.field(
                                            "y",
                                            $decode.int,
                                            (y) => {
                                              return $decode.success(
                                                new Card(
                                                  id,
                                                  title,
                                                  blurb,
                                                  source,
                                                  card_type,
                                                  status,
                                                  tags,
                                                  palette,
                                                  accent,
                                                  x,
                                                  y,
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

function boot_payload_decoder() {
  return $decode.field(
    "cards",
    $decode.list(card_decoder()),
    (cards) => {
      return $decode.field(
        "links",
        $decode.list(link_decoder()),
        (links) => {
          return $decode.field(
            "spaces",
            $decode.list(space_decoder()),
            (spaces) => {
              return $decode.field(
                "review_items",
                $decode.list(review_item_decoder()),
                (review_items) => {
                  return $decode.success(
                    new BootPayload(cards, links, spaces, review_items),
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

function request_payload(method, path, body) {
  let _pipe = $json.object(
    toList([
      ["method", $json.string(method)],
      ["path", $json.string(path)],
      ["body", $json.string(body)],
    ]),
  );
  return $json.to_string(_pipe);
}

function request(method, path, body, on_success, on_error) {
  return $effect.from(
    (dispatch) => {
      return request_internal(
        request_payload(method, path, body),
        (payload) => { return dispatch(on_success(payload)); },
        (message) => { return dispatch(on_error(message)); },
      );
    },
  );
}

export function load_boot(on_success, on_error) {
  return request(
    "GET",
    "/api/v1/bootstrap",
    "",
    (payload) => {
      let $ = $json.parse(payload, boot_payload_decoder());
      if ($ instanceof Ok) {
        let data = $[0];
        return on_success(data);
      } else {
        return on_error("The Rails bootstrap payload could not be decoded.");
      }
    },
    on_error,
  );
}

function nested_user_decoder() {
  return $decode.field(
    "email",
    $decode.string,
    (email) => { return $decode.success(email); },
  );
}

function user_email_decoder() {
  return $decode.field(
    "user",
    nested_user_decoder(),
    (user) => { return $decode.success(user); },
  );
}

function auth_payload(email, password) {
  let _pipe = $json.object(
    toList([
      ["email", $json.string(email)],
      ["password", $json.string(password)],
    ]),
  );
  return $json.to_string(_pipe);
}

export function login(email, password, on_success, on_error) {
  return request(
    "POST",
    "/api/v1/auth/login",
    auth_payload(email, password),
    (payload) => {
      let $ = $json.parse(payload, user_email_decoder());
      if ($ instanceof Ok) {
        let user_email = $[0];
        return on_success(user_email);
      } else {
        return on_error("The Rails auth response could not be decoded.");
      }
    },
    on_error,
  );
}

export function signup(email, password, on_success, on_error) {
  return request(
    "POST",
    "/api/v1/auth/signup",
    auth_payload(email, password),
    (payload) => {
      let $ = $json.parse(payload, user_email_decoder());
      if ($ instanceof Ok) {
        let user_email = $[0];
        return on_success(user_email);
      } else {
        return on_error("The Rails auth response could not be decoded.");
      }
    },
    on_error,
  );
}

function card_status_name(status) {
  if (status instanceof Active) {
    return "active";
  } else if (status instanceof Archived) {
    return "archived";
  } else {
    return "trashed";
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

function card_payload(card) {
  let _pipe = $json.object(
    toList([
      ["id", $json.string(card.id)],
      ["title", $json.string(card.title)],
      ["blurb", $json.string(card.blurb)],
      ["source", $json.string(card.source)],
      ["card_type", $json.string(card_type_name(card.card_type))],
      ["status", $json.string(card_status_name(card.status))],
      ["tags", $json.array(card.tags, $json.string)],
      ["palette", $json.string(card.palette)],
      ["accent", $json.string(card.accent)],
      ["x", $json.int(card.x)],
      ["y", $json.int(card.y)],
    ]),
  );
  return $json.to_string(_pipe);
}

function request_without_response(method, path, body, on_success, on_error) {
  return request(method, path, body, (_) => { return on_success(); }, on_error);
}

export function create_card(card, on_success, on_error) {
  return request_without_response(
    "POST",
    "/api/v1/cards",
    card_payload(card),
    on_success,
    on_error,
  );
}

export function update_card_status(id, status, on_success, on_error) {
  return request_without_response(
    "PATCH",
    "/api/v1/cards/" + id,
    (() => {
      let _pipe = $json.object(
        toList([["status", $json.string(card_status_name(status))]]),
      );
      return $json.to_string(_pipe);
    })(),
    on_success,
    on_error,
  );
}

function review_item_payload(item) {
  let _pipe = $json.object(
    toList([
      ["proposed_value", $json.string(item.proposed_value)],
      ["confidence", $json.int(item.confidence)],
      ["critique", $json.string(item.critique)],
    ]),
  );
  return $json.to_string(_pipe);
}

export function apply_review(item, on_success, on_error) {
  return request_without_response(
    "POST",
    ("/api/v1/review_items/" + item.id) + "/apply",
    review_item_payload(item),
    on_success,
    on_error,
  );
}

export function dismiss_review(id, on_success, on_error) {
  return request_without_response(
    "POST",
    ("/api/v1/review_items/" + id) + "/dismiss",
    "",
    on_success,
    on_error,
  );
}

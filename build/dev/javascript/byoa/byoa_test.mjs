import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import { None, Some } from "../gleam_stdlib/gleam/option.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $gleeunit from "../gleeunit/gleeunit.mjs";
import * as $byoa from "./byoa.mjs";
import * as $ai from "./byoa/ai.mjs";
import * as $cards from "./byoa/cards.mjs";
import * as $data from "./byoa/data.mjs";
import * as $export from "./byoa/export.mjs";
import * as $routes from "./byoa/routes.mjs";
import * as $types from "./byoa/types.mjs";
import {
  Article,
  Byoa,
  Default,
  Editor,
  Editorial,
  Glassmorphism,
  Login,
  MoveToTrash,
  Nord,
  Review,
  Shadcn,
  SkinDefault,
  SpaceDetail,
  Storybook,
  Trashed,
  Warm,
} from "./byoa/types.mjs";
import { Ok, Empty as $Empty, makeError, isEqual } from "./gleam.mjs";

const FILEPATH = "test/byoa_test.gleam";

export function main() {
  return $gleeunit.main();
}

export function filters_cards_by_query_test() {
  let matches = $byoa.visible_cards($data.cards(), "motion", new None());
  let $ = $list.length(matches);
  let $1 = 3;
  if (!($ === $1)) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      23,
      "filters_cards_by_query_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $, start: 565, end: 585 },
        right: { kind: "literal", value: $1, start: 589, end: 590 },
        start: 558,
        end: 590,
        expression_start: 565
      }
    )
  }
  return undefined;
}

export function filters_cards_by_focus_tag_test() {
  let matches = $byoa.visible_cards($data.cards(), "", new Some("systems"));
  let $ = $list.length(matches);
  let $1 = 7;
  if (!($ === $1)) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      28,
      "filters_cards_by_focus_tag_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $, start: 716, end: 736 },
        right: { kind: "literal", value: $1, start: 740, end: 741 },
        start: 709,
        end: 741,
        expression_start: 716
      }
    )
  }
  return undefined;
}

export function serendipity_index_wraps_test() {
  let $ = $byoa.next_serendipity_index(7, 8);
  let $1 = 0;
  if (!($ === $1)) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      32,
      "serendipity_index_wraps_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $, start: 794, end: 827 },
        right: { kind: "literal", value: $1, start: 831, end: 832 },
        start: 787,
        end: 832,
        expression_start: 794
      }
    )
  }
  return undefined;
}

export function private_route_gates_to_login_test() {
  let model = $byoa.init_model("/spaces/native-research");
  let $ = model.screen;
  if (!(isEqual($, new Login()))) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      38,
      "private_route_gates_to_login_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $, start: 948, end: 960 },
        right: { kind: "literal", value: new Login(), start: 964, end: 969 },
        start: 941,
        end: 969,
        expression_start: 948
      }
    )
  }
  let $1 = model.pending_screen;
  let $2 = new Some(new SpaceDetail("native-research"));
  if (!(isEqual($1, $2))) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      39,
      "private_route_gates_to_login_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $1, start: 979, end: 999 },
        right: { kind: "literal", value: $2, start: 1003, end: 1039 },
        start: 972,
        end: 1039,
        expression_start: 979
      }
    )
  }
  let $3 = $byoa.current_route(model);
  let $4 = "/login?redirectTo=/spaces/native-research";
  if (!($3 === $4)) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      40,
      "private_route_gates_to_login_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $3, start: 1049, end: 1074 },
        right: { kind: "literal", value: $4, start: 1082, end: 1125 },
        start: 1042,
        end: 1125,
        expression_start: 1049
      }
    )
  }
  return undefined;
}

export function route_parser_supports_space_deep_links_test() {
  let parsed = $routes.parse("#/spaces/native-research");
  let $ = parsed.screen;
  let $1 = new SpaceDetail("native-research");
  if (!(isEqual($, $1))) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      47,
      "route_parser_supports_space_deep_links_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $, start: 1250, end: 1263 },
        right: { kind: "literal", value: $1, start: 1267, end: 1297 },
        start: 1243,
        end: 1297,
        expression_start: 1250
      }
    )
  }
  return undefined;
}

export function storybook_route_is_private_and_redirectable_test() {
  let parsed = $routes.parse("/login?redirectTo=/storybook");
  let $ = parsed.redirect_to;
  let $1 = new Some(new Storybook());
  if (!(isEqual($, $1))) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      52,
      "storybook_route_is_private_and_redirectable_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $, start: 1430, end: 1448 },
        right: { kind: "literal", value: $1, start: 1452, end: 1467 },
        start: 1423,
        end: 1467,
        expression_start: 1430
      }
    )
  }
  let model = $byoa.init_model("/storybook");
  let $2 = model.screen;
  if (!(isEqual($2, new Login()))) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      55,
      "storybook_route_is_private_and_redirectable_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $2, start: 1522, end: 1534 },
        right: { kind: "literal", value: new Login(), start: 1538, end: 1543 },
        start: 1515,
        end: 1543,
        expression_start: 1522
      }
    )
  }
  let $3 = $byoa.current_route(model);
  let $4 = "/login?redirectTo=/storybook";
  if (!($3 === $4)) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      56,
      "storybook_route_is_private_and_redirectable_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $3, start: 1553, end: 1578 },
        right: { kind: "literal", value: $4, start: 1582, end: 1612 },
        start: 1546,
        end: 1612,
        expression_start: 1553
      }
    )
  }
  return undefined;
}

export function invalid_route_goes_to_not_found_test() {
  let model = $byoa.init_model("/missing");
  let $ = $byoa.current_route(model);
  let $1 = "/not-found";
  if (!($ === $1)) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      61,
      "invalid_route_goes_to_not_found_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $, start: 1715, end: 1740 },
        right: { kind: "literal", value: $1, start: 1744, end: 1756 },
        start: 1708,
        end: 1756,
        expression_start: 1715
      }
    )
  }
  return undefined;
}

export function login_redirects_back_to_pending_screen_test() {
  let _block;
  let _pipe = $byoa.init_model("/spaces/native-research");
  let _pipe$1 = $byoa.update_model(
    _pipe,
    new $byoa.AuthEmailChanged("builder@example.com"),
  );
  let _pipe$2 = $byoa.update_model(
    _pipe$1,
    new $byoa.AuthPasswordChanged("123456"),
  );
  let _pipe$3 = $byoa.update_model(_pipe$2, new $byoa.SubmitLogin());
  _block = $byoa.update_model(
    _pipe$3,
    new $byoa.AuthSucceeded("builder@example.com"),
  );
  let model = _block;
  if (!model.signed_in) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      72,
      "login_redirects_back_to_pending_screen_test",
      "Assertion failed.",
      {
        kind: "expression",
        expression: { kind: "expression", value: false, start: 2129, end: 2144 },
        start: 2122,
        end: 2144,
        expression_start: 2129
      }
    )
  }
  let $ = model.screen;
  let $1 = new SpaceDetail("native-research");
  if (!(isEqual($, $1))) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      73,
      "login_redirects_back_to_pending_screen_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $, start: 2154, end: 2166 },
        right: { kind: "literal", value: $1, start: 2170, end: 2200 },
        start: 2147,
        end: 2200,
        expression_start: 2154
      }
    )
  }
  return undefined;
}

function signed_in_model() {
  let _pipe = $byoa.init_model("/landing");
  let _pipe$1 = $byoa.update_model(
    _pipe,
    new $byoa.AuthEmailChanged("builder@example.com"),
  );
  let _pipe$2 = $byoa.update_model(
    _pipe$1,
    new $byoa.AuthPasswordChanged("123456"),
  );
  let _pipe$3 = $byoa.update_model(_pipe$2, new $byoa.SubmitLogin());
  return $byoa.update_model(
    _pipe$3,
    new $byoa.AuthSucceeded("builder@example.com"),
  );
}

export function review_apply_updates_card_metadata_test() {
  let _block;
  let _pipe = signed_in_model();
  let _pipe$1 = $byoa.update_model(_pipe, new $byoa.Navigate(new Review()));
  let _pipe$2 = $byoa.update_model(_pipe$1, new $byoa.ReviewDismiss());
  let _pipe$3 = $byoa.update_model(_pipe$2, new $byoa.ReviewDismissed("r1"));
  let _pipe$4 = $byoa.update_model(_pipe$3, new $byoa.ReviewDismiss());
  let _pipe$5 = $byoa.update_model(_pipe$4, new $byoa.ReviewDismissed("r2"));
  let _pipe$6 = $byoa.update_model(
    _pipe$5,
    new $byoa.ReviewProposedChanged("systems, capture, metadata"),
  );
  let _pipe$7 = $byoa.update_model(_pipe$6, new $byoa.ReviewApply());
  _block = $byoa.update_model(_pipe$7, new $byoa.ReviewApplied("r3"));
  let model = _block;
  let matches = $byoa.visible_cards(model.cards, "", new Some("metadata"));
  let $ = $list.length(matches);
  let $1 = 1;
  if (!($ === $1)) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      91,
      "review_apply_updates_card_metadata_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $, start: 2805, end: 2825 },
        right: { kind: "literal", value: $1, start: 2829, end: 2830 },
        start: 2798,
        end: 2830,
        expression_start: 2805
      }
    )
  }
  return undefined;
}

export function card_action_moves_items_to_trash_test() {
  let _block;
  let _pipe = signed_in_model();
  let _pipe$1 = $byoa.update_model(
    _pipe,
    new $byoa.RunCardAction("c1", new MoveToTrash()),
  );
  _block = $byoa.update_model(
    _pipe$1,
    new $byoa.CardActionPersisted("c1", new MoveToTrash()),
  );
  let model = _block;
  let matches = $byoa.visible_cards(model.cards, "Museum labels", new None());
  let card;
  if (matches instanceof $Empty) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "byoa_test",
      101,
      "card_action_moves_items_to_trash_test",
      "Pattern match failed, no pattern matched the value.",
      {
        value: matches,
        start: 3127,
        end: 3154,
        pattern_start: 3138,
        pattern_end: 3144
      }
    )
  } else {
    let $ = matches.tail;
    if ($ instanceof $Empty) {
      card = matches.head;
    } else {
      throw makeError(
        "let_assert",
        FILEPATH,
        "byoa_test",
        101,
        "card_action_moves_items_to_trash_test",
        "Pattern match failed, no pattern matched the value.",
        {
          value: matches,
          start: 3127,
          end: 3154,
          pattern_start: 3138,
          pattern_end: 3144
        }
      )
    }
  }
  let $1 = card.status;
  if (!(isEqual($1, new Trashed()))) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      102,
      "card_action_moves_items_to_trash_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $1, start: 3164, end: 3175 },
        right: { kind: "literal", value: new Trashed(), start: 3179, end: 3186 },
        start: 3157,
        end: 3186,
        expression_start: 3164
      }
    )
  }
  return undefined;
}

function string_contains(haystack, needle) {
  return $string.contains(haystack, needle);
}

export function capture_save_adds_card_and_export_preview_test() {
  let _block;
  let _pipe = signed_in_model();
  let _pipe$1 = $byoa.update_model(_pipe, new $byoa.Navigate(new Editor()));
  let _pipe$2 = $byoa.update_model(
    _pipe$1,
    new $byoa.CaptureTitleChanged("Fresh capture"),
  );
  let _pipe$3 = $byoa.update_model(
    _pipe$2,
    new $byoa.CaptureSourceChanged("Notebook"),
  );
  let _pipe$4 = $byoa.update_model(
    _pipe$3,
    new $byoa.CaptureBlurbChanged("A new card from the local editor."),
  );
  let _pipe$5 = $byoa.update_model(
    _pipe$4,
    new $byoa.CaptureTagsChanged("notes, editor"),
  );
  _block = $byoa.update_model(_pipe$5, new $byoa.SaveCapture());
  let draft_model = _block;
  let $ = $cards.prepare(draft_model.cards, draft_model.capture_draft);
  let card;
  if ($ instanceof Ok) {
    card = $[0];
  } else {
    throw makeError(
      "let_assert",
      FILEPATH,
      "byoa_test",
      116,
      "capture_save_adds_card_and_export_preview_test",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 3683,
        end: 3764,
        pattern_start: 3694,
        pattern_end: 3702
      }
    )
  }
  let model = $byoa.update_model(draft_model, new $byoa.CapturePersisted(card));
  let matches = $byoa.visible_cards(model.cards, "Fresh capture", new None());
  let $1 = $list.length(matches);
  let $2 = 1;
  if (!($1 === $2)) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      120,
      "capture_save_adds_card_and_export_preview_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $1, start: 3920, end: 3940 },
        right: { kind: "literal", value: $2, start: 3944, end: 3945 },
        start: 3913,
        end: 3945,
        expression_start: 3920
      }
    )
  }
  let preview = $export.render(
    model.cards,
    $data.spaces(),
    model.review_items,
    new $export.JsonExport(),
  );
  let $3 = "Fresh capture";
  if (!string_contains(preview, $3)) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      130,
      "capture_save_adds_card_and_export_preview_test",
      "Assertion failed.",
      {
        kind: "function_call",
        arguments: [
          { kind: "expression", value: preview, start: 4105, end: 4112 },
          { kind: "literal", value: $3, start: 4114, end: 4129 },
        ],
        start: 4082,
        end: 4130,
        expression_start: 4089
      }
    )
  }
  return undefined;
}

export function capture_ai_result_populates_missing_metadata_test() {
  let _block;
  let _pipe = signed_in_model();
  let _pipe$1 = $byoa.update_model(_pipe, new $byoa.Navigate(new Editor()));
  let _pipe$2 = $byoa.update_model(_pipe$1, new $byoa.AiPreferenceLoaded(true));
  let _pipe$3 = $byoa.update_model(
    _pipe$2,
    new $byoa.CaptureSourceChanged("Notebook"),
  );
  let _pipe$4 = $byoa.update_model(
    _pipe$3,
    new $byoa.CaptureBlurbChanged(
      "A fast pass over graph metadata for the local archive.",
    ),
  );
  _block = $byoa.update_model(
    _pipe$4,
    new $byoa.CaptureAiFinished(
      new $ai.CaptureSuggestion(
        "Graph Metadata Notes",
        "A fast pass over graph metadata for the local archive.",
        "graph, metadata, systems",
        new Article(),
        84,
        "Suggested from the local classifier.",
      ),
    ),
  );
  let model = _block;
  let $ = model.capture_draft.title;
  let $1 = "Graph Metadata Notes";
  if (!($ === $1)) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      153,
      "capture_ai_result_populates_missing_metadata_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $, start: 4884, end: 4909 },
        right: { kind: "literal", value: $1, start: 4913, end: 4935 },
        start: 4877,
        end: 4935,
        expression_start: 4884
      }
    )
  }
  let $2 = model.capture_draft.tags;
  let $3 = "graph, metadata, systems";
  if (!($2 === $3)) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      154,
      "capture_ai_result_populates_missing_metadata_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $2, start: 4945, end: 4969 },
        right: { kind: "literal", value: $3, start: 4973, end: 4999 },
        start: 4938,
        end: 4999,
        expression_start: 4945
      }
    )
  }
  return undefined;
}

export function review_ai_result_rewrites_current_item_test() {
  let _block;
  let _pipe = signed_in_model();
  let _pipe$1 = $byoa.update_model(_pipe, new $byoa.Navigate(new Review()));
  let _pipe$2 = $byoa.update_model(_pipe$1, new $byoa.AiPreferenceLoaded(true));
  _block = $byoa.update_model(
    _pipe$2,
    new $byoa.ReviewAiFinished(
      new $ai.ReviewSuggestion(
        "systems, capture, metadata",
        81,
        "Sharper retrieval tags.",
      ),
    ),
  );
  let model = _block;
  let $ = $list.first(model.review_items);
  let item;
  if ($ instanceof Ok) {
    item = $[0];
  } else {
    throw makeError(
      "let_assert",
      FILEPATH,
      "byoa_test",
      170,
      "review_ai_result_rewrites_current_item_test",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 5415,
        end: 5467,
        pattern_start: 5426,
        pattern_end: 5434
      }
    )
  }
  let $1 = item.proposed_value;
  let $2 = "systems, capture, metadata";
  if (!($1 === $2)) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      171,
      "review_ai_result_rewrites_current_item_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $1, start: 5477, end: 5496 },
        right: { kind: "literal", value: $2, start: 5500, end: 5528 },
        start: 5470,
        end: 5528,
        expression_start: 5477
      }
    )
  }
  let $3 = item.confidence;
  let $4 = 81;
  if (!($3 === $4)) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      172,
      "review_ai_result_rewrites_current_item_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $3, start: 5538, end: 5553 },
        right: { kind: "literal", value: $4, start: 5557, end: 5559 },
        start: 5531,
        end: 5559,
        expression_start: 5538
      }
    )
  }
  return undefined;
}

export function theme_name_default_test() {
  let $ = $byoa.theme_name(new Default());
  let $1 = "default";
  if (!($ === $1)) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      190,
      "theme_name_default_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $, start: 6064, end: 6088 },
        right: { kind: "literal", value: $1, start: 6092, end: 6101 },
        start: 6057,
        end: 6101,
        expression_start: 6064
      }
    )
  }
  return undefined;
}

export function theme_name_byoa_test() {
  let $ = $byoa.theme_name(new Byoa());
  let $1 = "byoa";
  if (!($ === $1)) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      194,
      "theme_name_byoa_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $, start: 6146, end: 6167 },
        right: { kind: "literal", value: $1, start: 6171, end: 6177 },
        start: 6139,
        end: 6177,
        expression_start: 6146
      }
    )
  }
  return undefined;
}

export function theme_name_nord_test() {
  let $ = $byoa.theme_name(new Nord());
  let $1 = "nord";
  if (!($ === $1)) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      198,
      "theme_name_nord_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $, start: 6222, end: 6243 },
        right: { kind: "literal", value: $1, start: 6247, end: 6253 },
        start: 6215,
        end: 6253,
        expression_start: 6222
      }
    )
  }
  return undefined;
}

export function skin_name_default_test() {
  let $ = $byoa.skin_name(new SkinDefault());
  let $1 = "default";
  if (!($ === $1)) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      202,
      "skin_name_default_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $, start: 6300, end: 6327 },
        right: { kind: "literal", value: $1, start: 6331, end: 6340 },
        start: 6293,
        end: 6340,
        expression_start: 6300
      }
    )
  }
  return undefined;
}

export function skin_name_shadcn_test() {
  let $ = $byoa.skin_name(new Shadcn());
  let $1 = "shadcn";
  if (!($ === $1)) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      206,
      "skin_name_shadcn_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $, start: 6386, end: 6408 },
        right: { kind: "literal", value: $1, start: 6412, end: 6420 },
        start: 6379,
        end: 6420,
        expression_start: 6386
      }
    )
  }
  return undefined;
}

export function typography_name_editorial_test() {
  let $ = $byoa.typography_name(new Editorial());
  let $1 = "editorial";
  if (!($ === $1)) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      210,
      "typography_name_editorial_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $, start: 6475, end: 6506 },
        right: { kind: "literal", value: $1, start: 6510, end: 6521 },
        start: 6468,
        end: 6521,
        expression_start: 6475
      }
    )
  }
  return undefined;
}

export function typography_name_warm_test() {
  let $ = $byoa.typography_name(new Warm());
  let $1 = "warm";
  if (!($ === $1)) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      214,
      "typography_name_warm_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $, start: 6571, end: 6597 },
        right: { kind: "literal", value: $1, start: 6601, end: 6607 },
        start: 6564,
        end: 6607,
        expression_start: 6571
      }
    )
  }
  return undefined;
}

export function theme_change_updates_model_test() {
  let model = $byoa.init_model("/landing");
  let updated = $byoa.update_model(
    model,
    new $byoa.ThemeChanged(new Glassmorphism()),
  );
  let $ = $byoa.theme_name(updated.theme);
  let $1 = "glassmorphism";
  if (!($ === $1)) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      220,
      "theme_change_updates_model_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $, start: 6780, end: 6810 },
        right: { kind: "literal", value: $1, start: 6814, end: 6829 },
        start: 6773,
        end: 6829,
        expression_start: 6780
      }
    )
  }
  return undefined;
}

export function skin_change_updates_model_test() {
  let model = $byoa.init_model("/landing");
  let updated = $byoa.update_model(model, new $byoa.SkinChanged(new Shadcn()));
  let $ = $byoa.skin_name(updated.skin);
  let $1 = "shadcn";
  if (!($ === $1)) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      226,
      "skin_change_updates_model_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $, start: 6993, end: 7021 },
        right: { kind: "literal", value: $1, start: 7025, end: 7033 },
        start: 6986,
        end: 7033,
        expression_start: 6993
      }
    )
  }
  return undefined;
}

export function typography_change_updates_model_test() {
  let model = $byoa.init_model("/landing");
  let updated = $byoa.update_model(
    model,
    new $byoa.TypographyChanged(new Warm()),
  );
  let $ = $byoa.typography_name(updated.typography);
  let $1 = "warm";
  if (!($ === $1)) {
    throw makeError(
      "assert",
      FILEPATH,
      "byoa_test",
      232,
      "typography_change_updates_model_test",
      "Assertion failed.",
      {
        kind: "binary_operator",
        operator: "==",
        left: { kind: "expression", value: $, start: 7207, end: 7247 },
        right: { kind: "literal", value: $1, start: 7251, end: 7257 },
        start: 7200,
        end: 7257,
        expression_start: 7207
      }
    )
  }
  return undefined;
}

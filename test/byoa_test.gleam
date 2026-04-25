import byoa
import byoa/ai
import byoa/cards
import byoa/data
import byoa/export
import byoa/routes
import byoa/types.{
  Article, Byoa, Default, Editor, Editorial, Glassmorphism, Login, MoveToTrash,
  Nord, Review, Shadcn, SkinDefault, SpaceDetail, Storybook, Trashed, Warm,
}
import gleam/list
import gleam/option.{None, Some}
import gleam/string
import gleeunit

pub fn main() -> Nil {
  gleeunit.main()
}

// gleeunit test functions end in `_test`
pub fn filters_cards_by_query_test() {
  let matches = byoa.visible_cards(data.cards(), "motion", None)
  assert list.length(matches) == 3
}

pub fn filters_cards_by_focus_tag_test() {
  let matches = byoa.visible_cards(data.cards(), "", Some("systems"))
  assert list.length(matches) == 7
}

pub fn serendipity_index_wraps_test() {
  assert byoa.next_serendipity_index(7, 8) == 0
}

pub fn private_route_gates_to_login_test() {
  let model = byoa.init_model("/spaces/native-research")

  assert model.screen == Login
  assert model.pending_screen == Some(SpaceDetail("native-research"))
  assert byoa.current_route(model)
    == "/login?redirectTo=/spaces/native-research"
}

pub fn route_parser_supports_space_deep_links_test() {
  let parsed = routes.parse("#/spaces/native-research")

  assert parsed.screen == SpaceDetail("native-research")
}

pub fn storybook_route_is_private_and_redirectable_test() {
  let parsed = routes.parse("/login?redirectTo=/storybook")
  assert parsed.redirect_to == Some(Storybook)

  let model = byoa.init_model("/storybook")
  assert model.screen == Login
  assert byoa.current_route(model) == "/login?redirectTo=/storybook"
}

pub fn invalid_route_goes_to_not_found_test() {
  let model = byoa.init_model("/missing")
  assert byoa.current_route(model) == "/not-found"
}

pub fn login_redirects_back_to_pending_screen_test() {
  let model =
    byoa.init_model("/spaces/native-research")
    |> byoa.update_model(byoa.AuthEmailChanged("builder@example.com"))
    |> byoa.update_model(byoa.AuthPasswordChanged("123456"))
    |> byoa.update_model(byoa.SubmitLogin)
    |> byoa.update_model(byoa.AuthSucceeded("builder@example.com"))

  assert model.signed_in
  assert model.screen == SpaceDetail("native-research")
}

pub fn review_apply_updates_card_metadata_test() {
  let model =
    signed_in_model()
    |> byoa.update_model(byoa.Navigate(Review))
    |> byoa.update_model(byoa.ReviewDismiss)
    |> byoa.update_model(byoa.ReviewDismissed("r1"))
    |> byoa.update_model(byoa.ReviewDismiss)
    |> byoa.update_model(byoa.ReviewDismissed("r2"))
    |> byoa.update_model(byoa.ReviewProposedChanged(
      "systems, capture, metadata",
    ))
    |> byoa.update_model(byoa.ReviewApply)
    |> byoa.update_model(byoa.ReviewApplied("r3"))

  let matches = byoa.visible_cards(model.cards, "", Some("metadata"))
  assert list.length(matches) == 1
}

pub fn card_action_moves_items_to_trash_test() {
  let model =
    signed_in_model()
    |> byoa.update_model(byoa.RunCardAction("c1", MoveToTrash))
    |> byoa.update_model(byoa.CardActionPersisted("c1", MoveToTrash))

  let matches = byoa.visible_cards(model.cards, "Museum labels", None)
  let assert [card] = matches
  assert card.status == Trashed
}

pub fn capture_save_adds_card_and_export_preview_test() {
  let draft_model =
    signed_in_model()
    |> byoa.update_model(byoa.Navigate(Editor))
    |> byoa.update_model(byoa.CaptureTitleChanged("Fresh capture"))
    |> byoa.update_model(byoa.CaptureSourceChanged("Notebook"))
    |> byoa.update_model(byoa.CaptureBlurbChanged(
      "A new card from the local editor.",
    ))
    |> byoa.update_model(byoa.CaptureTagsChanged("notes, editor"))
    |> byoa.update_model(byoa.SaveCapture)
  let assert Ok(card) = cards.prepare(draft_model.cards, draft_model.capture_draft)
  let model = byoa.update_model(draft_model, byoa.CapturePersisted(card))

  let matches = byoa.visible_cards(model.cards, "Fresh capture", None)
  assert list.length(matches) == 1

  let preview =
    export.render(
      model.cards,
      data.spaces(),
      model.review_items,
      export.JsonExport,
    )

  assert string_contains(preview, "Fresh capture")
}

pub fn capture_ai_result_populates_missing_metadata_test() {
  let model =
    signed_in_model()
    |> byoa.update_model(byoa.Navigate(Editor))
    |> byoa.update_model(byoa.AiPreferenceLoaded(True))
    |> byoa.update_model(byoa.CaptureSourceChanged("Notebook"))
    |> byoa.update_model(byoa.CaptureBlurbChanged(
      "A fast pass over graph metadata for the local archive.",
    ))
    |> byoa.update_model(
      byoa.CaptureAiFinished(ai.CaptureSuggestion(
        title: "Graph Metadata Notes",
        blurb: "A fast pass over graph metadata for the local archive.",
        tags: "graph, metadata, systems",
        card_type: Article,
        confidence: 84,
        note: "Suggested from the local classifier.",
      )),
    )

  assert model.capture_draft.title == "Graph Metadata Notes"
  assert model.capture_draft.tags == "graph, metadata, systems"
}

pub fn review_ai_result_rewrites_current_item_test() {
  let model =
    signed_in_model()
    |> byoa.update_model(byoa.Navigate(Review))
    |> byoa.update_model(byoa.AiPreferenceLoaded(True))
    |> byoa.update_model(
      byoa.ReviewAiFinished(ai.ReviewSuggestion(
        proposed_value: "systems, capture, metadata",
        confidence: 81,
        critique: "Sharper retrieval tags.",
      )),
    )

  let assert Ok(item) = list.first(model.review_items)
  assert item.proposed_value == "systems, capture, metadata"
  assert item.confidence == 81
}

fn signed_in_model() -> byoa.Model {
  byoa.init_model("/landing")
  |> byoa.update_model(byoa.AuthEmailChanged("builder@example.com"))
  |> byoa.update_model(byoa.AuthPasswordChanged("123456"))
  |> byoa.update_model(byoa.SubmitLogin)
  |> byoa.update_model(byoa.AuthSucceeded("builder@example.com"))
}

fn string_contains(haystack: String, needle: String) -> Bool {
  string.contains(haystack, needle)
}

// ── Theme / Skin / Typography Tests ──

pub fn theme_name_default_test() {
  assert byoa.theme_name(Default) == "default"
}

pub fn theme_name_byoa_test() {
  assert byoa.theme_name(Byoa) == "byoa"
}

pub fn theme_name_nord_test() {
  assert byoa.theme_name(Nord) == "nord"
}

pub fn skin_name_default_test() {
  assert byoa.skin_name(SkinDefault) == "default"
}

pub fn skin_name_shadcn_test() {
  assert byoa.skin_name(Shadcn) == "shadcn"
}

pub fn typography_name_editorial_test() {
  assert byoa.typography_name(Editorial) == "editorial"
}

pub fn typography_name_warm_test() {
  assert byoa.typography_name(Warm) == "warm"
}

pub fn theme_change_updates_model_test() {
  let model = byoa.init_model("/landing")
  let updated = byoa.update_model(model, byoa.ThemeChanged(Glassmorphism))
  assert byoa.theme_name(updated.theme) == "glassmorphism"
}

pub fn skin_change_updates_model_test() {
  let model = byoa.init_model("/landing")
  let updated = byoa.update_model(model, byoa.SkinChanged(Shadcn))
  assert byoa.skin_name(updated.skin) == "shadcn"
}

pub fn typography_change_updates_model_test() {
  let model = byoa.init_model("/landing")
  let updated = byoa.update_model(model, byoa.TypographyChanged(Warm))
  assert byoa.typography_name(updated.typography) == "warm"
}

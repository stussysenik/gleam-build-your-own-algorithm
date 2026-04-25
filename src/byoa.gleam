//// The model owns every bit of demo state that matters to the port.
//// That keeps the reducer explicit and lets every view stay a pure projection.
//// Screen rendering stays flat on purpose.
//// Complex state transitions live in `update_model`; these functions only describe UI.

import byoa/ai
import byoa/api
import byoa/auth
import byoa/browser
import byoa/cards
import byoa/data
import byoa/export
import byoa/messages
import byoa/review_queue
import byoa/routes
import byoa/search
import byoa/storybook
import byoa/types.{
  type Accent, type Card, type CardAction, type CardStatus, type CardType,
  type Density, type GraphRenderer, type Link, type ReviewItem, type Screen,
type Skin, type Space, type Theme, type Typography, Active, Archive, ArchiveCard,
  Archived, Article, Book, Brutalist, Byoa, Cobalt, Compact, Constellation, Cozy,
  Dark, Default, Editor, Ember, Editorial, Glassmorphism, Glassmorphic, Graph,
  Helvetica, Home, Image, InterMono, Landing, Login, Material,
  Moss, MoveToTrash, Muji, Nasa, Native, Neubrutalism, NotFound, Nord, Note,
  Outline, Product, RecoverToArchive, RecoverToLibrary, RestoreCard, RetroTerminal,
  Review, Rose, Serendipity, Settings, Shadcn, Signup, SkinBrutalist, SkinDefault,
  Social, SpaceDetail, Spaces, Storybook, Technical, Trash, Trashed, Video, Warm,
}
import byoa/ui
import gleam/int
import gleam/list
import gleam/option.{type Option, None, Some}
import gleam/string
import lustre
import lustre/attribute
import lustre/effect
import lustre/element.{type Element, none}
import lustre/element/html
import lustre/element/svg
import lustre/event

pub type Model {
  Model(
    screen: Screen,
    pending_screen: Option(Screen),
    query: String,
    theme: Theme,
    skin: Skin,
    typography: Typography,
    accent: Accent,
    density: Density,
    serendipity_index: Int,
    focus_tag: Option(String),
    signed_in: Bool,
    user_email: String,
    auth_email: String,
    auth_password: String,
    auth_error: Option(String),
    api_loading: Bool,
    api_error: Option(String),
    cards: List(Card),
    links: List(Link),
    spaces: List(Space),
    review_items: List(ReviewItem),
    graph_min_weight: Int,
    graph_renderer: GraphRenderer,
    selected_graph_card_id: Option(String),
    capture_draft: cards.CaptureDraft,
    capture_error: Option(String),
    export_format: export.ExportFormat,
    ai_enabled: Bool,
    ai_status: ai.AiStatus,
    ai_note: Option(String),
  )
}

pub type Msg {
  RouteChanged(String)
  Navigate(Screen)
  SearchChanged(String)
  ThemeChanged(Theme)
  SkinChanged(Skin)
  TypographyChanged(Typography)
  AccentChanged(Accent)
  DensityChanged(Density)
  CycleSerendipity
  FocusTag(String)
  ClearFocus
  OpenSpaceLibrary(String)
  OpenSpaceGraph(String)
  OpenSpaceDetail(String)
  JumpToGraph(String)
  AuthEmailChanged(String)
  AuthPasswordChanged(String)
  SubmitLogin
  SubmitSignup
  Logout
  RunCardAction(String, CardAction)
  ReviewApply
  ReviewDismiss
  ReviewProposedChanged(String)
  ReviewReset
  GraphMinWeightChanged(Int)
  GraphRendererChanged(GraphRenderer)
  SelectGraphCard(String)
  CaptureTitleChanged(String)
  CaptureSourceChanged(String)
  CaptureBlurbChanged(String)
  CaptureTagsChanged(String)
  CaptureTypeChanged(CardType)
  SaveCapture
  ExportFormatChanged(export.ExportFormat)
  AiPreferenceLoaded(Bool)
  ToggleAiEnabled
  AnalyzeCaptureWithAi
  CaptureAiFinished(ai.CaptureSuggestion)
  CaptureAiFailed(String)
  RewriteReviewWithAi
  ReviewAiFinished(ai.ReviewSuggestion)
  ReviewAiFailed(String)
  ApiBootLoaded(api.BootPayload)
  ApiBootFailed(String)
  AuthSucceeded(String)
  AuthFailed(String)
  CapturePersisted(Card)
  CardActionPersisted(String, CardAction)
  ReviewApplied(String)
  ReviewDismissed(String)
  ApiMutationFailed(String)
}

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", browser.current_route())
  Nil
}

fn init(start_path: String) -> #(Model, effect.Effect(Msg)) {
  let model = init_model(start_path)

  #(
    model,
    effect.batch([
      browser.sync(current_route(model)),
      browser.listen(RouteChanged),
      ai.load_enabled(AiPreferenceLoaded),
      api.load_boot(ApiBootLoaded, ApiBootFailed),
    ]),
  )
}

fn update(model: Model, msg: Msg) -> #(Model, effect.Effect(Msg)) {
  let next = update_model(model, msg)
  let next_route = current_route(next)
  let route_effect = case msg {
    RouteChanged(path) ->
      case next_route != routes.canonical(path) {
        True -> browser.sync(next_route)
        False -> effect.none()
      }
    _ ->
      case next_route != current_route(model) {
        True -> browser.sync(next_route)
        False -> effect.none()
      }
  }

  #(next, effect.batch([route_effect, ai_effect(model, msg), api_effect(model, msg)]))
}

pub fn init_model(start_path: String) -> Model {
  let base =
    Model(
      screen: Landing,
      pending_screen: None,
      query: "",
      theme: Default,
      skin: SkinDefault,
      typography: Editorial,
      accent: Cobalt,
      density: Cozy,
      serendipity_index: 0,
      focus_tag: None,
      signed_in: False,
      user_email: "",
      auth_email: "",
      auth_password: "",
      auth_error: None,
      api_loading: True,
      api_error: None,
      cards: data.cards(),
      links: data.links(),
      spaces: data.spaces(),
      review_items: data.review_items(),
      graph_min_weight: 1,
      graph_renderer: Constellation,
      selected_graph_card_id: None,
      capture_draft: cards.new_draft(),
      capture_error: None,
      export_format: export.JsonExport,
      ai_enabled: False,
      ai_status: ai.AiDisabled,
      ai_note: None,
    )

  let parsed = routes.parse(start_path)
  apply_requested_route(base, parsed.screen, parsed.redirect_to)
}

pub fn update_model(model: Model, msg: Msg) -> Model {
  let copy = messages.english()

  case msg {
    RouteChanged(path) -> {
      let parsed = routes.parse(path)
      apply_requested_route(model, parsed.screen, parsed.redirect_to)
    }
    Navigate(screen) -> navigate(model, screen)
    SearchChanged(query) -> Model(..model, query: query)
    ThemeChanged(theme) -> Model(..model, theme: theme)
    SkinChanged(skin) -> Model(..model, skin: skin)
    TypographyChanged(typo) -> Model(..model, typography: typo)
    AccentChanged(accent) -> Model(..model, accent: accent)
    DensityChanged(density) -> Model(..model, density: density)
    CycleSerendipity ->
      Model(
        ..model,
        serendipity_index: next_serendipity_index(
          model.serendipity_index,
          list.length(search.browseable_cards(model.cards)),
        ),
      )
    FocusTag(tag) -> Model(..model, focus_tag: Some(tag), screen: Graph)
    ClearFocus -> Model(..model, focus_tag: None)
    OpenSpaceLibrary(tag) ->
      Model(
        ..model,
        screen: Home,
        query: tag,
        focus_tag: Some(tag),
        selected_graph_card_id: None,
      )
    OpenSpaceGraph(tag) ->
      Model(
        ..model,
        screen: Graph,
        focus_tag: Some(tag),
        selected_graph_card_id: None,
      )
    OpenSpaceDetail(id) -> navigate(model, SpaceDetail(id))
    JumpToGraph(tag) ->
      Model(
        ..model,
        screen: Graph,
        focus_tag: Some(tag),
        selected_graph_card_id: None,
      )
    AuthEmailChanged(email) ->
      Model(..model, auth_email: email, auth_error: None)
    AuthPasswordChanged(password) ->
      Model(..model, auth_password: password, auth_error: None)
    SubmitLogin ->
      case
        auth.authenticate(
          model.auth_email,
          model.auth_password,
          copy.auth_error_blank,
          copy.auth_error_password,
        )
      {
        Ok(_) -> Model(..model, auth_error: None, api_error: None)
        Error(message) -> Model(..model, auth_error: Some(message))
      }
    SubmitSignup ->
      case
        auth.authenticate(
          model.auth_email,
          model.auth_password,
          copy.auth_error_blank,
          copy.auth_error_password,
        )
      {
        Ok(_) -> Model(..model, auth_error: None, api_error: None)
        Error(message) -> Model(..model, auth_error: Some(message))
      }
    Logout ->
      Model(
        ..model,
        screen: Landing,
        pending_screen: None,
        signed_in: False,
        user_email: "",
        auth_email: "",
        auth_password: "",
        auth_error: None,
        api_error: None,
        query: "",
        focus_tag: None,
        selected_graph_card_id: None,
      )
    RunCardAction(_, _) -> Model(..model, api_error: None)
    ReviewApply ->
      case review_queue.current(model.review_items) {
        Some(_) -> Model(..model, api_error: None)
        None -> model
      }
    ReviewDismiss ->
      case review_queue.current(model.review_items) {
        Some(_) -> Model(..model, api_error: None)
        None -> model
      }
    ReviewProposedChanged(value) ->
      case review_queue.current(model.review_items) {
        Some(item) ->
          Model(
            ..model,
            review_items: review_queue.update_proposed_value(
              model.review_items,
              item.id,
              value,
            ),
          )
        None -> model
      }
    ReviewReset ->
      case review_queue.current(model.review_items) {
        Some(item) ->
          Model(
            ..model,
            review_items: review_queue.update_proposed_value(
              model.review_items,
              item.id,
              item.current_value,
            ),
          )
        None -> model
      }
    GraphMinWeightChanged(weight) -> Model(..model, graph_min_weight: weight)
    GraphRendererChanged(renderer) -> Model(..model, graph_renderer: renderer)
    SelectGraphCard(id) ->
      case card_by_id(search.browseable_cards(model.cards), id) {
        Some(card) ->
          Model(
            ..model,
            selected_graph_card_id: Some(id),
            focus_tag: Some(search.primary_tag(card)),
          )
        None -> model
      }
    CaptureTitleChanged(title) ->
      Model(
        ..model,
        capture_draft: cards.CaptureDraft(..model.capture_draft, title: title),
        capture_error: None,
      )
    CaptureSourceChanged(source) ->
      Model(
        ..model,
        capture_draft: cards.CaptureDraft(..model.capture_draft, source: source),
        capture_error: None,
      )
    CaptureBlurbChanged(blurb) ->
      Model(
        ..model,
        capture_draft: cards.CaptureDraft(..model.capture_draft, blurb: blurb),
        capture_error: None,
      )
    CaptureTagsChanged(tags) ->
      Model(
        ..model,
        capture_draft: cards.CaptureDraft(..model.capture_draft, tags: tags),
        capture_error: None,
      )
    CaptureTypeChanged(card_type) ->
      Model(
        ..model,
        capture_draft: cards.CaptureDraft(
          ..model.capture_draft,
          card_type: card_type,
        ),
      )
    SaveCapture ->
      case cards.prepare(model.cards, model.capture_draft) {
        Ok(_) ->
          Model(
            ..model,
            capture_error: None,
            api_error: None,
          )
        Error(message) -> Model(..model, capture_error: Some(message))
      }
    ExportFormatChanged(format) -> Model(..model, export_format: format)
    AiPreferenceLoaded(enabled) ->
      Model(
        ..model,
        ai_enabled: enabled,
        ai_status: ai_status_for_enabled(enabled),
        ai_note: None,
      )
    ToggleAiEnabled -> {
      let enabled = !model.ai_enabled
      Model(
        ..model,
        ai_enabled: enabled,
        ai_status: ai_status_for_enabled(enabled),
        ai_note: None,
      )
    }
    AnalyzeCaptureWithAi ->
      case model.ai_enabled {
        True ->
          Model(
            ..model,
            ai_status: ai.AiAnalyzing,
            ai_note: None,
            capture_error: None,
          )
        False -> Model(..model, capture_error: Some(copy.ai_disabled_notice))
      }
    CaptureAiFinished(suggestion) -> {
      let cards.CaptureDraft(title:, source:, blurb:, tags:, card_type: _) =
        model.capture_draft
      let next_title = case string_is_blank(title) {
        True -> suggestion.title
        False -> title
      }
      let next_blurb = case string_is_blank(blurb) {
        True -> suggestion.blurb
        False -> blurb
      }
      let next_tags = case string_is_blank(tags) {
        True -> suggestion.tags
        False -> tags
      }

      Model(
        ..model,
        capture_draft: cards.CaptureDraft(
          title: next_title,
          source: source,
          blurb: next_blurb,
          tags: next_tags,
          card_type: suggestion.card_type,
        ),
        ai_status: ai.AiReady,
        ai_note: Some(
          copy.ai_note_label
          <> ": "
          <> suggestion.note
          <> " "
          <> copy.review_confidence_label
          <> " "
          <> int.to_string(suggestion.confidence)
          <> "%",
        ),
      )
    }
    CaptureAiFailed(message) ->
      Model(..model, ai_status: ai.AiError(message), ai_note: None)
    RewriteReviewWithAi ->
      case model.ai_enabled {
        True -> Model(..model, ai_status: ai.AiAnalyzing, ai_note: None)
        False -> Model(..model, ai_status: ai.AiError(copy.ai_disabled_notice))
      }
    ReviewAiFinished(suggestion) ->
      case review_queue.current(model.review_items) {
        Some(item) ->
          Model(
            ..model,
            review_items: review_queue.replace_suggestion(
              model.review_items,
              item.id,
              suggestion.proposed_value,
              suggestion.confidence,
              suggestion.critique,
            ),
            ai_status: ai.AiReady,
            ai_note: Some(copy.ai_note_label <> ": " <> suggestion.critique),
          )
        None -> Model(..model, ai_status: ai.AiReady)
      }
    ReviewAiFailed(message) ->
      Model(..model, ai_status: ai.AiError(message), ai_note: None)
    ApiBootLoaded(payload) -> {
      let api.BootPayload(cards:, links:, spaces:, review_items:) = payload
      Model(
        ..model,
        api_loading: False,
        api_error: None,
        cards: cards,
        links: links,
        spaces: spaces,
        review_items: review_items,
      )
    }
    ApiBootFailed(message) ->
      Model(..model, api_loading: False, api_error: Some(message))
    AuthSucceeded(email) -> complete_auth_success(model, email)
    AuthFailed(message) -> Model(..model, auth_error: Some(message))
    CapturePersisted(card) ->
      Model(
        ..model,
        screen: Home,
        cards: cards.insert(model.cards, card),
        capture_draft: cards.new_draft(),
        capture_error: None,
        ai_note: None,
      )
    CardActionPersisted(id, action) ->
      Model(
        ..model,
        cards: cards.apply_action(model.cards, id, action),
        api_error: None,
      )
    ReviewApplied(id) -> {
      let #(next_cards, next_items) =
        review_queue.apply(model.cards, model.review_items, id)
      Model(..model, cards: next_cards, review_items: next_items, api_error: None)
    }
    ReviewDismissed(id) ->
      Model(
        ..model,
        review_items: review_queue.dismiss(model.review_items, id),
        api_error: None,
      )
    ApiMutationFailed(message) -> Model(..model, api_error: Some(message))
  }
}

pub fn current_route(model: Model) -> String {
  case model.screen {
    Login ->
      case model.pending_screen {
        Some(screen) -> routes.login_redirect_path(screen)
        None -> routes.format(Login)
      }
    _ -> routes.format(model.screen)
  }
}

pub fn visible_cards(
  cards: List(Card),
  query: String,
  focus_tag: Option(String),
) -> List(Card) {
  search.visible_cards(cards, query, focus_tag)
}

fn view(model: Model) -> Element(Msg) {
  let copy = messages.english()

  case is_public_screen(model.screen) {
    True -> guest_view(copy, model)
    False -> app_view(copy, model)
  }
}

fn guest_view(copy: messages.Messages, model: Model) -> Element(Msg) {
  html.div(
    [
      attribute.class("app-shell guest-mode"),
      attribute.attribute("data-theme", theme_name(model.theme)),
      attribute.attribute("data-skin", skin_name(model.skin)),
      attribute.attribute("data-typography", typography_name(model.typography)),
      attribute.attribute("data-accent", accent_name(model.accent)),
      attribute.attribute("data-density", density_name(model.density)),
    ],
    [
      api_status_banner(model),
      case model.screen {
        Landing -> landing_view(copy, model)
        Login -> auth_view(copy, model, False)
        Signup -> auth_view(copy, model, True)
        NotFound -> not_found_view(messages.section(NotFound))
        _ -> landing_view(copy, model)
      },
    ],
  )
}

fn app_view(copy: messages.Messages, model: Model) -> Element(Msg) {
  let workspace_cards = search.browseable_cards(model.cards)
  let visible =
    search.visible_cards(
      cards_for_screen(model, model.screen),
      model.query,
      model.focus_tag,
    )
  let shell_links = search.visible_links(model.links, workspace_cards, 1, None)
  let featured = serendipity_card(model.cards, model.serendipity_index)

  html.div(
    [
      attribute.class("app-shell"),
      attribute.attribute("data-theme", theme_name(model.theme)),
      attribute.attribute("data-skin", skin_name(model.skin)),
      attribute.attribute("data-typography", typography_name(model.typography)),
      attribute.attribute("data-accent", accent_name(model.accent)),
      attribute.attribute("data-density", density_name(model.density)),
    ],
    [
      api_status_banner(model),
      html.div([attribute.class("frame")], [
        sidebar(copy, model, workspace_cards, shell_links),
        html.div([attribute.class("main-panel")], [
          topbar(copy, model, visible, shell_links),
          metric_strip(copy, visible, shell_links, model.spaces),
          page_view(copy, model, visible, workspace_cards, featured),
        ]),
      ]),
      mobile_nav(copy, model.screen),
    ],
  )
}

fn landing_view(copy: messages.Messages, model: Model) -> Element(Msg) {
  let section = messages.section(Landing)
  let demo_cards = list.take(model.cards, 6)

  html.div([attribute.class("guest-shell")], [
    html.section([attribute.class("guest-hero")], [
      html.div([attribute.class("brand-lockup")], [
        html.p([attribute.class("eyebrow")], [html.text(section.label)]),
        html.h1([attribute.class("landing-title")], [html.text(section.title)]),
        html.p([attribute.class("landing-body")], [html.text(section.body)]),
      ]),
      html.div([attribute.class("landing-actions")], [
        html.button(
          [
            attribute.class("primary-action"),
            attribute.type_("button"),
            event.on_click(Navigate(Signup)),
          ],
          [html.text(copy.landing_primary_action)],
        ),
        html.button(
          [
            attribute.class("ghost-action"),
            attribute.type_("button"),
            event.on_click(Navigate(Login)),
          ],
          [html.text(copy.landing_secondary_action)],
        ),
      ]),
      html.p([attribute.class("sidebar-body")], [html.text(copy.demo_note)]),
      html.div(
        [attribute.class("feature-grid")],
        list.map(messages.landing_features(), with: fn(feature) {
          html.article([attribute.class("feature-card")], [
            html.h3([attribute.class("space-title")], [html.text(feature.0)]),
            html.p([attribute.class("page-body compact")], [
              html.text(feature.1),
            ]),
          ])
        }),
      ),
    ]),
    html.section([attribute.class("landing-preview-grid")], [
      html.div(
        [attribute.class("feed-grid preview-only")],
        list.map(demo_cards, with: fn(card) { marketing_card(card) }),
      ),
    ]),
  ])
}

fn auth_view(
  copy: messages.Messages,
  model: Model,
  is_signup: Bool,
) -> Element(Msg) {
  let section = case is_signup {
    True -> messages.section(Signup)
    False -> messages.section(Login)
  }
  let primary_action = case is_signup {
    True -> SubmitSignup
    False -> SubmitLogin
  }
  let button_label = case is_signup {
    True -> copy.auth_signup_action
    False -> copy.auth_login_action
  }
  let switch_prompt = case is_signup {
    True -> copy.auth_switch_to_login
    False -> copy.auth_switch_to_signup
  }
  let switch_target = case is_signup {
    True -> Login
    False -> Signup
  }
  let switch_label = case is_signup {
    True -> copy.auth_login_action
    False -> copy.auth_signup_action
  }

  html.div([attribute.class("auth-shell")], [
    html.article([attribute.class("auth-card")], [
      html.p([attribute.class("eyebrow")], [html.text(section.label)]),
      html.h1([attribute.class("landing-title auth-title")], [
        html.text(section.title),
      ]),
      html.p([attribute.class("landing-body")], [html.text(section.body)]),
      auth_error(model.auth_error),
      html.label([attribute.class("search-wrap")], [
        html.span([attribute.class("search-label")], [
          html.text(copy.auth_email_label),
        ]),
        html.input([
          attribute.class("search-input"),
          attribute.type_("email"),
          attribute.value(model.auth_email),
          attribute.placeholder("you@example.com"),
          attribute.aria_label(copy.auth_email_label),
          event.on_input(AuthEmailChanged),
        ]),
      ]),
      html.label([attribute.class("search-wrap")], [
        html.span([attribute.class("search-label")], [
          html.text(copy.auth_password_label),
        ]),
        html.input([
          attribute.class("search-input"),
          attribute.type_("password"),
          attribute.value(model.auth_password),
          attribute.placeholder("At least 5 characters"),
          attribute.aria_label(copy.auth_password_label),
          event.on_input(AuthPasswordChanged),
        ]),
      ]),
      html.div([attribute.class("landing-actions auth-actions")], [
        html.button(
          [
            attribute.class("primary-action"),
            attribute.type_("button"),
            event.on_click(primary_action),
          ],
          [html.text(button_label)],
        ),
        html.button(
          [
            attribute.class("ghost-action"),
            attribute.type_("button"),
            event.on_click(Navigate(Landing)),
          ],
          [html.text(copy.auth_back_action)],
        ),
      ]),
      html.div([attribute.class("auth-footer")], [
        html.span([attribute.class("page-body compact")], [
          html.text(switch_prompt),
        ]),
        html.button(
          [
            attribute.class("text-action"),
            attribute.type_("button"),
            event.on_click(Navigate(switch_target)),
          ],
          [html.text(switch_label)],
        ),
      ]),
    ]),
  ])
}

fn sidebar(
  copy: messages.Messages,
  model: Model,
  cards: List(Card),
  links: List(Link),
) -> Element(Msg) {
  let focus_copy = case model.focus_tag {
    Some(tag) ->
      html.p([attribute.class("sidebar-note")], [html.text("#" <> tag)])
    None ->
      html.p([attribute.class("sidebar-note")], [
        html.text(copy.sidebar_default_note),
      ])
  }

  html.aside([attribute.class("sidebar")], [
    html.div([attribute.class("brand-block")], [
      html.button(
        [
          attribute.class("brand-mark"),
          attribute.type_("button"),
          event.on_click(Navigate(Home)),
        ],
        [html.text(copy.brand_mark)],
      ),
      html.div([attribute.class("brand-copy")], [
        html.p([attribute.class("eyebrow")], [html.text(copy.brand_name)]),
        html.h1([attribute.class("sidebar-title")], [
          html.text(copy.brand_tagline),
        ]),
        html.p([attribute.class("sidebar-body")], [html.text(copy.sidebar_body)]),
      ]),
    ]),
    html.nav(
      [attribute.class("primary-nav"), attribute.aria_label(copy.nav_aria)],
      [
        nav_button(copy.nav_home, Home, model.screen),
        nav_button(copy.nav_archive, Archive, model.screen),
        nav_button(copy.nav_spaces, Spaces, model.screen),
        nav_button(copy.nav_graph, Graph, model.screen),
        nav_button(copy.nav_serendipity, Serendipity, model.screen),
        nav_button(copy.nav_review, Review, model.screen),
        nav_button(copy.nav_trash, Trash, model.screen),
        nav_button(copy.nav_settings, Settings, model.screen),
        nav_button(copy.nav_editor, Editor, model.screen),
        nav_button(copy.nav_storybook, Storybook, model.screen),
      ],
    ),
    html.div([attribute.class("sidebar-panel")], [
      html.p([attribute.class("eyebrow")], [html.text(copy.sidebar_focus_label)]),
      focus_copy,
      html.dl([attribute.class("sidebar-stats")], [
        ui.stat_row(copy.metric_cards_label, int.to_string(list.length(cards))),
        ui.stat_row(copy.metric_links_label, int.to_string(list.length(links))),
        ui.stat_row(
          copy.metric_spaces_label,
          int.to_string(list.length(model.spaces)),
        ),
      ]),
    ]),
    html.div([attribute.class("sidebar-panel compact")], [
      html.p([attribute.class("eyebrow")], [html.text(copy.account_label)]),
      html.p([attribute.class("sidebar-note")], [html.text(model.user_email)]),
      html.button(
        [
          attribute.class("ghost-action"),
          attribute.type_("button"),
          event.on_click(Logout),
        ],
        [html.text(copy.logout_action)],
      ),
    ]),
    html.div([attribute.class("sidebar-panel compact")], [
      html.p([attribute.class("eyebrow")], [
        html.text(copy.sidebar_promise_label),
      ]),
      html.p([attribute.class("sidebar-body")], [
        html.text(copy.sidebar_promise_body),
      ]),
    ]),
  ])
}

fn topbar(
  copy: messages.Messages,
  model: Model,
  cards: List(Card),
  links: List(Link),
) -> Element(Msg) {
  let section = section_for_screen(model)
  let active_focus = case model.focus_tag {
    Some(tag) ->
      html.button(
        [
          attribute.class("focus-chip active"),
          attribute.type_("button"),
          event.on_click(ClearFocus),
        ],
        [html.text("#" <> tag <> " " <> copy.clear_focus_label)],
      )
    None ->
      html.span([attribute.class("focus-chip passive")], [
        html.text(copy.no_focus_label),
      ])
  }

  html.header([attribute.class("topbar")], [
    html.div([attribute.class("section-copy")], [
      html.p([attribute.class("eyebrow")], [html.text(section.label)]),
      html.h2([attribute.class("page-title")], [html.text(section.title)]),
      html.p([attribute.class("page-body")], [html.text(section.body)]),
    ]),
    html.div([attribute.class("search-row")], [
      html.label([attribute.class("search-wrap")], [
        html.span([attribute.class("search-label")], [
          html.text(copy.search_label),
        ]),
        html.input([
          attribute.class("search-input"),
          attribute.type_("text"),
          attribute.placeholder(copy.search_placeholder),
          attribute.value(model.query),
          attribute.aria_label(copy.search_placeholder),
          event.on_input(SearchChanged),
        ]),
      ]),
      active_focus,
      html.div([attribute.class("mini-stat-grid")], [
        ui.mini_stat(copy.metric_cards_label, int.to_string(list.length(cards))),
        ui.mini_stat(copy.metric_links_label, int.to_string(list.length(links))),
      ]),
    ]),
  ])
}

fn metric_strip(
  copy: messages.Messages,
  cards: List(Card),
  links: List(Link),
  spaces: List(Space),
) -> Element(Msg) {
  html.section([attribute.class("metric-strip")], [
    ui.metric_card(
      copy.metric_cards_label,
      int.to_string(list.length(cards)),
      copy.metric_cards_body,
    ),
    ui.metric_card(
      copy.metric_links_label,
      int.to_string(list.length(links)),
      copy.metric_links_body,
    ),
    ui.metric_card(
      copy.metric_spaces_label,
      int.to_string(list.length(spaces)),
      copy.metric_spaces_body,
    ),
  ])
}

fn page_view(
  copy: messages.Messages,
  model: Model,
  visible: List(Card),
  workspace_cards: List(Card),
  featured: Card,
) -> Element(Msg) {
  case model.screen {
    Home -> feed_view(copy, model, visible)
    Archive -> feed_view(copy, model, visible)
    Spaces -> spaces_view(copy, model.spaces, workspace_cards)
    SpaceDetail(id) -> space_detail_view(copy, model, id)
    Graph -> graph_view(copy, model, workspace_cards)
    Serendipity -> serendipity_view(copy, featured)
    Review -> review_view(copy, model)
    Settings -> settings_view(copy, model)
    Trash -> feed_view(copy, model, visible)
    Editor -> editor_view(copy, model)
    Storybook -> storybook_view(copy, model)
    _ -> not_found_view(messages.section(NotFound))
  }
}

fn feed_view(
  copy: messages.Messages,
  model: Model,
  cards: List(Card),
) -> Element(Msg) {
  case cards {
    [] ->
      html.section([attribute.class("empty-state")], [
        html.p([attribute.class("eyebrow")], [
          html.text(copy.empty_feed_eyebrow),
        ]),
        html.h3([attribute.class("empty-title")], [
          html.text(copy.empty_feed_title),
        ]),
        html.p([attribute.class("page-body")], [html.text(copy.empty_feed_body)]),
      ])
    _ ->
      html.section(
        [attribute.class("feed-grid")],
        list.map(cards, with: fn(card) { card_tile(copy, card, model) }),
      )
  }
}

fn spaces_view(
  copy: messages.Messages,
  spaces: List(Space),
  cards: List(Card),
) -> Element(Msg) {
  html.section(
    [attribute.class("space-grid")],
    list.map(spaces, with: fn(space) {
      let total = search.count_cards_for_tag(cards, space.focus_tag)

      html.article([attribute.class("space-card")], [
        html.p([attribute.class("eyebrow")], [html.text(space.query_label)]),
        html.h3([attribute.class("space-title")], [html.text(space.name)]),
        html.p([attribute.class("page-body compact")], [
          html.text(space.description),
        ]),
        html.div([attribute.class("space-meta")], [
          html.span([], [
            html.text(copy.space_focus_label <> " #" <> space.focus_tag),
          ]),
          html.span([], [
            html.text(int.to_string(total) <> " " <> copy.space_count_suffix),
          ]),
        ]),
        html.div([attribute.class("space-actions")], [
          html.button(
            [
              attribute.class("ghost-action"),
              attribute.type_("button"),
              event.on_click(OpenSpaceLibrary(space.focus_tag)),
            ],
            [html.text(copy.space_open_library)],
          ),
          html.button(
            [
              attribute.class("ghost-action"),
              attribute.type_("button"),
              event.on_click(OpenSpaceGraph(space.focus_tag)),
            ],
            [html.text(copy.space_open_graph)],
          ),
          html.button(
            [
              attribute.class("primary-action"),
              attribute.type_("button"),
              event.on_click(OpenSpaceDetail(space.id)),
            ],
            [html.text(copy.space_open_detail)],
          ),
        ]),
      ])
    }),
  )
}

fn space_detail_view(
  copy: messages.Messages,
  model: Model,
  id: String,
) -> Element(Msg) {
  case space_by_id(model.spaces, id) {
    Some(space) -> {
      let cards =
        search.visible_cards(
          search.workspace_cards_for_tag(model.cards, space.focus_tag),
          model.query,
          model.focus_tag,
        )

      html.section([attribute.class("space-detail-shell")], [
        html.article([attribute.class("setting-card wide")], [
          html.p([attribute.class("eyebrow")], [html.text(space.query_label)]),
          html.h3([attribute.class("page-title space-detail-title")], [
            html.text(space.name),
          ]),
          html.p([attribute.class("page-body")], [html.text(space.description)]),
          html.div([attribute.class("space-meta")], [
            html.span([], [
              html.text(copy.space_focus_label <> " #" <> space.focus_tag),
            ]),
            html.span([], [
              html.text(
                int.to_string(list.length(cards))
                <> " "
                <> copy.space_count_suffix,
              ),
            ]),
          ]),
          html.div([attribute.class("space-actions")], [
            html.button(
              [
                attribute.class("ghost-action"),
                attribute.type_("button"),
                event.on_click(OpenSpaceLibrary(space.focus_tag)),
              ],
              [html.text(copy.space_open_library)],
            ),
            html.button(
              [
                attribute.class("primary-action"),
                attribute.type_("button"),
                event.on_click(OpenSpaceGraph(space.focus_tag)),
              ],
              [html.text(copy.space_open_graph)],
            ),
          ]),
        ]),
        feed_view(copy, model, cards),
      ])
    }
    None -> not_found_view(messages.section(NotFound))
  }
}

fn graph_view(
  copy: messages.Messages,
  model: Model,
  cards: List(Card),
) -> Element(Msg) {
  let links =
    search.visible_links(
      model.links,
      cards,
      model.graph_min_weight,
      model.focus_tag,
    )
  let selected = selected_graph_card(model, cards)

  html.section([attribute.class("graph-layout")], [
    html.div(
      [
        attribute.class("graph-stage"),
        attribute.class(graph_renderer_class(model.graph_renderer)),
      ],
      [
        graph_svg(cards, links, model.focus_tag),
        html.div(
          [attribute.class("graph-overlay")],
          list.map(cards, with: fn(card) { graph_node(card, model) }),
        ),
      ],
    ),
    html.div([attribute.class("graph-panel")], [
      html.article([attribute.class("setting-card")], [
        html.p([attribute.class("eyebrow")], [
          html.text(copy.graph_renderer_label),
        ]),
        html.h3([attribute.class("space-title")], [
          html.text(copy.graph_renderer_title),
        ]),
        html.div([attribute.class("toggle-row")], [
          toggle_button(
            messages.graph_renderer_label(Constellation),
            model.graph_renderer == Constellation,
            GraphRendererChanged(Constellation),
          ),
          toggle_button(
            messages.graph_renderer_label(Outline),
            model.graph_renderer == Outline,
            GraphRendererChanged(Outline),
          ),
        ]),
        html.p([attribute.class("eyebrow")], [
          html.text(copy.graph_weight_label),
        ]),
        html.div([attribute.class("toggle-row")], [
          weight_button(model.graph_min_weight, 1),
          weight_button(model.graph_min_weight, 2),
          weight_button(model.graph_min_weight, 3),
        ]),
      ]),
      graph_detail_panel(copy, model, cards, links, selected),
      html.div([attribute.class("chip-row")], [
        html.button(
          [
            attribute.class(chip_class(model.focus_tag, None)),
            attribute.type_("button"),
            event.on_click(ClearFocus),
          ],
          [html.text(copy.graph_all_tags)],
        ),
        tag_chip("design", model.focus_tag),
        tag_chip("motion", model.focus_tag),
        tag_chip("research", model.focus_tag),
        tag_chip("systems", model.focus_tag),
        tag_chip("cinema", model.focus_tag),
      ]),
      html.div(
        [attribute.class("connection-list")],
        list.map(links, with: fn(link) {
          connection_row(copy, link, model.focus_tag)
        }),
      ),
    ]),
  ])
}

fn serendipity_view(copy: messages.Messages, card: Card) -> Element(Msg) {
  html.section([attribute.class("serendipity-shell")], [
    html.article(
      [
        attribute.class("serendipity-card"),
        attribute.style("--card-gradient", card.palette),
        attribute.style("--card-accent", card.accent),
      ],
      [
        html.div([attribute.class("card-preview hero")], [
          html.span([attribute.class("card-kind")], [
            html.text(data.card_type_label(card.card_type)),
          ]),
          html.h3([attribute.class("hero-title")], [html.text(card.title)]),
          html.p([attribute.class("hero-body")], [html.text(card.blurb)]),
        ]),
        html.div([attribute.class("hero-meta")], [
          html.span([], [html.text(card.source)]),
          html.span([], [html.text(search.tag_string(card.tags))]),
        ]),
        html.div([attribute.class("space-actions")], [
          html.button(
            [
              attribute.class("primary-action"),
              attribute.type_("button"),
              event.on_click(CycleSerendipity),
            ],
            [html.text(copy.serendipity_shuffle)],
          ),
          html.button(
            [
              attribute.class("ghost-action"),
              attribute.type_("button"),
              event.on_click(JumpToGraph(search.primary_tag(card))),
            ],
            [html.text(copy.serendipity_graph)],
          ),
        ]),
      ],
    ),
  ])
}

fn review_view(copy: messages.Messages, model: Model) -> Element(Msg) {
  case review_queue.current(model.review_items) {
    Some(item) -> {
      let card = unsafe_card(model.cards, item.card_id)

      html.section([attribute.class("review-shell")], [
        html.article([attribute.class("review-card")], [
          html.div([attribute.class("review-header")], [
            html.p([attribute.class("eyebrow")], [
              html.text(messages.review_kind_label(item.kind)),
            ]),
            html.p([attribute.class("review-confidence")], [
              html.text(
                copy.review_confidence_label
                <> " "
                <> int.to_string(item.confidence)
                <> "%",
              ),
            ]),
          ]),
          html.h3([attribute.class("space-title")], [html.text(card.title)]),
          html.p([attribute.class("page-body compact")], [
            html.text(item.critique),
          ]),
          html.div([attribute.class("review-grid")], [
            review_value("Current", item.current_value),
            html.label([attribute.class("review-value review-editor")], [
              html.p([attribute.class("eyebrow")], [
                html.text(copy.review_edit_label),
              ]),
              html.textarea(
                [
                  attribute.class("search-input review-input"),
                  attribute.value(item.proposed_value),
                  attribute.attribute("rows", "4"),
                  event.on_input(ReviewProposedChanged),
                ],
                item.proposed_value,
              ),
            ]),
          ]),
          html.div([attribute.class("space-actions")], [
            html.button(
              [
                attribute.class("ghost-action"),
                attribute.type_("button"),
                event.on_click(RewriteReviewWithAi),
              ],
              [html.text(copy.review_ai_action)],
            ),
            html.button(
              [
                attribute.class("primary-action"),
                attribute.type_("button"),
                event.on_click(ReviewApply),
              ],
              [html.text(copy.review_apply_action)],
            ),
            html.button(
              [
                attribute.class("ghost-action"),
                attribute.type_("button"),
                event.on_click(ReviewDismiss),
              ],
              [html.text(copy.review_dismiss_action)],
            ),
            html.button(
              [
                attribute.class("ghost-action"),
                attribute.type_("button"),
                event.on_click(ReviewReset),
              ],
              [html.text(copy.review_reset_action)],
            ),
          ]),
          ai_feedback(model),
        ]),
      ])
    }
    None ->
      html.section([attribute.class("empty-state")], [
        html.p([attribute.class("eyebrow")], [html.text("Review")]),
        html.h3([attribute.class("empty-title")], [
          html.text(copy.review_empty_title),
        ]),
        html.p([attribute.class("page-body")], [
          html.text(copy.review_empty_body),
        ]),
      ])
  }
}

fn settings_view(copy: messages.Messages, model: Model) -> Element(Msg) {
  let export_text =
    export.render(
      model.cards,
      model.spaces,
      model.review_items,
      model.export_format,
    )

  html.section([attribute.class("settings-grid")], [
    html.article([attribute.class("setting-card")], [
      html.p([attribute.class("eyebrow")], [html.text(copy.settings_ai_label)]),
      html.h3([attribute.class("space-title")], [
        html.text(copy.settings_ai_title),
      ]),
      html.div([attribute.class("setting-meta")], [
        ai_status_badge(copy, model.ai_status),
        html.button(
          [
            attribute.class("ghost-action"),
            attribute.type_("button"),
            event.on_click(ToggleAiEnabled),
          ],
          [html.text(ai_toggle_label(copy, model.ai_enabled))],
        ),
      ]),
      html.p([attribute.class("page-body compact")], [
        html.text(copy.settings_ai_body),
      ]),
      ai_feedback(model),
    ]),
    html.article([attribute.class("setting-card")], [
      html.p([attribute.class("eyebrow")], [html.text(copy.account_label)]),
      html.h3([attribute.class("space-title")], [html.text(model.user_email)]),
      html.button(
        [
          attribute.class("ghost-action"),
          attribute.type_("button"),
          event.on_click(Logout),
        ],
        [html.text(copy.logout_action)],
      ),
    ]),
    html.article([attribute.class("setting-card")], [
      html.p([attribute.class("eyebrow")], [
        html.text(copy.settings_theme_label),
      ]),
      html.h3([attribute.class("space-title")], [
        html.text(copy.settings_theme_title),
      ]),
      html.div([attribute.class("toggle-row")], [
        toggle_button("Default", model.theme == Default, ThemeChanged(Default)),
        toggle_button("BYOA", model.theme == Byoa, ThemeChanged(Byoa)),
        toggle_button("Brutalist", model.theme == Brutalist, ThemeChanged(Brutalist)),
        toggle_button("Neubrutalism", model.theme == Neubrutalism, ThemeChanged(Neubrutalism)),
        toggle_button("Muji", model.theme == Muji, ThemeChanged(Muji)),
        toggle_button("Glass", model.theme == Glassmorphism, ThemeChanged(Glassmorphism)),
        toggle_button("NASA", model.theme == Nasa, ThemeChanged(Nasa)),
        toggle_button("Nord", model.theme == Nord, ThemeChanged(Nord)),
        toggle_button("Terminal", model.theme == RetroTerminal, ThemeChanged(RetroTerminal)),
        toggle_button("Dark", model.theme == Dark, ThemeChanged(Dark)),
      ]),
    ]),
    html.article([attribute.class("setting-card")], [
      html.p([attribute.class("eyebrow")], [
        html.text("Skin"),
      ]),
      html.h3([attribute.class("space-title")], [
        html.text("Visual Treatment"),
      ]),
      html.div([attribute.class("toggle-row")], [
        toggle_button("Default", model.skin == SkinDefault, SkinChanged(SkinDefault)),
        toggle_button("shadcn", model.skin == Shadcn, SkinChanged(Shadcn)),
        toggle_button("Material", model.skin == Material, SkinChanged(Material)),
        toggle_button("Brutalist", model.skin == SkinBrutalist, SkinChanged(SkinBrutalist)),
        toggle_button("Glass", model.skin == Glassmorphic, SkinChanged(Glassmorphic)),
        toggle_button("Native", model.skin == Native, SkinChanged(Native)),
      ]),
    ]),
    html.article([attribute.class("setting-card")], [
      html.p([attribute.class("eyebrow")], [
        html.text("Typography"),
      ]),
      html.h3([attribute.class("space-title")], [
        html.text("Font Pairing"),
      ]),
      html.div([attribute.class("toggle-row")], [
        toggle_button("Editorial", model.typography == Editorial, TypographyChanged(Editorial)),
        toggle_button("Technical", model.typography == Technical, TypographyChanged(Technical)),
        toggle_button("Warm", model.typography == Warm, TypographyChanged(Warm)),
        toggle_button("Helvetica", model.typography == Helvetica, TypographyChanged(Helvetica)),
        toggle_button("Inter", model.typography == InterMono, TypographyChanged(InterMono)),
      ]),
    ]),
    html.article([attribute.class("setting-card")], [
      html.p([attribute.class("eyebrow")], [
        html.text(copy.settings_accent_label),
      ]),
      html.h3([attribute.class("space-title")], [
        html.text(copy.settings_accent_title),
      ]),
      html.div([attribute.class("swatch-row")], [
        accent_swatch(copy.accent_cobalt, Cobalt, model.accent),
        accent_swatch(copy.accent_orange, Ember, model.accent),
        accent_swatch(copy.accent_green, Moss, model.accent),
        accent_swatch(copy.accent_rose, Rose, model.accent),
      ]),
      html.p([attribute.class("page-body compact")], [
        html.text(copy.settings_accent_body),
      ]),
    ]),
    html.article([attribute.class("setting-card wide")], [
      html.p([attribute.class("eyebrow")], [
        html.text(copy.settings_principles_label),
      ]),
      html.h3([attribute.class("space-title")], [
        html.text(copy.settings_principles_title),
      ]),
      html.ul([attribute.class("principle-list")], [
        html.li([], [html.text(copy.settings_principle_one)]),
        html.li([], [html.text(copy.settings_principle_two)]),
        html.li([], [html.text(copy.settings_principle_three)]),
      ]),
    ]),
    html.article([attribute.class("setting-card wide")], [
      html.p([attribute.class("eyebrow")], [html.text(copy.export_label)]),
      html.h3([attribute.class("space-title")], [html.text(copy.export_title)]),
      html.p([attribute.class("page-body compact")], [
        html.text(copy.export_body),
      ]),
      html.div([attribute.class("toggle-row")], [
        toggle_button(
          messages.export_format_label(export.JsonExport),
          model.export_format == export.JsonExport,
          ExportFormatChanged(export.JsonExport),
        ),
        toggle_button(
          messages.export_format_label(export.MarkdownExport),
          model.export_format == export.MarkdownExport,
          ExportFormatChanged(export.MarkdownExport),
        ),
      ]),
      html.pre([attribute.class("export-preview")], [html.text(export_text)]),
    ]),
  ])
}

fn editor_view(copy: messages.Messages, model: Model) -> Element(Msg) {
  let preview_cards = list.take(search.browseable_cards(model.cards), 3)

  html.section([attribute.class("editor-grid")], [
    html.article([attribute.class("setting-card")], [
      html.p([attribute.class("eyebrow")], [
        html.text(copy.editor_density_label),
      ]),
      html.h3([attribute.class("space-title")], [
        html.text(copy.editor_density_title),
      ]),
      html.div([attribute.class("toggle-row")], [
        toggle_button(
          "Compact",
          model.density == Compact,
          DensityChanged(Compact),
        ),
        toggle_button("Cozy", model.density == Cozy, DensityChanged(Cozy)),
      ]),
    ]),
    html.article([attribute.class("setting-card wide")], [
      html.p([attribute.class("eyebrow")], [html.text(copy.capture_type_label)]),
      html.h3([attribute.class("space-title")], [
        html.text(copy.capture_save_action),
      ]),
      html.p([attribute.class("page-body compact")], [
        html.text(copy.capture_help_body),
      ]),
      html.div([attribute.class("space-actions")], [
        html.button(
          [
            attribute.class("ghost-action"),
            attribute.type_("button"),
            event.on_click(AnalyzeCaptureWithAi),
          ],
          [html.text(copy.editor_ai_action)],
        ),
        html.p([attribute.class("page-body compact inline-hint")], [
          html.text(copy.editor_ai_hint),
        ]),
      ]),
      capture_error(model.capture_error),
      ai_feedback(model),
      html.div([attribute.class("editor-form-grid")], [
        ui.form_field(
          copy.capture_title_label,
          model.capture_draft.title,
          CaptureTitleChanged,
        ),
        ui.form_field(
          copy.capture_source_label,
          model.capture_draft.source,
          CaptureSourceChanged,
        ),
        ui.text_area_field(
          copy.capture_blurb_label,
          model.capture_draft.blurb,
          CaptureBlurbChanged,
        ),
        ui.form_field(
          copy.capture_tags_label,
          model.capture_draft.tags,
          CaptureTagsChanged,
        ),
      ]),
      html.div([attribute.class("toggle-row")], [
        capture_type_button(model.capture_draft.card_type, Article),
        capture_type_button(model.capture_draft.card_type, Image),
        capture_type_button(model.capture_draft.card_type, Note),
        capture_type_button(model.capture_draft.card_type, Video),
        capture_type_button(model.capture_draft.card_type, Book),
        capture_type_button(model.capture_draft.card_type, Social),
        capture_type_button(model.capture_draft.card_type, Product),
      ]),
      html.button(
        [
          attribute.class("primary-action"),
          attribute.type_("button"),
          event.on_click(SaveCapture),
        ],
        [html.text(copy.capture_save_action)],
      ),
    ]),
    html.article([attribute.class("setting-card wide")], [
      html.p([attribute.class("eyebrow")], [
        html.text(copy.editor_preview_label),
      ]),
      html.h3([attribute.class("space-title")], [
        html.text(copy.editor_preview_body),
      ]),
      html.div(
        [attribute.class("feed-grid preview-only")],
        list.map(preview_cards, with: fn(card) { card_tile(copy, card, model) }),
      ),
    ]),
  ])
}

fn storybook_view(copy: messages.Messages, model: Model) -> Element(Msg) {
  let preview_cards =
    search.browseable_cards(model.cards)
    |> list.take(2)
    |> list.map(with: fn(card) { card_tile(copy, card, model) })

  storybook.view(
    copy,
    storybook.Controls(
      theme: model.theme,
      accent: model.accent,
      density: model.density,
      ai_enabled: model.ai_enabled,
      ai_status_label: ai_status_label(copy, model.ai_status),
      ai_status_class: ai_status_class(model.ai_status),
      title: model.capture_draft.title,
      source: model.capture_draft.source,
      blurb: model.capture_draft.blurb,
      tags: model.capture_draft.tags,
      preview_cards: preview_cards,
      on_theme: ThemeChanged,
      on_accent: AccentChanged,
      on_density: DensityChanged,
      on_toggle_ai: ToggleAiEnabled,
      on_title: CaptureTitleChanged,
      on_source: CaptureSourceChanged,
      on_blurb: CaptureBlurbChanged,
      on_tags: CaptureTagsChanged,
    ),
  )
}

fn not_found_view(section: messages.SectionCopy) -> Element(Msg) {
  html.section([attribute.class("empty-state guest-empty")], [
    html.p([attribute.class("eyebrow")], [html.text(section.label)]),
    html.h1([attribute.class("empty-title")], [html.text(section.title)]),
    html.p([attribute.class("page-body")], [html.text(section.body)]),
  ])
}

fn auth_error(error: Option(String)) -> Element(Msg) {
  case error {
    Some(message) ->
      html.p([attribute.class("auth-error")], [html.text(message)])
    None -> none()
  }
}

fn capture_error(error: Option(String)) -> Element(Msg) {
  case error {
    Some(message) ->
      html.p([attribute.class("auth-error")], [html.text(message)])
    None -> none()
  }
}

fn ai_feedback(model: Model) -> Element(Msg) {
  case model.ai_status {
    ai.AiError(message) ->
      html.p([attribute.class("auth-error")], [html.text(message)])
    _ ->
      case model.ai_note {
        Some(note) -> html.p([attribute.class("ai-note")], [html.text(note)])
        None -> none()
      }
  }
}

fn api_status_banner(model: Model) -> Element(Msg) {
  case model.api_loading, model.api_error {
    True, _ ->
      html.p([attribute.class("api-banner")], [
        html.text("Connecting to the Rails API for cards, spaces, links, and review items."),
      ])
    False, Some(message) ->
      html.p([attribute.class("auth-error api-banner")], [html.text(message)])
    False, None -> none()
  }
}

fn marketing_card(card: Card) -> Element(Msg) {
  html.article(
    [
      attribute.class("card-tile"),
      attribute.style("--card-gradient", card.palette),
      attribute.style("--card-accent", card.accent),
    ],
    [
      html.div([attribute.class("card-preview")], [
        html.span([attribute.class("card-kind")], [
          html.text(data.card_type_label(card.card_type)),
        ]),
        html.h3([attribute.class("card-title")], [html.text(card.title)]),
      ]),
      html.p([attribute.class("tag-line")], [
        html.text(search.tag_string(card.tags)),
      ]),
    ],
  )
}

fn card_tile(
  copy: messages.Messages,
  card: Card,
  model: Model,
) -> Element(Msg) {
  let is_focused = case model.focus_tag {
    Some(tag) -> search.card_has_tag(card, tag)
    None -> True
  }

  html.article(
    [
      attribute.class("card-tile"),
      attribute.class(class_when(is_focused, "is-focused", "is-muted")),
      attribute.style("--card-gradient", card.palette),
      attribute.style("--card-accent", card.accent),
    ],
    [
      html.div([attribute.class("card-preview")], [
        html.div([attribute.class("status-row")], [
          html.span([attribute.class("card-kind")], [
            html.text(data.card_type_label(card.card_type)),
          ]),
          html.span([attribute.class("status-pill")], [
            html.text(data.card_status_label(card.status)),
          ]),
        ]),
        html.h3([attribute.class("card-title")], [html.text(card.title)]),
      ]),
      html.div([attribute.class("card-copy")], [
        html.p([attribute.class("card-source")], [html.text(card.source)]),
        html.p([attribute.class("page-body compact")], [html.text(card.blurb)]),
        html.p([attribute.class("tag-line")], [
          html.text(search.tag_string(card.tags)),
        ]),
      ]),
      html.div([attribute.class("card-actions")], [
        html.button(
          [
            attribute.class("ghost-action"),
            attribute.type_("button"),
            event.on_click(JumpToGraph(search.primary_tag(card))),
          ],
          [html.text(copy.card_graph_action)],
        ),
        html.div(
          [attribute.class("card-action-stack")],
          list.map(
            cards.actions_for(model.screen, card.status),
            with: fn(action) { card_action_button(copy, card.id, action) },
          ),
        ),
      ]),
    ],
  )
}

fn graph_svg(
  cards: List(Card),
  links: List(Link),
  focus_tag: Option(String),
) -> Element(Msg) {
  svg.svg(
    [
      attribute.class("graph-svg"),
      attribute.attribute("viewBox", "0 0 100 100"),
      attribute.attribute("preserveAspectRatio", "none"),
      attribute.aria_hidden(True),
    ],
    list.map(links, with: fn(link) {
      let source = unsafe_card(cards, link.source_id)
      let target = unsafe_card(cards, link.target_id)
      let active = link_is_active(link, focus_tag)

      svg.line([
        attribute.attribute("x1", int.to_string(source.x)),
        attribute.attribute("y1", int.to_string(source.y)),
        attribute.attribute("x2", int.to_string(target.x)),
        attribute.attribute("y2", int.to_string(target.y)),
        attribute.attribute(
          "stroke",
          class_when(active, "var(--accent-strong)", "var(--line-muted)"),
        ),
        attribute.attribute(
          "stroke-width",
          class_when(active, int.to_string(link.weight), "0.6"),
        ),
        attribute.attribute("stroke-linecap", "round"),
      ])
    }),
  )
}

fn graph_node(card: Card, model: Model) -> Element(Msg) {
  let active = card_is_active(card, model.focus_tag)
  let selected = case model.selected_graph_card_id {
    Some(id) -> id == card.id
    None -> False
  }

  html.button(
    [
      attribute.class("graph-node"),
      attribute.class(class_when(active, "active", "muted")),
      attribute.class(class_when(selected, "selected", "")),
      attribute.type_("button"),
      attribute.style("left", int.to_string(card.x) <> "%"),
      attribute.style("top", int.to_string(card.y) <> "%"),
      attribute.style("--node-accent", card.accent),
      event.on_click(SelectGraphCard(card.id)),
      attribute.aria_label(card.title),
    ],
    [
      html.span([attribute.class("graph-node-title")], [html.text(card.title)]),
      html.span([attribute.class("graph-node-tag")], [
        html.text("#" <> search.primary_tag(card)),
      ]),
    ],
  )
}

fn graph_detail_panel(
  copy: messages.Messages,
  model: Model,
  cards: List(Card),
  links: List(Link),
  selected: Option(Card),
) -> Element(Msg) {
  case selected {
    Some(card) -> {
      let connections =
        search.graph_connections(cards, links, card.id, model.graph_min_weight)

      html.article([attribute.class("setting-card")], [
        html.p([attribute.class("eyebrow")], [
          html.text(copy.graph_detail_label),
        ]),
        html.h3([attribute.class("space-title")], [html.text(card.title)]),
        html.p([attribute.class("page-body compact")], [html.text(card.blurb)]),
        html.p([attribute.class("tag-line")], [
          html.text(search.tag_string(card.tags)),
        ]),
        html.div(
          [attribute.class("graph-detail-list")],
          list.map(connections, with: fn(connection) {
            graph_connection_detail(connection)
          }),
        ),
      ])
    }
    None ->
      html.article([attribute.class("setting-card")], [
        html.p([attribute.class("eyebrow")], [
          html.text(copy.graph_detail_label),
        ]),
        html.h3([attribute.class("space-title")], [
          html.text(copy.graph_detail_empty),
        ]),
        html.p([attribute.class("page-body compact")], [
          html.text(copy.graph_renderer_empty),
        ]),
      ])
  }
}

fn graph_connection_detail(connection: #(Link, Card)) -> Element(Msg) {
  let #(link, card) = connection

  html.div([attribute.class("connection-row active")], [
    html.span([attribute.class("eyebrow")], [
      html.text(
        "Weight " <> int.to_string(link.weight) <> " · #" <> link.shared_tag,
      ),
    ]),
    html.span([attribute.class("connection-title")], [html.text(card.title)]),
  ])
}

fn connection_row(
  copy: messages.Messages,
  link: Link,
  focus_tag: Option(String),
) -> Element(Msg) {
  let is_active = link_is_active(link, focus_tag)

  html.button(
    [
      attribute.class("connection-row"),
      attribute.class(class_when(is_active, "active", "muted")),
      attribute.type_("button"),
      event.on_click(FocusTag(link.shared_tag)),
    ],
    [
      html.span([attribute.class("eyebrow")], [
        html.text(
          copy.graph_shared_via
          <> " #"
          <> link.shared_tag
          <> " · "
          <> int.to_string(link.weight),
        ),
      ]),
      html.span([attribute.class("connection-title")], [html.text(link.label)]),
    ],
  )
}

fn review_value(label: String, value: String) -> Element(Msg) {
  html.div([attribute.class("review-value")], [
    html.p([attribute.class("eyebrow")], [html.text(label)]),
    html.p([attribute.class("page-body compact")], [html.text(value)]),
  ])
}

fn tag_chip(tag: String, focus_tag: Option(String)) -> Element(Msg) {
  html.button(
    [
      attribute.class(chip_class(focus_tag, Some(tag))),
      attribute.type_("button"),
      event.on_click(FocusTag(tag)),
    ],
    [html.text("#" <> tag)],
  )
}

fn chip_class(focus_tag: Option(String), current: Option(String)) -> String {
  case focus_tag, current {
    Some(active), Some(current_tag) if active == current_tag ->
      "focus-chip active"
    None, None -> "focus-chip active"
    _, _ -> "focus-chip"
  }
}

fn nav_button(label: String, target: Screen, current: Screen) -> Element(Msg) {
  html.button(
    [
      attribute.class(class_when(
        nav_matches(current, target),
        "nav-button active",
        "nav-button",
      )),
      attribute.type_("button"),
      attribute.aria_pressed(class_when(
        nav_matches(current, target),
        "true",
        "false",
      )),
      event.on_click(Navigate(target)),
    ],
    [html.text(label)],
  )
}

fn mobile_nav(copy: messages.Messages, screen: Screen) -> Element(Msg) {
  html.nav(
    [attribute.class("mobile-nav"), attribute.aria_label(copy.nav_aria)],
    [
      nav_button(copy.nav_home, Home, screen),
      nav_button(copy.nav_archive, Archive, screen),
      nav_button(copy.nav_graph, Graph, screen),
      nav_button(copy.nav_review, Review, screen),
      nav_button(copy.nav_storybook, Storybook, screen),
      nav_button(copy.nav_settings, Settings, screen),
    ],
  )
}

fn toggle_button(label: String, active: Bool, msg: Msg) -> Element(Msg) {
  ui.toggle_button(label, active, msg)
}

fn ai_status_badge(
  copy: messages.Messages,
  status: ai.AiStatus,
) -> Element(Msg) {
  ui.status_badge(ai_status_label(copy, status), ai_status_class(status))
}

fn ai_status_label(copy: messages.Messages, status: ai.AiStatus) -> String {
  case status {
    ai.AiDisabled -> copy.settings_ai_disabled
    ai.AiReady -> copy.settings_ai_ready
    ai.AiAnalyzing -> copy.settings_ai_busy
    ai.AiError(_) -> copy.settings_ai_error
  }
}

fn ai_status_class(status: ai.AiStatus) -> String {
  case status {
    ai.AiDisabled -> "is-disabled"
    ai.AiReady -> "is-ready"
    ai.AiAnalyzing -> "is-busy"
    ai.AiError(_) -> "is-error"
  }
}

fn ai_toggle_label(copy: messages.Messages, enabled: Bool) -> String {
  case enabled {
    True -> copy.settings_ai_disable
    False -> copy.settings_ai_enable
  }
}

fn weight_button(current: Int, weight: Int) -> Element(Msg) {
  toggle_button(
    int.to_string(weight),
    current == weight,
    GraphMinWeightChanged(weight),
  )
}

fn accent_swatch(
  label: String,
  accent: Accent,
  current: Accent,
) -> Element(Msg) {
  ui.swatch(label, accent, current, AccentChanged(accent))
}

fn card_action_button(
  copy: messages.Messages,
  id: String,
  action: CardAction,
) -> Element(Msg) {
  html.button(
    [
      attribute.class("ghost-action"),
      attribute.type_("button"),
      event.on_click(RunCardAction(id, action)),
    ],
    [html.text(card_action_label(copy, action))],
  )
}

fn card_action_label(copy: messages.Messages, action: CardAction) -> String {
  case action {
    ArchiveCard -> copy.card_archive_action
    RestoreCard -> copy.card_restore_action
    MoveToTrash -> copy.card_trash_action
    RecoverToLibrary -> copy.card_recover_library_action
    RecoverToArchive -> copy.card_recover_archive_action
  }
}

fn capture_type_button(current: CardType, next: CardType) -> Element(Msg) {
  toggle_button(
    data.card_type_label(next),
    current == next,
    CaptureTypeChanged(next),
  )
}

fn apply_requested_route(
  model: Model,
  requested_screen: Screen,
  redirect_to: Option(Screen),
) -> Model {
  case model.signed_in {
    True ->
      case requested_screen {
        Landing | Login | Signup ->
          Model(..model, screen: Home, pending_screen: None, auth_error: None)
        _ ->
          Model(
            ..model,
            screen: requested_screen,
            pending_screen: None,
            auth_error: None,
          )
      }
    False ->
      case requested_screen {
        Landing | Login | Signup | NotFound ->
          Model(
            ..model,
            screen: requested_screen,
            pending_screen: redirect_to,
            auth_error: None,
          )
        _ ->
          Model(
            ..model,
            screen: Login,
            pending_screen: Some(requested_screen),
            auth_error: None,
          )
      }
  }
}

fn navigate(model: Model, screen: Screen) -> Model {
  case is_public_screen(screen), model.signed_in {
    True, _ ->
      Model(..model, screen: screen, pending_screen: None, auth_error: None)
    False, True ->
      Model(..model, screen: screen, pending_screen: None, auth_error: None)
    False, False ->
      Model(
        ..model,
        screen: Login,
        pending_screen: Some(screen),
        auth_error: None,
      )
  }
}

fn complete_auth_success(model: Model, email: String) -> Model {
  let screen = case model.pending_screen {
    Some(target) -> target
    None -> Home
  }

  Model(
    ..model,
    screen: screen,
    pending_screen: None,
    signed_in: True,
    user_email: email,
    auth_error: None,
    auth_password: "",
  )
}

fn ai_effect(model: Model, msg: Msg) -> effect.Effect(Msg) {
  case msg {
    ToggleAiEnabled -> ai.persist_enabled(!model.ai_enabled)
    AnalyzeCaptureWithAi ->
      case model.ai_enabled {
        True ->
          ai.analyze_capture(
            model.capture_draft,
            CaptureAiFinished,
            CaptureAiFailed,
          )
        False -> effect.none()
      }
    RewriteReviewWithAi ->
      case model.ai_enabled, review_queue.current(model.review_items) {
        True, Some(item) ->
          ai.rewrite_review(
            unsafe_card(model.cards, item.card_id),
            item,
            ReviewAiFinished,
            ReviewAiFailed,
          )
        _, _ -> effect.none()
      }
    _ -> effect.none()
  }
}

fn api_effect(model: Model, msg: Msg) -> effect.Effect(Msg) {
  let copy = messages.english()

  case msg {
    SubmitLogin ->
      case
        auth.authenticate(
          model.auth_email,
          model.auth_password,
          copy.auth_error_blank,
          copy.auth_error_password,
        )
      {
        Ok(_) ->
          api.login(model.auth_email, model.auth_password, AuthSucceeded, AuthFailed)
        Error(_) -> effect.none()
      }
    SubmitSignup ->
      case
        auth.authenticate(
          model.auth_email,
          model.auth_password,
          copy.auth_error_blank,
          copy.auth_error_password,
        )
      {
        Ok(_) ->
          api.signup(
            model.auth_email,
            model.auth_password,
            AuthSucceeded,
            AuthFailed,
          )
        Error(_) -> effect.none()
      }
    SaveCapture ->
      case cards.prepare(model.cards, model.capture_draft) {
        Ok(card) ->
          api.create_card(
            card,
            fn() { CapturePersisted(card) },
            ApiMutationFailed,
          )
        Error(_) -> effect.none()
      }
    RunCardAction(id, action) ->
      case card_by_id(model.cards, id) {
        Some(card) ->
          api.update_card_status(
            card.id,
            status_for_action(action),
            fn() { CardActionPersisted(id, action) },
            ApiMutationFailed,
          )
        None -> effect.none()
      }
    ReviewApply ->
      case review_queue.current(model.review_items) {
        Some(item) ->
          api.apply_review(
            item,
            fn() { ReviewApplied(item.id) },
            ApiMutationFailed,
          )
        None -> effect.none()
      }
    ReviewDismiss ->
      case review_queue.current(model.review_items) {
        Some(item) ->
          api.dismiss_review(
            item.id,
            fn() { ReviewDismissed(item.id) },
            ApiMutationFailed,
          )
        None -> effect.none()
      }
    CapturePersisted(_)
    | CardActionPersisted(_, _)
    | ReviewApplied(_)
    | ReviewDismissed(_) -> api.load_boot(ApiBootLoaded, ApiBootFailed)
    _ -> effect.none()
  }
}

fn section_for_screen(model: Model) -> messages.SectionCopy {
  case model.screen {
    SpaceDetail(id) ->
      case space_by_id(model.spaces, id) {
        Some(space) ->
          messages.SectionCopy(
            label: "Collection",
            title: space.name,
            body: space.description,
          )
        None -> messages.section(NotFound)
      }
    _ -> messages.section(model.screen)
  }
}

fn cards_for_screen(model: Model, screen: Screen) -> List(Card) {
  case screen {
    Home -> search.status_cards(model.cards, Active)
    Archive -> search.status_cards(model.cards, Archived)
    Trash -> search.status_cards(model.cards, Trashed)
    Storybook -> search.browseable_cards(model.cards)
    SpaceDetail(id) ->
      case space_by_id(model.spaces, id) {
        Some(space) ->
          search.workspace_cards_for_tag(model.cards, space.focus_tag)
        None -> []
      }
    _ -> search.browseable_cards(model.cards)
  }
}

fn selected_graph_card(model: Model, cards: List(Card)) -> Option(Card) {
  case model.selected_graph_card_id {
    Some(id) -> card_by_id(cards, id)
    None -> None
  }
}

fn card_is_active(card: Card, focus_tag: Option(String)) -> Bool {
  case focus_tag {
    Some(tag) -> search.card_has_tag(card, tag)
    None -> True
  }
}

fn link_is_active(link: Link, focus_tag: Option(String)) -> Bool {
  case focus_tag {
    Some(tag) -> link.shared_tag == tag
    None -> True
  }
}

fn card_by_id(cards: List(Card), id: String) -> Option(Card) {
  case list.filter(cards, keeping: fn(card) { card.id == id }) |> list.first {
    Ok(card) -> Some(card)
    Error(_) -> None
  }
}

fn unsafe_card(cards: List(Card), id: String) -> Card {
  case card_by_id(cards, id) {
    Some(card) -> card
    None -> data.fallback_card()
  }
}

fn space_by_id(spaces: List(Space), id: String) -> Option(Space) {
  case
    list.filter(spaces, keeping: fn(space) { space.id == id }) |> list.first
  {
    Ok(space) -> Some(space)
    Error(_) -> None
  }
}

fn serendipity_card(cards: List(Card), index: Int) -> Card {
  let candidates = search.browseable_cards(cards)

  case list.drop(from: candidates, up_to: index) |> list.first {
    Ok(card) -> card
    Error(_) -> data.fallback_card()
  }
}

fn ai_status_for_enabled(enabled: Bool) -> ai.AiStatus {
  case enabled {
    True -> ai.AiReady
    False -> ai.AiDisabled
  }
}

fn string_is_blank(value: String) -> Bool {
  string.trim(value) == ""
}

fn status_for_action(action: CardAction) -> CardStatus {
  case action {
    ArchiveCard -> Archived
    RestoreCard | RecoverToLibrary -> Active
    MoveToTrash -> Trashed
    RecoverToArchive -> Archived
  }
}

pub fn next_serendipity_index(current: Int, total: Int) -> Int {
  case total < 1 {
    True -> 0
    False -> {
      let assert Ok(next) = int.modulo(current + 1, by: total)
      next
    }
  }
}

fn is_public_screen(screen: Screen) -> Bool {
  case screen {
    Landing | Login | Signup | NotFound -> True
    _ -> False
  }
}

fn nav_matches(current: Screen, target: Screen) -> Bool {
  case current, target {
    SpaceDetail(_), Spaces -> True
    _, _ -> current == target
  }
}

pub fn theme_name(theme: Theme) -> String {
  case theme {
    Default -> "default"
    Byoa -> "byoa"
    Brutalist -> "brutalist"
    Neubrutalism -> "neubrutalism"
    Muji -> "muji"
    Glassmorphism -> "glassmorphism"
    Nasa -> "nasa"
    Nord -> "nord"
    RetroTerminal -> "retro-terminal"
    Dark -> "dark"
  }
}

pub fn skin_name(skin: Skin) -> String {
  case skin {
    SkinDefault -> "default"
    Shadcn -> "shadcn"
    Material -> "material"
    SkinBrutalist -> "brutalist"
    Glassmorphic -> "glassmorphic"
    Native -> "native"
  }
}

pub fn typography_name(typo: Typography) -> String {
  case typo {
    Editorial -> "editorial"
    Technical -> "technical"
    Warm -> "warm"
    Helvetica -> "helvetica"
    InterMono -> "inter"
  }
}

fn accent_name(accent: Accent) -> String {
  case accent {
    Cobalt -> "cobalt"
    Ember -> "ember"
    Moss -> "moss"
    Rose -> "rose"
  }
}

fn density_name(density: Density) -> String {
  case density {
    Compact -> "compact"
    Cozy -> "cozy"
  }
}

fn graph_renderer_class(renderer: GraphRenderer) -> String {
  case renderer {
    Constellation -> "renderer-constellation"
    Outline -> "renderer-outline"
  }
}

fn class_when(
  condition: Bool,
  when_true: String,
  when_false: String,
) -> String {
  case condition {
    True -> when_true
    False -> when_false
  }
}

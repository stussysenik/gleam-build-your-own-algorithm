import byoa/export.{type ExportFormat, JsonExport, MarkdownExport}
import byoa/types.{
  type GraphRenderer, type ReviewKind, type Screen, Archive, Constellation,
  Description, Editor, Graph, Home, Landing, Login, NotFound, Outline, Review,
  Serendipity, Settings, Signup, SpaceDetail, Spaces, Storybook, Tags, Title,
  Trash,
}

pub type Messages {
  Messages(
    brand_mark: String,
    brand_name: String,
    brand_tagline: String,
    sidebar_body: String,
    sidebar_default_note: String,
    sidebar_focus_label: String,
    sidebar_promise_label: String,
    sidebar_promise_body: String,
    nav_aria: String,
    nav_home: String,
    nav_archive: String,
    nav_spaces: String,
    nav_graph: String,
    nav_serendipity: String,
    nav_review: String,
    nav_trash: String,
    nav_settings: String,
    nav_editor: String,
    nav_storybook: String,
    search_label: String,
    search_placeholder: String,
    no_focus_label: String,
    clear_focus_label: String,
    metric_cards_label: String,
    metric_cards_body: String,
    metric_links_label: String,
    metric_links_body: String,
    metric_spaces_label: String,
    metric_spaces_body: String,
    empty_feed_eyebrow: String,
    empty_feed_title: String,
    empty_feed_body: String,
    space_focus_label: String,
    space_count_suffix: String,
    space_open_library: String,
    space_open_graph: String,
    space_open_detail: String,
    graph_all_tags: String,
    graph_shared_via: String,
    serendipity_shuffle: String,
    serendipity_graph: String,
    settings_theme_label: String,
    settings_theme_title: String,
    settings_accent_label: String,
    settings_accent_title: String,
    settings_accent_body: String,
    settings_principles_label: String,
    settings_principles_title: String,
    settings_principle_one: String,
    settings_principle_two: String,
    settings_principle_three: String,
    settings_ai_label: String,
    settings_ai_title: String,
    settings_ai_body: String,
    settings_ai_enable: String,
    settings_ai_disable: String,
    settings_ai_disabled: String,
    settings_ai_ready: String,
    settings_ai_busy: String,
    settings_ai_error: String,
    theme_light: String,
    theme_dark: String,
    accent_cobalt: String,
    accent_orange: String,
    accent_green: String,
    accent_rose: String,
    card_graph_action: String,
    card_archive_action: String,
    card_restore_action: String,
    card_trash_action: String,
    card_recover_library_action: String,
    card_recover_archive_action: String,
    landing_primary_action: String,
    landing_secondary_action: String,
    auth_email_label: String,
    auth_password_label: String,
    auth_login_action: String,
    auth_signup_action: String,
    auth_switch_to_login: String,
    auth_switch_to_signup: String,
    auth_back_action: String,
    auth_error_blank: String,
    auth_error_password: String,
    demo_note: String,
    account_label: String,
    logout_action: String,
    review_apply_action: String,
    review_dismiss_action: String,
    review_empty_title: String,
    review_empty_body: String,
    review_confidence_label: String,
    review_ai_action: String,
    editor_density_label: String,
    editor_density_title: String,
    editor_preview_label: String,
    editor_preview_body: String,
    editor_ai_action: String,
    editor_ai_hint: String,
    ai_disabled_notice: String,
    ai_note_label: String,
    graph_renderer_label: String,
    graph_renderer_title: String,
    graph_renderer_empty: String,
    graph_weight_label: String,
    graph_weight_title: String,
    graph_detail_label: String,
    graph_detail_empty: String,
    review_edit_label: String,
    review_reset_action: String,
    capture_title_label: String,
    capture_source_label: String,
    capture_blurb_label: String,
    capture_tags_label: String,
    capture_type_label: String,
    capture_save_action: String,
    capture_help_body: String,
    capture_error_blank: String,
    export_label: String,
    export_title: String,
    export_body: String,
  )
}

pub type SectionCopy {
  SectionCopy(label: String, title: String, body: String)
}

pub fn english() -> Messages {
  Messages(
    brand_mark: "BYOA",
    brand_name: "Build Your Own Algorithm",
    brand_tagline: "A crystalline visual archive for ideas that need to connect later.",
    sidebar_body: "A typed Gleam/Lustre frontend over a small Rails API so the archive stays teachable while the data stops being pretend.",
    sidebar_default_note: "No graph tag pinned.",
    sidebar_focus_label: "Focus",
    sidebar_promise_label: "Operating rule",
    sidebar_promise_body: "Asset-first, mobile-aware, and quiet enough that the content remains the object.",
    nav_aria: "Primary sections",
    nav_home: "Library",
    nav_archive: "Archive",
    nav_spaces: "Spaces",
    nav_graph: "Graph",
    nav_serendipity: "Shuffle",
    nav_review: "Review",
    nav_trash: "Trash",
    nav_settings: "Settings",
    nav_editor: "Editor",
    nav_storybook: "Storybook",
    search_label: "Search",
    search_placeholder: "Search title, source, or tag",
    no_focus_label: "All tags",
    clear_focus_label: "clear",
    metric_cards_label: "Cards",
    metric_cards_body: "Saved fragments visible inside the active lens.",
    metric_links_label: "Links",
    metric_links_body: "Shared-tag relationships carried into the graph stage.",
    metric_spaces_label: "Spaces",
    metric_spaces_body: "Reusable curation presets for narrowing the archive.",
    empty_feed_eyebrow: "No hits",
    empty_feed_title: "The current lens is too tight.",
    empty_feed_body: "Widen the search or clear the focused tag to bring the archive back into view.",
    space_focus_label: "Focus",
    space_count_suffix: "cards",
    space_open_library: "Open in library",
    space_open_graph: "Open in graph",
    space_open_detail: "Open space",
    graph_all_tags: "All tags",
    graph_shared_via: "Shared via",
    serendipity_shuffle: "Shuffle again",
    serendipity_graph: "Open in graph",
    settings_theme_label: "Appearance",
    settings_theme_title: "Theme",
    settings_accent_label: "Signal color",
    settings_accent_title: "Accent",
    settings_accent_body: "These accent presets drive borders, chips, and graph emphasis through CSS variables.",
    settings_principles_label: "Port stance",
    settings_principles_title: "What this rewrite keeps",
    settings_principle_one: "Typed local state rather than implicit UI mutation.",
    settings_principle_two: "A dark graph stage even when the rest of the shell stays light.",
    settings_principle_three: "Tag-led navigation, so connections explain themselves before anything looks fancy.",
    settings_ai_label: "Local AI",
    settings_ai_title: "Metadata assistant",
    settings_ai_body: "Still runs inside this browser on purpose. The archive is Rails-backed now, but metadata suggestions remain a local seam until server-side AI exists.",
    settings_ai_enable: "Enable",
    settings_ai_disable: "Disable",
    settings_ai_disabled: "Disabled",
    settings_ai_ready: "Ready",
    settings_ai_busy: "Thinking",
    settings_ai_error: "Error",
    theme_light: "Light",
    theme_dark: "Dark",
    accent_cobalt: "Cobalt",
    accent_orange: "Ember",
    accent_green: "Moss",
    accent_rose: "Rose",
    card_graph_action: "Peek in graph",
    card_archive_action: "Archive",
    card_restore_action: "Restore",
    card_trash_action: "Move to trash",
    card_recover_library_action: "Recover to library",
    card_recover_archive_action: "Recover to archive",
    landing_primary_action: "Create account",
    landing_secondary_action: "Sign in",
    auth_email_label: "Email",
    auth_password_label: "Password",
    auth_login_action: "Sign in",
    auth_signup_action: "Create account",
    auth_switch_to_login: "Already have an account?",
    auth_switch_to_signup: "Need an account?",
    auth_back_action: "Back to landing",
    auth_error_blank: "Email and password are required.",
    auth_error_password: "Use at least five characters.",
    demo_note: "Run bun run dev:full for the full Rails-backed archive. The landing preview can still render from the seeded frontend snapshot while the API is booting.",
    account_label: "Account",
    logout_action: "Sign out",
    review_apply_action: "Apply suggestion",
    review_dismiss_action: "Dismiss",
    review_empty_title: "The review queue is clear.",
    review_empty_body: "All proposed title, description, and tag changes have been resolved in the current archive snapshot.",
    review_confidence_label: "Confidence",
    review_ai_action: "Rewrite with AI",
    editor_density_label: "Density",
    editor_density_title: "Card rhythm",
    editor_preview_label: "Preview",
    editor_preview_body: "Use the editor to study how density and color choices affect the archive before they become defaults.",
    editor_ai_action: "Analyze draft",
    editor_ai_hint: "Use local AI to fill missing title, tags, and type from the current source and note.",
    ai_disabled_notice: "Enable local AI in settings before requesting draft or review suggestions.",
    ai_note_label: "Assistant note",
    graph_renderer_label: "Renderer",
    graph_renderer_title: "Stage controls",
    graph_renderer_empty: "Select a node to inspect its neighbors and keep the tag explanation in view.",
    graph_weight_label: "Signal floor",
    graph_weight_title: "Minimum shared strength",
    graph_detail_label: "Selected card",
    graph_detail_empty: "No card selected.",
    review_edit_label: "Editable proposal",
    review_reset_action: "Use current value",
    capture_title_label: "Title",
    capture_source_label: "Source",
    capture_blurb_label: "Description",
    capture_tags_label: "Tags",
    capture_type_label: "Type",
    capture_save_action: "Save to library",
    capture_help_body: "Capture stays reducer-driven in Gleam, but the saved card now writes through the Rails API instead of a local repository.",
    capture_error_blank: "Every capture needs a title, source, note, and at least one tag.",
    export_label: "Export",
    export_title: "Portable snapshot",
    export_body: "Export preview is rendered from the current Rails-backed archive snapshot so the frontend stays inspectable while the backend owns persistence.",
  )
}

pub fn section(screen: Screen) -> SectionCopy {
  case screen {
    Landing ->
      SectionCopy(
        label: "Visual knowledge",
        title: "Build Your Own Algorithm",
        body: "A private, visual research archive where tags become edges and rediscovery feels native instead of algorithmic.",
      )
    Login ->
      SectionCopy(
        label: "Authentication",
        title: "Welcome back",
        body: "Sign in against the Rails API to open the full archive shell with persisted cards, spaces, links, and review state.",
      )
    Signup ->
      SectionCopy(
        label: "Authentication",
        title: "Start your archive",
        body: "Create a lightweight Rails-backed account for the seeded BYOA archive and continue into the same typed Lustre shell.",
      )
    Home ->
      SectionCopy(
        label: "Surface",
        title: "Library",
        body: "Dense cards with visual weight first, metadata second, and tag-led jumps into the graph.",
      )
    Archive ->
      SectionCopy(
        label: "Recovery",
        title: "Archive",
        body: "Saved work that left the main feed without leaving the system. Nothing important disappears too early.",
      )
    Spaces ->
      SectionCopy(
        label: "Collections",
        title: "Spaces",
        body: "Smart collections that compress the archive into reusable lenses instead of folders.",
      )
    SpaceDetail(_) ->
      SectionCopy(
        label: "Collection",
        title: "Space",
        body: "A focused slice of the archive built from a shared tag and enough surrounding context to be reusable.",
      )
    Graph ->
      SectionCopy(
        label: "Connections",
        title: "Knowledge graph",
        body: "A dark canvas that keeps the graph as the signature surface while the app chrome stays restrained.",
      )
    Serendipity ->
      SectionCopy(
        label: "Rediscovery",
        title: "Serendipity",
        body: "A deterministic shuffle through saved work, tuned to feel like rediscovery rather than roulette.",
      )
    Review ->
      SectionCopy(
        label: "Editorial loop",
        title: "Review queue",
        body: "Human-in-the-loop corrections for titles, descriptions, and tags before they harden into archive metadata.",
      )
    Settings ->
      SectionCopy(
        label: "System",
        title: "Settings",
        body: "Theme and accent controls for the Gleam rewrite, with archive data now hydrated from the Rails API.",
      )
    Trash ->
      SectionCopy(
        label: "Recovery",
        title: "Trash",
        body: "Mistakes remain recoverable. Deletion is a visible state, not a hidden cliff edge.",
      )
    Editor ->
      SectionCopy(
        label: "Craft",
        title: "Theme editor",
        body: "A small teaching surface for inspecting the visual system inside the same typed state model as the rest of the app.",
      )
    Storybook ->
      SectionCopy(
        label: "System",
        title: "Design storybook",
        body: "A live token and component lab wired to the same immutable state model as the production surfaces.",
      )
    NotFound ->
      SectionCopy(
        label: "Routing",
        title: "Surface missing",
        body: "The requested route does not exist in this BYOA slice.",
      )
  }
}

pub fn landing_features() -> List(#(String, String)) {
  [
    #(
      "Save anything",
      "Links, notes, images, and objects stay visual instead of collapsing into raw URLs.",
    ),
    #(
      "See the graph",
      "Shared tags become explicit edges so the archive can explain its own shape.",
    ),
    #(
      "Recover mistakes",
      "Archive and trash are first-class surfaces, not irreversible hidden actions.",
    ),
  ]
}

pub fn review_kind_label(kind: ReviewKind) -> String {
  case kind {
    Title -> "Title rewrite"
    Description -> "Description rewrite"
    Tags -> "Tag normalization"
  }
}

pub fn graph_renderer_label(renderer: GraphRenderer) -> String {
  case renderer {
    Constellation -> "Constellation"
    Outline -> "Outline"
  }
}

pub fn export_format_label(format: ExportFormat) -> String {
  case format {
    JsonExport -> "JSON"
    MarkdownExport -> "Markdown"
  }
}

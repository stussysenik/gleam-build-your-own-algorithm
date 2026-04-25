import * as $export from "../byoa/export.mjs";
import { JsonExport, MarkdownExport } from "../byoa/export.mjs";
import * as $types from "../byoa/types.mjs";
import {
  Archive,
  Constellation,
  Description,
  Editor,
  Graph,
  Home,
  Landing,
  Login,
  NotFound,
  Outline,
  Review,
  Serendipity,
  Settings,
  Signup,
  SpaceDetail,
  Spaces,
  Storybook,
  Tags,
  Title,
  Trash,
} from "../byoa/types.mjs";
import { toList, CustomType as $CustomType } from "../gleam.mjs";

export class Messages extends $CustomType {
  constructor(brand_mark, brand_name, brand_tagline, sidebar_body, sidebar_default_note, sidebar_focus_label, sidebar_promise_label, sidebar_promise_body, nav_aria, nav_home, nav_archive, nav_spaces, nav_graph, nav_serendipity, nav_review, nav_trash, nav_settings, nav_editor, nav_storybook, search_label, search_placeholder, no_focus_label, clear_focus_label, metric_cards_label, metric_cards_body, metric_links_label, metric_links_body, metric_spaces_label, metric_spaces_body, empty_feed_eyebrow, empty_feed_title, empty_feed_body, space_focus_label, space_count_suffix, space_open_library, space_open_graph, space_open_detail, graph_all_tags, graph_shared_via, serendipity_shuffle, serendipity_graph, settings_theme_label, settings_theme_title, settings_accent_label, settings_accent_title, settings_accent_body, settings_principles_label, settings_principles_title, settings_principle_one, settings_principle_two, settings_principle_three, settings_ai_label, settings_ai_title, settings_ai_body, settings_ai_enable, settings_ai_disable, settings_ai_disabled, settings_ai_ready, settings_ai_busy, settings_ai_error, theme_light, theme_dark, accent_cobalt, accent_orange, accent_green, accent_rose, card_graph_action, card_archive_action, card_restore_action, card_trash_action, card_recover_library_action, card_recover_archive_action, landing_primary_action, landing_secondary_action, auth_email_label, auth_password_label, auth_login_action, auth_signup_action, auth_switch_to_login, auth_switch_to_signup, auth_back_action, auth_error_blank, auth_error_password, demo_note, account_label, logout_action, review_apply_action, review_dismiss_action, review_empty_title, review_empty_body, review_confidence_label, review_ai_action, editor_density_label, editor_density_title, editor_preview_label, editor_preview_body, editor_ai_action, editor_ai_hint, ai_disabled_notice, ai_note_label, graph_renderer_label, graph_renderer_title, graph_renderer_empty, graph_weight_label, graph_weight_title, graph_detail_label, graph_detail_empty, review_edit_label, review_reset_action, capture_title_label, capture_source_label, capture_blurb_label, capture_tags_label, capture_type_label, capture_save_action, capture_help_body, capture_error_blank, export_label, export_title, export_body) {
    super();
    this.brand_mark = brand_mark;
    this.brand_name = brand_name;
    this.brand_tagline = brand_tagline;
    this.sidebar_body = sidebar_body;
    this.sidebar_default_note = sidebar_default_note;
    this.sidebar_focus_label = sidebar_focus_label;
    this.sidebar_promise_label = sidebar_promise_label;
    this.sidebar_promise_body = sidebar_promise_body;
    this.nav_aria = nav_aria;
    this.nav_home = nav_home;
    this.nav_archive = nav_archive;
    this.nav_spaces = nav_spaces;
    this.nav_graph = nav_graph;
    this.nav_serendipity = nav_serendipity;
    this.nav_review = nav_review;
    this.nav_trash = nav_trash;
    this.nav_settings = nav_settings;
    this.nav_editor = nav_editor;
    this.nav_storybook = nav_storybook;
    this.search_label = search_label;
    this.search_placeholder = search_placeholder;
    this.no_focus_label = no_focus_label;
    this.clear_focus_label = clear_focus_label;
    this.metric_cards_label = metric_cards_label;
    this.metric_cards_body = metric_cards_body;
    this.metric_links_label = metric_links_label;
    this.metric_links_body = metric_links_body;
    this.metric_spaces_label = metric_spaces_label;
    this.metric_spaces_body = metric_spaces_body;
    this.empty_feed_eyebrow = empty_feed_eyebrow;
    this.empty_feed_title = empty_feed_title;
    this.empty_feed_body = empty_feed_body;
    this.space_focus_label = space_focus_label;
    this.space_count_suffix = space_count_suffix;
    this.space_open_library = space_open_library;
    this.space_open_graph = space_open_graph;
    this.space_open_detail = space_open_detail;
    this.graph_all_tags = graph_all_tags;
    this.graph_shared_via = graph_shared_via;
    this.serendipity_shuffle = serendipity_shuffle;
    this.serendipity_graph = serendipity_graph;
    this.settings_theme_label = settings_theme_label;
    this.settings_theme_title = settings_theme_title;
    this.settings_accent_label = settings_accent_label;
    this.settings_accent_title = settings_accent_title;
    this.settings_accent_body = settings_accent_body;
    this.settings_principles_label = settings_principles_label;
    this.settings_principles_title = settings_principles_title;
    this.settings_principle_one = settings_principle_one;
    this.settings_principle_two = settings_principle_two;
    this.settings_principle_three = settings_principle_three;
    this.settings_ai_label = settings_ai_label;
    this.settings_ai_title = settings_ai_title;
    this.settings_ai_body = settings_ai_body;
    this.settings_ai_enable = settings_ai_enable;
    this.settings_ai_disable = settings_ai_disable;
    this.settings_ai_disabled = settings_ai_disabled;
    this.settings_ai_ready = settings_ai_ready;
    this.settings_ai_busy = settings_ai_busy;
    this.settings_ai_error = settings_ai_error;
    this.theme_light = theme_light;
    this.theme_dark = theme_dark;
    this.accent_cobalt = accent_cobalt;
    this.accent_orange = accent_orange;
    this.accent_green = accent_green;
    this.accent_rose = accent_rose;
    this.card_graph_action = card_graph_action;
    this.card_archive_action = card_archive_action;
    this.card_restore_action = card_restore_action;
    this.card_trash_action = card_trash_action;
    this.card_recover_library_action = card_recover_library_action;
    this.card_recover_archive_action = card_recover_archive_action;
    this.landing_primary_action = landing_primary_action;
    this.landing_secondary_action = landing_secondary_action;
    this.auth_email_label = auth_email_label;
    this.auth_password_label = auth_password_label;
    this.auth_login_action = auth_login_action;
    this.auth_signup_action = auth_signup_action;
    this.auth_switch_to_login = auth_switch_to_login;
    this.auth_switch_to_signup = auth_switch_to_signup;
    this.auth_back_action = auth_back_action;
    this.auth_error_blank = auth_error_blank;
    this.auth_error_password = auth_error_password;
    this.demo_note = demo_note;
    this.account_label = account_label;
    this.logout_action = logout_action;
    this.review_apply_action = review_apply_action;
    this.review_dismiss_action = review_dismiss_action;
    this.review_empty_title = review_empty_title;
    this.review_empty_body = review_empty_body;
    this.review_confidence_label = review_confidence_label;
    this.review_ai_action = review_ai_action;
    this.editor_density_label = editor_density_label;
    this.editor_density_title = editor_density_title;
    this.editor_preview_label = editor_preview_label;
    this.editor_preview_body = editor_preview_body;
    this.editor_ai_action = editor_ai_action;
    this.editor_ai_hint = editor_ai_hint;
    this.ai_disabled_notice = ai_disabled_notice;
    this.ai_note_label = ai_note_label;
    this.graph_renderer_label = graph_renderer_label;
    this.graph_renderer_title = graph_renderer_title;
    this.graph_renderer_empty = graph_renderer_empty;
    this.graph_weight_label = graph_weight_label;
    this.graph_weight_title = graph_weight_title;
    this.graph_detail_label = graph_detail_label;
    this.graph_detail_empty = graph_detail_empty;
    this.review_edit_label = review_edit_label;
    this.review_reset_action = review_reset_action;
    this.capture_title_label = capture_title_label;
    this.capture_source_label = capture_source_label;
    this.capture_blurb_label = capture_blurb_label;
    this.capture_tags_label = capture_tags_label;
    this.capture_type_label = capture_type_label;
    this.capture_save_action = capture_save_action;
    this.capture_help_body = capture_help_body;
    this.capture_error_blank = capture_error_blank;
    this.export_label = export_label;
    this.export_title = export_title;
    this.export_body = export_body;
  }
}
export const Messages$Messages = (brand_mark, brand_name, brand_tagline, sidebar_body, sidebar_default_note, sidebar_focus_label, sidebar_promise_label, sidebar_promise_body, nav_aria, nav_home, nav_archive, nav_spaces, nav_graph, nav_serendipity, nav_review, nav_trash, nav_settings, nav_editor, nav_storybook, search_label, search_placeholder, no_focus_label, clear_focus_label, metric_cards_label, metric_cards_body, metric_links_label, metric_links_body, metric_spaces_label, metric_spaces_body, empty_feed_eyebrow, empty_feed_title, empty_feed_body, space_focus_label, space_count_suffix, space_open_library, space_open_graph, space_open_detail, graph_all_tags, graph_shared_via, serendipity_shuffle, serendipity_graph, settings_theme_label, settings_theme_title, settings_accent_label, settings_accent_title, settings_accent_body, settings_principles_label, settings_principles_title, settings_principle_one, settings_principle_two, settings_principle_three, settings_ai_label, settings_ai_title, settings_ai_body, settings_ai_enable, settings_ai_disable, settings_ai_disabled, settings_ai_ready, settings_ai_busy, settings_ai_error, theme_light, theme_dark, accent_cobalt, accent_orange, accent_green, accent_rose, card_graph_action, card_archive_action, card_restore_action, card_trash_action, card_recover_library_action, card_recover_archive_action, landing_primary_action, landing_secondary_action, auth_email_label, auth_password_label, auth_login_action, auth_signup_action, auth_switch_to_login, auth_switch_to_signup, auth_back_action, auth_error_blank, auth_error_password, demo_note, account_label, logout_action, review_apply_action, review_dismiss_action, review_empty_title, review_empty_body, review_confidence_label, review_ai_action, editor_density_label, editor_density_title, editor_preview_label, editor_preview_body, editor_ai_action, editor_ai_hint, ai_disabled_notice, ai_note_label, graph_renderer_label, graph_renderer_title, graph_renderer_empty, graph_weight_label, graph_weight_title, graph_detail_label, graph_detail_empty, review_edit_label, review_reset_action, capture_title_label, capture_source_label, capture_blurb_label, capture_tags_label, capture_type_label, capture_save_action, capture_help_body, capture_error_blank, export_label, export_title, export_body) =>
  new Messages(brand_mark,
  brand_name,
  brand_tagline,
  sidebar_body,
  sidebar_default_note,
  sidebar_focus_label,
  sidebar_promise_label,
  sidebar_promise_body,
  nav_aria,
  nav_home,
  nav_archive,
  nav_spaces,
  nav_graph,
  nav_serendipity,
  nav_review,
  nav_trash,
  nav_settings,
  nav_editor,
  nav_storybook,
  search_label,
  search_placeholder,
  no_focus_label,
  clear_focus_label,
  metric_cards_label,
  metric_cards_body,
  metric_links_label,
  metric_links_body,
  metric_spaces_label,
  metric_spaces_body,
  empty_feed_eyebrow,
  empty_feed_title,
  empty_feed_body,
  space_focus_label,
  space_count_suffix,
  space_open_library,
  space_open_graph,
  space_open_detail,
  graph_all_tags,
  graph_shared_via,
  serendipity_shuffle,
  serendipity_graph,
  settings_theme_label,
  settings_theme_title,
  settings_accent_label,
  settings_accent_title,
  settings_accent_body,
  settings_principles_label,
  settings_principles_title,
  settings_principle_one,
  settings_principle_two,
  settings_principle_three,
  settings_ai_label,
  settings_ai_title,
  settings_ai_body,
  settings_ai_enable,
  settings_ai_disable,
  settings_ai_disabled,
  settings_ai_ready,
  settings_ai_busy,
  settings_ai_error,
  theme_light,
  theme_dark,
  accent_cobalt,
  accent_orange,
  accent_green,
  accent_rose,
  card_graph_action,
  card_archive_action,
  card_restore_action,
  card_trash_action,
  card_recover_library_action,
  card_recover_archive_action,
  landing_primary_action,
  landing_secondary_action,
  auth_email_label,
  auth_password_label,
  auth_login_action,
  auth_signup_action,
  auth_switch_to_login,
  auth_switch_to_signup,
  auth_back_action,
  auth_error_blank,
  auth_error_password,
  demo_note,
  account_label,
  logout_action,
  review_apply_action,
  review_dismiss_action,
  review_empty_title,
  review_empty_body,
  review_confidence_label,
  review_ai_action,
  editor_density_label,
  editor_density_title,
  editor_preview_label,
  editor_preview_body,
  editor_ai_action,
  editor_ai_hint,
  ai_disabled_notice,
  ai_note_label,
  graph_renderer_label,
  graph_renderer_title,
  graph_renderer_empty,
  graph_weight_label,
  graph_weight_title,
  graph_detail_label,
  graph_detail_empty,
  review_edit_label,
  review_reset_action,
  capture_title_label,
  capture_source_label,
  capture_blurb_label,
  capture_tags_label,
  capture_type_label,
  capture_save_action,
  capture_help_body,
  capture_error_blank,
  export_label,
  export_title,
  export_body);
export const Messages$isMessages = (value) => value instanceof Messages;
export const Messages$Messages$brand_mark = (value) => value.brand_mark;
export const Messages$Messages$0 = (value) => value.brand_mark;
export const Messages$Messages$brand_name = (value) => value.brand_name;
export const Messages$Messages$1 = (value) => value.brand_name;
export const Messages$Messages$brand_tagline = (value) => value.brand_tagline;
export const Messages$Messages$2 = (value) => value.brand_tagline;
export const Messages$Messages$sidebar_body = (value) => value.sidebar_body;
export const Messages$Messages$3 = (value) => value.sidebar_body;
export const Messages$Messages$sidebar_default_note = (value) =>
  value.sidebar_default_note;
export const Messages$Messages$4 = (value) => value.sidebar_default_note;
export const Messages$Messages$sidebar_focus_label = (value) =>
  value.sidebar_focus_label;
export const Messages$Messages$5 = (value) => value.sidebar_focus_label;
export const Messages$Messages$sidebar_promise_label = (value) =>
  value.sidebar_promise_label;
export const Messages$Messages$6 = (value) => value.sidebar_promise_label;
export const Messages$Messages$sidebar_promise_body = (value) =>
  value.sidebar_promise_body;
export const Messages$Messages$7 = (value) => value.sidebar_promise_body;
export const Messages$Messages$nav_aria = (value) => value.nav_aria;
export const Messages$Messages$8 = (value) => value.nav_aria;
export const Messages$Messages$nav_home = (value) => value.nav_home;
export const Messages$Messages$9 = (value) => value.nav_home;
export const Messages$Messages$nav_archive = (value) => value.nav_archive;
export const Messages$Messages$10 = (value) => value.nav_archive;
export const Messages$Messages$nav_spaces = (value) => value.nav_spaces;
export const Messages$Messages$11 = (value) => value.nav_spaces;
export const Messages$Messages$nav_graph = (value) => value.nav_graph;
export const Messages$Messages$12 = (value) => value.nav_graph;
export const Messages$Messages$nav_serendipity = (value) =>
  value.nav_serendipity;
export const Messages$Messages$13 = (value) => value.nav_serendipity;
export const Messages$Messages$nav_review = (value) => value.nav_review;
export const Messages$Messages$14 = (value) => value.nav_review;
export const Messages$Messages$nav_trash = (value) => value.nav_trash;
export const Messages$Messages$15 = (value) => value.nav_trash;
export const Messages$Messages$nav_settings = (value) => value.nav_settings;
export const Messages$Messages$16 = (value) => value.nav_settings;
export const Messages$Messages$nav_editor = (value) => value.nav_editor;
export const Messages$Messages$17 = (value) => value.nav_editor;
export const Messages$Messages$nav_storybook = (value) => value.nav_storybook;
export const Messages$Messages$18 = (value) => value.nav_storybook;
export const Messages$Messages$search_label = (value) => value.search_label;
export const Messages$Messages$19 = (value) => value.search_label;
export const Messages$Messages$search_placeholder = (value) =>
  value.search_placeholder;
export const Messages$Messages$20 = (value) => value.search_placeholder;
export const Messages$Messages$no_focus_label = (value) => value.no_focus_label;
export const Messages$Messages$21 = (value) => value.no_focus_label;
export const Messages$Messages$clear_focus_label = (value) =>
  value.clear_focus_label;
export const Messages$Messages$22 = (value) => value.clear_focus_label;
export const Messages$Messages$metric_cards_label = (value) =>
  value.metric_cards_label;
export const Messages$Messages$23 = (value) => value.metric_cards_label;
export const Messages$Messages$metric_cards_body = (value) =>
  value.metric_cards_body;
export const Messages$Messages$24 = (value) => value.metric_cards_body;
export const Messages$Messages$metric_links_label = (value) =>
  value.metric_links_label;
export const Messages$Messages$25 = (value) => value.metric_links_label;
export const Messages$Messages$metric_links_body = (value) =>
  value.metric_links_body;
export const Messages$Messages$26 = (value) => value.metric_links_body;
export const Messages$Messages$metric_spaces_label = (value) =>
  value.metric_spaces_label;
export const Messages$Messages$27 = (value) => value.metric_spaces_label;
export const Messages$Messages$metric_spaces_body = (value) =>
  value.metric_spaces_body;
export const Messages$Messages$28 = (value) => value.metric_spaces_body;
export const Messages$Messages$empty_feed_eyebrow = (value) =>
  value.empty_feed_eyebrow;
export const Messages$Messages$29 = (value) => value.empty_feed_eyebrow;
export const Messages$Messages$empty_feed_title = (value) =>
  value.empty_feed_title;
export const Messages$Messages$30 = (value) => value.empty_feed_title;
export const Messages$Messages$empty_feed_body = (value) =>
  value.empty_feed_body;
export const Messages$Messages$31 = (value) => value.empty_feed_body;
export const Messages$Messages$space_focus_label = (value) =>
  value.space_focus_label;
export const Messages$Messages$32 = (value) => value.space_focus_label;
export const Messages$Messages$space_count_suffix = (value) =>
  value.space_count_suffix;
export const Messages$Messages$33 = (value) => value.space_count_suffix;
export const Messages$Messages$space_open_library = (value) =>
  value.space_open_library;
export const Messages$Messages$34 = (value) => value.space_open_library;
export const Messages$Messages$space_open_graph = (value) =>
  value.space_open_graph;
export const Messages$Messages$35 = (value) => value.space_open_graph;
export const Messages$Messages$space_open_detail = (value) =>
  value.space_open_detail;
export const Messages$Messages$36 = (value) => value.space_open_detail;
export const Messages$Messages$graph_all_tags = (value) => value.graph_all_tags;
export const Messages$Messages$37 = (value) => value.graph_all_tags;
export const Messages$Messages$graph_shared_via = (value) =>
  value.graph_shared_via;
export const Messages$Messages$38 = (value) => value.graph_shared_via;
export const Messages$Messages$serendipity_shuffle = (value) =>
  value.serendipity_shuffle;
export const Messages$Messages$39 = (value) => value.serendipity_shuffle;
export const Messages$Messages$serendipity_graph = (value) =>
  value.serendipity_graph;
export const Messages$Messages$40 = (value) => value.serendipity_graph;
export const Messages$Messages$settings_theme_label = (value) =>
  value.settings_theme_label;
export const Messages$Messages$41 = (value) => value.settings_theme_label;
export const Messages$Messages$settings_theme_title = (value) =>
  value.settings_theme_title;
export const Messages$Messages$42 = (value) => value.settings_theme_title;
export const Messages$Messages$settings_accent_label = (value) =>
  value.settings_accent_label;
export const Messages$Messages$43 = (value) => value.settings_accent_label;
export const Messages$Messages$settings_accent_title = (value) =>
  value.settings_accent_title;
export const Messages$Messages$44 = (value) => value.settings_accent_title;
export const Messages$Messages$settings_accent_body = (value) =>
  value.settings_accent_body;
export const Messages$Messages$45 = (value) => value.settings_accent_body;
export const Messages$Messages$settings_principles_label = (value) =>
  value.settings_principles_label;
export const Messages$Messages$46 = (value) => value.settings_principles_label;
export const Messages$Messages$settings_principles_title = (value) =>
  value.settings_principles_title;
export const Messages$Messages$47 = (value) => value.settings_principles_title;
export const Messages$Messages$settings_principle_one = (value) =>
  value.settings_principle_one;
export const Messages$Messages$48 = (value) => value.settings_principle_one;
export const Messages$Messages$settings_principle_two = (value) =>
  value.settings_principle_two;
export const Messages$Messages$49 = (value) => value.settings_principle_two;
export const Messages$Messages$settings_principle_three = (value) =>
  value.settings_principle_three;
export const Messages$Messages$50 = (value) => value.settings_principle_three;
export const Messages$Messages$settings_ai_label = (value) =>
  value.settings_ai_label;
export const Messages$Messages$51 = (value) => value.settings_ai_label;
export const Messages$Messages$settings_ai_title = (value) =>
  value.settings_ai_title;
export const Messages$Messages$52 = (value) => value.settings_ai_title;
export const Messages$Messages$settings_ai_body = (value) =>
  value.settings_ai_body;
export const Messages$Messages$53 = (value) => value.settings_ai_body;
export const Messages$Messages$settings_ai_enable = (value) =>
  value.settings_ai_enable;
export const Messages$Messages$54 = (value) => value.settings_ai_enable;
export const Messages$Messages$settings_ai_disable = (value) =>
  value.settings_ai_disable;
export const Messages$Messages$55 = (value) => value.settings_ai_disable;
export const Messages$Messages$settings_ai_disabled = (value) =>
  value.settings_ai_disabled;
export const Messages$Messages$56 = (value) => value.settings_ai_disabled;
export const Messages$Messages$settings_ai_ready = (value) =>
  value.settings_ai_ready;
export const Messages$Messages$57 = (value) => value.settings_ai_ready;
export const Messages$Messages$settings_ai_busy = (value) =>
  value.settings_ai_busy;
export const Messages$Messages$58 = (value) => value.settings_ai_busy;
export const Messages$Messages$settings_ai_error = (value) =>
  value.settings_ai_error;
export const Messages$Messages$59 = (value) => value.settings_ai_error;
export const Messages$Messages$theme_light = (value) => value.theme_light;
export const Messages$Messages$60 = (value) => value.theme_light;
export const Messages$Messages$theme_dark = (value) => value.theme_dark;
export const Messages$Messages$61 = (value) => value.theme_dark;
export const Messages$Messages$accent_cobalt = (value) => value.accent_cobalt;
export const Messages$Messages$62 = (value) => value.accent_cobalt;
export const Messages$Messages$accent_orange = (value) => value.accent_orange;
export const Messages$Messages$63 = (value) => value.accent_orange;
export const Messages$Messages$accent_green = (value) => value.accent_green;
export const Messages$Messages$64 = (value) => value.accent_green;
export const Messages$Messages$accent_rose = (value) => value.accent_rose;
export const Messages$Messages$65 = (value) => value.accent_rose;
export const Messages$Messages$card_graph_action = (value) =>
  value.card_graph_action;
export const Messages$Messages$66 = (value) => value.card_graph_action;
export const Messages$Messages$card_archive_action = (value) =>
  value.card_archive_action;
export const Messages$Messages$67 = (value) => value.card_archive_action;
export const Messages$Messages$card_restore_action = (value) =>
  value.card_restore_action;
export const Messages$Messages$68 = (value) => value.card_restore_action;
export const Messages$Messages$card_trash_action = (value) =>
  value.card_trash_action;
export const Messages$Messages$69 = (value) => value.card_trash_action;
export const Messages$Messages$card_recover_library_action = (value) =>
  value.card_recover_library_action;
export const Messages$Messages$70 = (value) =>
  value.card_recover_library_action;
export const Messages$Messages$card_recover_archive_action = (value) =>
  value.card_recover_archive_action;
export const Messages$Messages$71 = (value) =>
  value.card_recover_archive_action;
export const Messages$Messages$landing_primary_action = (value) =>
  value.landing_primary_action;
export const Messages$Messages$72 = (value) => value.landing_primary_action;
export const Messages$Messages$landing_secondary_action = (value) =>
  value.landing_secondary_action;
export const Messages$Messages$73 = (value) => value.landing_secondary_action;
export const Messages$Messages$auth_email_label = (value) =>
  value.auth_email_label;
export const Messages$Messages$74 = (value) => value.auth_email_label;
export const Messages$Messages$auth_password_label = (value) =>
  value.auth_password_label;
export const Messages$Messages$75 = (value) => value.auth_password_label;
export const Messages$Messages$auth_login_action = (value) =>
  value.auth_login_action;
export const Messages$Messages$76 = (value) => value.auth_login_action;
export const Messages$Messages$auth_signup_action = (value) =>
  value.auth_signup_action;
export const Messages$Messages$77 = (value) => value.auth_signup_action;
export const Messages$Messages$auth_switch_to_login = (value) =>
  value.auth_switch_to_login;
export const Messages$Messages$78 = (value) => value.auth_switch_to_login;
export const Messages$Messages$auth_switch_to_signup = (value) =>
  value.auth_switch_to_signup;
export const Messages$Messages$79 = (value) => value.auth_switch_to_signup;
export const Messages$Messages$auth_back_action = (value) =>
  value.auth_back_action;
export const Messages$Messages$80 = (value) => value.auth_back_action;
export const Messages$Messages$auth_error_blank = (value) =>
  value.auth_error_blank;
export const Messages$Messages$81 = (value) => value.auth_error_blank;
export const Messages$Messages$auth_error_password = (value) =>
  value.auth_error_password;
export const Messages$Messages$82 = (value) => value.auth_error_password;
export const Messages$Messages$demo_note = (value) => value.demo_note;
export const Messages$Messages$83 = (value) => value.demo_note;
export const Messages$Messages$account_label = (value) => value.account_label;
export const Messages$Messages$84 = (value) => value.account_label;
export const Messages$Messages$logout_action = (value) => value.logout_action;
export const Messages$Messages$85 = (value) => value.logout_action;
export const Messages$Messages$review_apply_action = (value) =>
  value.review_apply_action;
export const Messages$Messages$86 = (value) => value.review_apply_action;
export const Messages$Messages$review_dismiss_action = (value) =>
  value.review_dismiss_action;
export const Messages$Messages$87 = (value) => value.review_dismiss_action;
export const Messages$Messages$review_empty_title = (value) =>
  value.review_empty_title;
export const Messages$Messages$88 = (value) => value.review_empty_title;
export const Messages$Messages$review_empty_body = (value) =>
  value.review_empty_body;
export const Messages$Messages$89 = (value) => value.review_empty_body;
export const Messages$Messages$review_confidence_label = (value) =>
  value.review_confidence_label;
export const Messages$Messages$90 = (value) => value.review_confidence_label;
export const Messages$Messages$review_ai_action = (value) =>
  value.review_ai_action;
export const Messages$Messages$91 = (value) => value.review_ai_action;
export const Messages$Messages$editor_density_label = (value) =>
  value.editor_density_label;
export const Messages$Messages$92 = (value) => value.editor_density_label;
export const Messages$Messages$editor_density_title = (value) =>
  value.editor_density_title;
export const Messages$Messages$93 = (value) => value.editor_density_title;
export const Messages$Messages$editor_preview_label = (value) =>
  value.editor_preview_label;
export const Messages$Messages$94 = (value) => value.editor_preview_label;
export const Messages$Messages$editor_preview_body = (value) =>
  value.editor_preview_body;
export const Messages$Messages$95 = (value) => value.editor_preview_body;
export const Messages$Messages$editor_ai_action = (value) =>
  value.editor_ai_action;
export const Messages$Messages$96 = (value) => value.editor_ai_action;
export const Messages$Messages$editor_ai_hint = (value) => value.editor_ai_hint;
export const Messages$Messages$97 = (value) => value.editor_ai_hint;
export const Messages$Messages$ai_disabled_notice = (value) =>
  value.ai_disabled_notice;
export const Messages$Messages$98 = (value) => value.ai_disabled_notice;
export const Messages$Messages$ai_note_label = (value) => value.ai_note_label;
export const Messages$Messages$99 = (value) => value.ai_note_label;
export const Messages$Messages$graph_renderer_label = (value) =>
  value.graph_renderer_label;
export const Messages$Messages$100 = (value) => value.graph_renderer_label;
export const Messages$Messages$graph_renderer_title = (value) =>
  value.graph_renderer_title;
export const Messages$Messages$101 = (value) => value.graph_renderer_title;
export const Messages$Messages$graph_renderer_empty = (value) =>
  value.graph_renderer_empty;
export const Messages$Messages$102 = (value) => value.graph_renderer_empty;
export const Messages$Messages$graph_weight_label = (value) =>
  value.graph_weight_label;
export const Messages$Messages$103 = (value) => value.graph_weight_label;
export const Messages$Messages$graph_weight_title = (value) =>
  value.graph_weight_title;
export const Messages$Messages$104 = (value) => value.graph_weight_title;
export const Messages$Messages$graph_detail_label = (value) =>
  value.graph_detail_label;
export const Messages$Messages$105 = (value) => value.graph_detail_label;
export const Messages$Messages$graph_detail_empty = (value) =>
  value.graph_detail_empty;
export const Messages$Messages$106 = (value) => value.graph_detail_empty;
export const Messages$Messages$review_edit_label = (value) =>
  value.review_edit_label;
export const Messages$Messages$107 = (value) => value.review_edit_label;
export const Messages$Messages$review_reset_action = (value) =>
  value.review_reset_action;
export const Messages$Messages$108 = (value) => value.review_reset_action;
export const Messages$Messages$capture_title_label = (value) =>
  value.capture_title_label;
export const Messages$Messages$109 = (value) => value.capture_title_label;
export const Messages$Messages$capture_source_label = (value) =>
  value.capture_source_label;
export const Messages$Messages$110 = (value) => value.capture_source_label;
export const Messages$Messages$capture_blurb_label = (value) =>
  value.capture_blurb_label;
export const Messages$Messages$111 = (value) => value.capture_blurb_label;
export const Messages$Messages$capture_tags_label = (value) =>
  value.capture_tags_label;
export const Messages$Messages$112 = (value) => value.capture_tags_label;
export const Messages$Messages$capture_type_label = (value) =>
  value.capture_type_label;
export const Messages$Messages$113 = (value) => value.capture_type_label;
export const Messages$Messages$capture_save_action = (value) =>
  value.capture_save_action;
export const Messages$Messages$114 = (value) => value.capture_save_action;
export const Messages$Messages$capture_help_body = (value) =>
  value.capture_help_body;
export const Messages$Messages$115 = (value) => value.capture_help_body;
export const Messages$Messages$capture_error_blank = (value) =>
  value.capture_error_blank;
export const Messages$Messages$116 = (value) => value.capture_error_blank;
export const Messages$Messages$export_label = (value) => value.export_label;
export const Messages$Messages$117 = (value) => value.export_label;
export const Messages$Messages$export_title = (value) => value.export_title;
export const Messages$Messages$118 = (value) => value.export_title;
export const Messages$Messages$export_body = (value) => value.export_body;
export const Messages$Messages$119 = (value) => value.export_body;

export class SectionCopy extends $CustomType {
  constructor(label, title, body) {
    super();
    this.label = label;
    this.title = title;
    this.body = body;
  }
}
export const SectionCopy$SectionCopy = (label, title, body) =>
  new SectionCopy(label, title, body);
export const SectionCopy$isSectionCopy = (value) =>
  value instanceof SectionCopy;
export const SectionCopy$SectionCopy$label = (value) => value.label;
export const SectionCopy$SectionCopy$0 = (value) => value.label;
export const SectionCopy$SectionCopy$title = (value) => value.title;
export const SectionCopy$SectionCopy$1 = (value) => value.title;
export const SectionCopy$SectionCopy$body = (value) => value.body;
export const SectionCopy$SectionCopy$2 = (value) => value.body;

export function english() {
  return new Messages(
    "BYOA",
    "Build Your Own Algorithm",
    "A crystalline visual archive for ideas that need to connect later.",
    "A typed Gleam/Lustre frontend over a small Rails API so the archive stays teachable while the data stops being pretend.",
    "No graph tag pinned.",
    "Focus",
    "Operating rule",
    "Asset-first, mobile-aware, and quiet enough that the content remains the object.",
    "Primary sections",
    "Library",
    "Archive",
    "Spaces",
    "Graph",
    "Shuffle",
    "Review",
    "Trash",
    "Settings",
    "Editor",
    "Storybook",
    "Search",
    "Search title, source, or tag",
    "All tags",
    "clear",
    "Cards",
    "Saved fragments visible inside the active lens.",
    "Links",
    "Shared-tag relationships carried into the graph stage.",
    "Spaces",
    "Reusable curation presets for narrowing the archive.",
    "No hits",
    "The current lens is too tight.",
    "Widen the search or clear the focused tag to bring the archive back into view.",
    "Focus",
    "cards",
    "Open in library",
    "Open in graph",
    "Open space",
    "All tags",
    "Shared via",
    "Shuffle again",
    "Open in graph",
    "Appearance",
    "Theme",
    "Signal color",
    "Accent",
    "These accent presets drive borders, chips, and graph emphasis through CSS variables.",
    "Port stance",
    "What this rewrite keeps",
    "Typed local state rather than implicit UI mutation.",
    "A dark graph stage even when the rest of the shell stays light.",
    "Tag-led navigation, so connections explain themselves before anything looks fancy.",
    "Local AI",
    "Metadata assistant",
    "Still runs inside this browser on purpose. The archive is Rails-backed now, but metadata suggestions remain a local seam until server-side AI exists.",
    "Enable",
    "Disable",
    "Disabled",
    "Ready",
    "Thinking",
    "Error",
    "Light",
    "Dark",
    "Cobalt",
    "Ember",
    "Moss",
    "Rose",
    "Peek in graph",
    "Archive",
    "Restore",
    "Move to trash",
    "Recover to library",
    "Recover to archive",
    "Create account",
    "Sign in",
    "Email",
    "Password",
    "Sign in",
    "Create account",
    "Already have an account?",
    "Need an account?",
    "Back to landing",
    "Email and password are required.",
    "Use at least five characters.",
    "Run bun run dev:full for the full Rails-backed archive. The landing preview can still render from the seeded frontend snapshot while the API is booting.",
    "Account",
    "Sign out",
    "Apply suggestion",
    "Dismiss",
    "The review queue is clear.",
    "All proposed title, description, and tag changes have been resolved in the current archive snapshot.",
    "Confidence",
    "Rewrite with AI",
    "Density",
    "Card rhythm",
    "Preview",
    "Use the editor to study how density and color choices affect the archive before they become defaults.",
    "Analyze draft",
    "Use local AI to fill missing title, tags, and type from the current source and note.",
    "Enable local AI in settings before requesting draft or review suggestions.",
    "Assistant note",
    "Renderer",
    "Stage controls",
    "Select a node to inspect its neighbors and keep the tag explanation in view.",
    "Signal floor",
    "Minimum shared strength",
    "Selected card",
    "No card selected.",
    "Editable proposal",
    "Use current value",
    "Title",
    "Source",
    "Description",
    "Tags",
    "Type",
    "Save to library",
    "Capture stays reducer-driven in Gleam, but the saved card now writes through the Rails API instead of a local repository.",
    "Every capture needs a title, source, note, and at least one tag.",
    "Export",
    "Portable snapshot",
    "Export preview is rendered from the current Rails-backed archive snapshot so the frontend stays inspectable while the backend owns persistence.",
  );
}

export function section(screen) {
  if (screen instanceof Landing) {
    return new SectionCopy(
      "Visual knowledge",
      "Build Your Own Algorithm",
      "A private, visual research archive where tags become edges and rediscovery feels native instead of algorithmic.",
    );
  } else if (screen instanceof Login) {
    return new SectionCopy(
      "Authentication",
      "Welcome back",
      "Sign in against the Rails API to open the full archive shell with persisted cards, spaces, links, and review state.",
    );
  } else if (screen instanceof Signup) {
    return new SectionCopy(
      "Authentication",
      "Start your archive",
      "Create a lightweight Rails-backed account for the seeded BYOA archive and continue into the same typed Lustre shell.",
    );
  } else if (screen instanceof Home) {
    return new SectionCopy(
      "Surface",
      "Library",
      "Dense cards with visual weight first, metadata second, and tag-led jumps into the graph.",
    );
  } else if (screen instanceof Archive) {
    return new SectionCopy(
      "Recovery",
      "Archive",
      "Saved work that left the main feed without leaving the system. Nothing important disappears too early.",
    );
  } else if (screen instanceof Spaces) {
    return new SectionCopy(
      "Collections",
      "Spaces",
      "Smart collections that compress the archive into reusable lenses instead of folders.",
    );
  } else if (screen instanceof SpaceDetail) {
    return new SectionCopy(
      "Collection",
      "Space",
      "A focused slice of the archive built from a shared tag and enough surrounding context to be reusable.",
    );
  } else if (screen instanceof Graph) {
    return new SectionCopy(
      "Connections",
      "Knowledge graph",
      "A dark canvas that keeps the graph as the signature surface while the app chrome stays restrained.",
    );
  } else if (screen instanceof Serendipity) {
    return new SectionCopy(
      "Rediscovery",
      "Serendipity",
      "A deterministic shuffle through saved work, tuned to feel like rediscovery rather than roulette.",
    );
  } else if (screen instanceof Review) {
    return new SectionCopy(
      "Editorial loop",
      "Review queue",
      "Human-in-the-loop corrections for titles, descriptions, and tags before they harden into archive metadata.",
    );
  } else if (screen instanceof Settings) {
    return new SectionCopy(
      "System",
      "Settings",
      "Theme and accent controls for the Gleam rewrite, with archive data now hydrated from the Rails API.",
    );
  } else if (screen instanceof Trash) {
    return new SectionCopy(
      "Recovery",
      "Trash",
      "Mistakes remain recoverable. Deletion is a visible state, not a hidden cliff edge.",
    );
  } else if (screen instanceof Editor) {
    return new SectionCopy(
      "Craft",
      "Theme editor",
      "A small teaching surface for inspecting the visual system inside the same typed state model as the rest of the app.",
    );
  } else if (screen instanceof Storybook) {
    return new SectionCopy(
      "System",
      "Design storybook",
      "A live token and component lab wired to the same immutable state model as the production surfaces.",
    );
  } else {
    return new SectionCopy(
      "Routing",
      "Surface missing",
      "The requested route does not exist in this BYOA slice.",
    );
  }
}

export function landing_features() {
  return toList([
    [
      "Save anything",
      "Links, notes, images, and objects stay visual instead of collapsing into raw URLs.",
    ],
    [
      "See the graph",
      "Shared tags become explicit edges so the archive can explain its own shape.",
    ],
    [
      "Recover mistakes",
      "Archive and trash are first-class surfaces, not irreversible hidden actions.",
    ],
  ]);
}

export function review_kind_label(kind) {
  if (kind instanceof Title) {
    return "Title rewrite";
  } else if (kind instanceof Description) {
    return "Description rewrite";
  } else {
    return "Tag normalization";
  }
}

export function graph_renderer_label(renderer) {
  if (renderer instanceof Constellation) {
    return "Constellation";
  } else {
    return "Outline";
  }
}

export function export_format_label(format) {
  if (format instanceof JsonExport) {
    return "JSON";
  } else {
    return "Markdown";
  }
}

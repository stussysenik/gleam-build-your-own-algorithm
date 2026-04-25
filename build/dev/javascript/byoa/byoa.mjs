import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import { None, Some } from "../gleam_stdlib/gleam/option.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attribute from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import { none } from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $svg from "../lustre/lustre/element/svg.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $ai from "./byoa/ai.mjs";
import * as $api from "./byoa/api.mjs";
import * as $auth from "./byoa/auth.mjs";
import * as $browser from "./byoa/browser.mjs";
import * as $cards from "./byoa/cards.mjs";
import * as $data from "./byoa/data.mjs";
import * as $export from "./byoa/export.mjs";
import * as $messages from "./byoa/messages.mjs";
import * as $review_queue from "./byoa/review_queue.mjs";
import * as $routes from "./byoa/routes.mjs";
import * as $search from "./byoa/search.mjs";
import * as $storybook from "./byoa/storybook.mjs";
import * as $types from "./byoa/types.mjs";
import {
  Active,
  Archive,
  ArchiveCard,
  Archived,
  Article,
  Book,
  Brutalist,
  Byoa,
  Cobalt,
  Compact,
  Constellation,
  Cozy,
  Dark,
  Default,
  Editor,
  Ember,
  Editorial,
  Glassmorphism,
  Glassmorphic,
  Graph,
  Helvetica,
  Home,
  Image,
  InterMono,
  Landing,
  Login,
  Material,
  Moss,
  MoveToTrash,
  Muji,
  Nasa,
  Native,
  Neubrutalism,
  NotFound,
  Nord,
  Note,
  Outline,
  Product,
  RecoverToArchive,
  RecoverToLibrary,
  RestoreCard,
  RetroTerminal,
  Review,
  Rose,
  Serendipity,
  Settings,
  Shadcn,
  Signup,
  SkinBrutalist,
  SkinDefault,
  Social,
  SpaceDetail,
  Spaces,
  Storybook,
  Technical,
  Trash,
  Trashed,
  Video,
  Warm,
} from "./byoa/types.mjs";
import * as $ui from "./byoa/ui.mjs";
import {
  Ok,
  toList,
  Empty as $Empty,
  CustomType as $CustomType,
  makeError,
  isEqual,
} from "./gleam.mjs";

const FILEPATH = "src/byoa.gleam";

export class Model extends $CustomType {
  constructor(screen, pending_screen, query, theme, skin, typography, accent, density, serendipity_index, focus_tag, signed_in, user_email, auth_email, auth_password, auth_error, api_loading, api_error, cards, links, spaces, review_items, graph_min_weight, graph_renderer, selected_graph_card_id, capture_draft, capture_error, export_format, ai_enabled, ai_status, ai_note) {
    super();
    this.screen = screen;
    this.pending_screen = pending_screen;
    this.query = query;
    this.theme = theme;
    this.skin = skin;
    this.typography = typography;
    this.accent = accent;
    this.density = density;
    this.serendipity_index = serendipity_index;
    this.focus_tag = focus_tag;
    this.signed_in = signed_in;
    this.user_email = user_email;
    this.auth_email = auth_email;
    this.auth_password = auth_password;
    this.auth_error = auth_error;
    this.api_loading = api_loading;
    this.api_error = api_error;
    this.cards = cards;
    this.links = links;
    this.spaces = spaces;
    this.review_items = review_items;
    this.graph_min_weight = graph_min_weight;
    this.graph_renderer = graph_renderer;
    this.selected_graph_card_id = selected_graph_card_id;
    this.capture_draft = capture_draft;
    this.capture_error = capture_error;
    this.export_format = export_format;
    this.ai_enabled = ai_enabled;
    this.ai_status = ai_status;
    this.ai_note = ai_note;
  }
}
export const Model$Model = (screen, pending_screen, query, theme, skin, typography, accent, density, serendipity_index, focus_tag, signed_in, user_email, auth_email, auth_password, auth_error, api_loading, api_error, cards, links, spaces, review_items, graph_min_weight, graph_renderer, selected_graph_card_id, capture_draft, capture_error, export_format, ai_enabled, ai_status, ai_note) =>
  new Model(screen,
  pending_screen,
  query,
  theme,
  skin,
  typography,
  accent,
  density,
  serendipity_index,
  focus_tag,
  signed_in,
  user_email,
  auth_email,
  auth_password,
  auth_error,
  api_loading,
  api_error,
  cards,
  links,
  spaces,
  review_items,
  graph_min_weight,
  graph_renderer,
  selected_graph_card_id,
  capture_draft,
  capture_error,
  export_format,
  ai_enabled,
  ai_status,
  ai_note);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$screen = (value) => value.screen;
export const Model$Model$0 = (value) => value.screen;
export const Model$Model$pending_screen = (value) => value.pending_screen;
export const Model$Model$1 = (value) => value.pending_screen;
export const Model$Model$query = (value) => value.query;
export const Model$Model$2 = (value) => value.query;
export const Model$Model$theme = (value) => value.theme;
export const Model$Model$3 = (value) => value.theme;
export const Model$Model$skin = (value) => value.skin;
export const Model$Model$4 = (value) => value.skin;
export const Model$Model$typography = (value) => value.typography;
export const Model$Model$5 = (value) => value.typography;
export const Model$Model$accent = (value) => value.accent;
export const Model$Model$6 = (value) => value.accent;
export const Model$Model$density = (value) => value.density;
export const Model$Model$7 = (value) => value.density;
export const Model$Model$serendipity_index = (value) => value.serendipity_index;
export const Model$Model$8 = (value) => value.serendipity_index;
export const Model$Model$focus_tag = (value) => value.focus_tag;
export const Model$Model$9 = (value) => value.focus_tag;
export const Model$Model$signed_in = (value) => value.signed_in;
export const Model$Model$10 = (value) => value.signed_in;
export const Model$Model$user_email = (value) => value.user_email;
export const Model$Model$11 = (value) => value.user_email;
export const Model$Model$auth_email = (value) => value.auth_email;
export const Model$Model$12 = (value) => value.auth_email;
export const Model$Model$auth_password = (value) => value.auth_password;
export const Model$Model$13 = (value) => value.auth_password;
export const Model$Model$auth_error = (value) => value.auth_error;
export const Model$Model$14 = (value) => value.auth_error;
export const Model$Model$api_loading = (value) => value.api_loading;
export const Model$Model$15 = (value) => value.api_loading;
export const Model$Model$api_error = (value) => value.api_error;
export const Model$Model$16 = (value) => value.api_error;
export const Model$Model$cards = (value) => value.cards;
export const Model$Model$17 = (value) => value.cards;
export const Model$Model$links = (value) => value.links;
export const Model$Model$18 = (value) => value.links;
export const Model$Model$spaces = (value) => value.spaces;
export const Model$Model$19 = (value) => value.spaces;
export const Model$Model$review_items = (value) => value.review_items;
export const Model$Model$20 = (value) => value.review_items;
export const Model$Model$graph_min_weight = (value) => value.graph_min_weight;
export const Model$Model$21 = (value) => value.graph_min_weight;
export const Model$Model$graph_renderer = (value) => value.graph_renderer;
export const Model$Model$22 = (value) => value.graph_renderer;
export const Model$Model$selected_graph_card_id = (value) =>
  value.selected_graph_card_id;
export const Model$Model$23 = (value) => value.selected_graph_card_id;
export const Model$Model$capture_draft = (value) => value.capture_draft;
export const Model$Model$24 = (value) => value.capture_draft;
export const Model$Model$capture_error = (value) => value.capture_error;
export const Model$Model$25 = (value) => value.capture_error;
export const Model$Model$export_format = (value) => value.export_format;
export const Model$Model$26 = (value) => value.export_format;
export const Model$Model$ai_enabled = (value) => value.ai_enabled;
export const Model$Model$27 = (value) => value.ai_enabled;
export const Model$Model$ai_status = (value) => value.ai_status;
export const Model$Model$28 = (value) => value.ai_status;
export const Model$Model$ai_note = (value) => value.ai_note;
export const Model$Model$29 = (value) => value.ai_note;

export class RouteChanged extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$RouteChanged = ($0) => new RouteChanged($0);
export const Msg$isRouteChanged = (value) => value instanceof RouteChanged;
export const Msg$RouteChanged$0 = (value) => value[0];

export class Navigate extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$Navigate = ($0) => new Navigate($0);
export const Msg$isNavigate = (value) => value instanceof Navigate;
export const Msg$Navigate$0 = (value) => value[0];

export class SearchChanged extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SearchChanged = ($0) => new SearchChanged($0);
export const Msg$isSearchChanged = (value) => value instanceof SearchChanged;
export const Msg$SearchChanged$0 = (value) => value[0];

export class ThemeChanged extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ThemeChanged = ($0) => new ThemeChanged($0);
export const Msg$isThemeChanged = (value) => value instanceof ThemeChanged;
export const Msg$ThemeChanged$0 = (value) => value[0];

export class SkinChanged extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SkinChanged = ($0) => new SkinChanged($0);
export const Msg$isSkinChanged = (value) => value instanceof SkinChanged;
export const Msg$SkinChanged$0 = (value) => value[0];

export class TypographyChanged extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$TypographyChanged = ($0) => new TypographyChanged($0);
export const Msg$isTypographyChanged = (value) =>
  value instanceof TypographyChanged;
export const Msg$TypographyChanged$0 = (value) => value[0];

export class AccentChanged extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$AccentChanged = ($0) => new AccentChanged($0);
export const Msg$isAccentChanged = (value) => value instanceof AccentChanged;
export const Msg$AccentChanged$0 = (value) => value[0];

export class DensityChanged extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$DensityChanged = ($0) => new DensityChanged($0);
export const Msg$isDensityChanged = (value) => value instanceof DensityChanged;
export const Msg$DensityChanged$0 = (value) => value[0];

export class CycleSerendipity extends $CustomType {}
export const Msg$CycleSerendipity = () => new CycleSerendipity();
export const Msg$isCycleSerendipity = (value) =>
  value instanceof CycleSerendipity;

export class FocusTag extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$FocusTag = ($0) => new FocusTag($0);
export const Msg$isFocusTag = (value) => value instanceof FocusTag;
export const Msg$FocusTag$0 = (value) => value[0];

export class ClearFocus extends $CustomType {}
export const Msg$ClearFocus = () => new ClearFocus();
export const Msg$isClearFocus = (value) => value instanceof ClearFocus;

export class OpenSpaceLibrary extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$OpenSpaceLibrary = ($0) => new OpenSpaceLibrary($0);
export const Msg$isOpenSpaceLibrary = (value) =>
  value instanceof OpenSpaceLibrary;
export const Msg$OpenSpaceLibrary$0 = (value) => value[0];

export class OpenSpaceGraph extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$OpenSpaceGraph = ($0) => new OpenSpaceGraph($0);
export const Msg$isOpenSpaceGraph = (value) => value instanceof OpenSpaceGraph;
export const Msg$OpenSpaceGraph$0 = (value) => value[0];

export class OpenSpaceDetail extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$OpenSpaceDetail = ($0) => new OpenSpaceDetail($0);
export const Msg$isOpenSpaceDetail = (value) =>
  value instanceof OpenSpaceDetail;
export const Msg$OpenSpaceDetail$0 = (value) => value[0];

export class JumpToGraph extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$JumpToGraph = ($0) => new JumpToGraph($0);
export const Msg$isJumpToGraph = (value) => value instanceof JumpToGraph;
export const Msg$JumpToGraph$0 = (value) => value[0];

export class AuthEmailChanged extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$AuthEmailChanged = ($0) => new AuthEmailChanged($0);
export const Msg$isAuthEmailChanged = (value) =>
  value instanceof AuthEmailChanged;
export const Msg$AuthEmailChanged$0 = (value) => value[0];

export class AuthPasswordChanged extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$AuthPasswordChanged = ($0) => new AuthPasswordChanged($0);
export const Msg$isAuthPasswordChanged = (value) =>
  value instanceof AuthPasswordChanged;
export const Msg$AuthPasswordChanged$0 = (value) => value[0];

export class SubmitLogin extends $CustomType {}
export const Msg$SubmitLogin = () => new SubmitLogin();
export const Msg$isSubmitLogin = (value) => value instanceof SubmitLogin;

export class SubmitSignup extends $CustomType {}
export const Msg$SubmitSignup = () => new SubmitSignup();
export const Msg$isSubmitSignup = (value) => value instanceof SubmitSignup;

export class Logout extends $CustomType {}
export const Msg$Logout = () => new Logout();
export const Msg$isLogout = (value) => value instanceof Logout;

export class RunCardAction extends $CustomType {
  constructor($0, $1) {
    super();
    this[0] = $0;
    this[1] = $1;
  }
}
export const Msg$RunCardAction = ($0, $1) => new RunCardAction($0, $1);
export const Msg$isRunCardAction = (value) => value instanceof RunCardAction;
export const Msg$RunCardAction$0 = (value) => value[0];
export const Msg$RunCardAction$1 = (value) => value[1];

export class ReviewApply extends $CustomType {}
export const Msg$ReviewApply = () => new ReviewApply();
export const Msg$isReviewApply = (value) => value instanceof ReviewApply;

export class ReviewDismiss extends $CustomType {}
export const Msg$ReviewDismiss = () => new ReviewDismiss();
export const Msg$isReviewDismiss = (value) => value instanceof ReviewDismiss;

export class ReviewProposedChanged extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ReviewProposedChanged = ($0) => new ReviewProposedChanged($0);
export const Msg$isReviewProposedChanged = (value) =>
  value instanceof ReviewProposedChanged;
export const Msg$ReviewProposedChanged$0 = (value) => value[0];

export class ReviewReset extends $CustomType {}
export const Msg$ReviewReset = () => new ReviewReset();
export const Msg$isReviewReset = (value) => value instanceof ReviewReset;

export class GraphMinWeightChanged extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$GraphMinWeightChanged = ($0) => new GraphMinWeightChanged($0);
export const Msg$isGraphMinWeightChanged = (value) =>
  value instanceof GraphMinWeightChanged;
export const Msg$GraphMinWeightChanged$0 = (value) => value[0];

export class GraphRendererChanged extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$GraphRendererChanged = ($0) => new GraphRendererChanged($0);
export const Msg$isGraphRendererChanged = (value) =>
  value instanceof GraphRendererChanged;
export const Msg$GraphRendererChanged$0 = (value) => value[0];

export class SelectGraphCard extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectGraphCard = ($0) => new SelectGraphCard($0);
export const Msg$isSelectGraphCard = (value) =>
  value instanceof SelectGraphCard;
export const Msg$SelectGraphCard$0 = (value) => value[0];

export class CaptureTitleChanged extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$CaptureTitleChanged = ($0) => new CaptureTitleChanged($0);
export const Msg$isCaptureTitleChanged = (value) =>
  value instanceof CaptureTitleChanged;
export const Msg$CaptureTitleChanged$0 = (value) => value[0];

export class CaptureSourceChanged extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$CaptureSourceChanged = ($0) => new CaptureSourceChanged($0);
export const Msg$isCaptureSourceChanged = (value) =>
  value instanceof CaptureSourceChanged;
export const Msg$CaptureSourceChanged$0 = (value) => value[0];

export class CaptureBlurbChanged extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$CaptureBlurbChanged = ($0) => new CaptureBlurbChanged($0);
export const Msg$isCaptureBlurbChanged = (value) =>
  value instanceof CaptureBlurbChanged;
export const Msg$CaptureBlurbChanged$0 = (value) => value[0];

export class CaptureTagsChanged extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$CaptureTagsChanged = ($0) => new CaptureTagsChanged($0);
export const Msg$isCaptureTagsChanged = (value) =>
  value instanceof CaptureTagsChanged;
export const Msg$CaptureTagsChanged$0 = (value) => value[0];

export class CaptureTypeChanged extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$CaptureTypeChanged = ($0) => new CaptureTypeChanged($0);
export const Msg$isCaptureTypeChanged = (value) =>
  value instanceof CaptureTypeChanged;
export const Msg$CaptureTypeChanged$0 = (value) => value[0];

export class SaveCapture extends $CustomType {}
export const Msg$SaveCapture = () => new SaveCapture();
export const Msg$isSaveCapture = (value) => value instanceof SaveCapture;

export class ExportFormatChanged extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ExportFormatChanged = ($0) => new ExportFormatChanged($0);
export const Msg$isExportFormatChanged = (value) =>
  value instanceof ExportFormatChanged;
export const Msg$ExportFormatChanged$0 = (value) => value[0];

export class AiPreferenceLoaded extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$AiPreferenceLoaded = ($0) => new AiPreferenceLoaded($0);
export const Msg$isAiPreferenceLoaded = (value) =>
  value instanceof AiPreferenceLoaded;
export const Msg$AiPreferenceLoaded$0 = (value) => value[0];

export class ToggleAiEnabled extends $CustomType {}
export const Msg$ToggleAiEnabled = () => new ToggleAiEnabled();
export const Msg$isToggleAiEnabled = (value) =>
  value instanceof ToggleAiEnabled;

export class AnalyzeCaptureWithAi extends $CustomType {}
export const Msg$AnalyzeCaptureWithAi = () => new AnalyzeCaptureWithAi();
export const Msg$isAnalyzeCaptureWithAi = (value) =>
  value instanceof AnalyzeCaptureWithAi;

export class CaptureAiFinished extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$CaptureAiFinished = ($0) => new CaptureAiFinished($0);
export const Msg$isCaptureAiFinished = (value) =>
  value instanceof CaptureAiFinished;
export const Msg$CaptureAiFinished$0 = (value) => value[0];

export class CaptureAiFailed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$CaptureAiFailed = ($0) => new CaptureAiFailed($0);
export const Msg$isCaptureAiFailed = (value) =>
  value instanceof CaptureAiFailed;
export const Msg$CaptureAiFailed$0 = (value) => value[0];

export class RewriteReviewWithAi extends $CustomType {}
export const Msg$RewriteReviewWithAi = () => new RewriteReviewWithAi();
export const Msg$isRewriteReviewWithAi = (value) =>
  value instanceof RewriteReviewWithAi;

export class ReviewAiFinished extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ReviewAiFinished = ($0) => new ReviewAiFinished($0);
export const Msg$isReviewAiFinished = (value) =>
  value instanceof ReviewAiFinished;
export const Msg$ReviewAiFinished$0 = (value) => value[0];

export class ReviewAiFailed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ReviewAiFailed = ($0) => new ReviewAiFailed($0);
export const Msg$isReviewAiFailed = (value) => value instanceof ReviewAiFailed;
export const Msg$ReviewAiFailed$0 = (value) => value[0];

export class ApiBootLoaded extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ApiBootLoaded = ($0) => new ApiBootLoaded($0);
export const Msg$isApiBootLoaded = (value) => value instanceof ApiBootLoaded;
export const Msg$ApiBootLoaded$0 = (value) => value[0];

export class ApiBootFailed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ApiBootFailed = ($0) => new ApiBootFailed($0);
export const Msg$isApiBootFailed = (value) => value instanceof ApiBootFailed;
export const Msg$ApiBootFailed$0 = (value) => value[0];

export class AuthSucceeded extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$AuthSucceeded = ($0) => new AuthSucceeded($0);
export const Msg$isAuthSucceeded = (value) => value instanceof AuthSucceeded;
export const Msg$AuthSucceeded$0 = (value) => value[0];

export class AuthFailed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$AuthFailed = ($0) => new AuthFailed($0);
export const Msg$isAuthFailed = (value) => value instanceof AuthFailed;
export const Msg$AuthFailed$0 = (value) => value[0];

export class CapturePersisted extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$CapturePersisted = ($0) => new CapturePersisted($0);
export const Msg$isCapturePersisted = (value) =>
  value instanceof CapturePersisted;
export const Msg$CapturePersisted$0 = (value) => value[0];

export class CardActionPersisted extends $CustomType {
  constructor($0, $1) {
    super();
    this[0] = $0;
    this[1] = $1;
  }
}
export const Msg$CardActionPersisted = ($0, $1) =>
  new CardActionPersisted($0, $1);
export const Msg$isCardActionPersisted = (value) =>
  value instanceof CardActionPersisted;
export const Msg$CardActionPersisted$0 = (value) => value[0];
export const Msg$CardActionPersisted$1 = (value) => value[1];

export class ReviewApplied extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ReviewApplied = ($0) => new ReviewApplied($0);
export const Msg$isReviewApplied = (value) => value instanceof ReviewApplied;
export const Msg$ReviewApplied$0 = (value) => value[0];

export class ReviewDismissed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ReviewDismissed = ($0) => new ReviewDismissed($0);
export const Msg$isReviewDismissed = (value) =>
  value instanceof ReviewDismissed;
export const Msg$ReviewDismissed$0 = (value) => value[0];

export class ApiMutationFailed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ApiMutationFailed = ($0) => new ApiMutationFailed($0);
export const Msg$isApiMutationFailed = (value) =>
  value instanceof ApiMutationFailed;
export const Msg$ApiMutationFailed$0 = (value) => value[0];

function nav_matches(current, target) {
  if (current instanceof SpaceDetail && target instanceof Spaces) {
    return true;
  } else {
    return isEqual(current, target);
  }
}

function class_when(condition, when_true, when_false) {
  if (condition) {
    return when_true;
  } else {
    return when_false;
  }
}

function nav_button(label, target, current) {
  return $html.button(
    toList([
      $attribute.class$(
        class_when(
          nav_matches(current, target),
          "nav-button active",
          "nav-button",
        ),
      ),
      $attribute.type_("button"),
      $attribute.aria_pressed(
        class_when(nav_matches(current, target), "true", "false"),
      ),
      $event.on_click(new Navigate(target)),
    ]),
    toList([$html.text(label)]),
  );
}

function mobile_nav(copy, screen) {
  return $html.nav(
    toList([
      $attribute.class$("mobile-nav"),
      $attribute.aria_label(copy.nav_aria),
    ]),
    toList([
      nav_button(copy.nav_home, new Home(), screen),
      nav_button(copy.nav_archive, new Archive(), screen),
      nav_button(copy.nav_graph, new Graph(), screen),
      nav_button(copy.nav_review, new Review(), screen),
      nav_button(copy.nav_storybook, new Storybook(), screen),
      nav_button(copy.nav_settings, new Settings(), screen),
    ]),
  );
}

function not_found_view(section) {
  return $html.section(
    toList([$attribute.class$("empty-state guest-empty")]),
    toList([
      $html.p(
        toList([$attribute.class$("eyebrow")]),
        toList([$html.text(section.label)]),
      ),
      $html.h1(
        toList([$attribute.class$("empty-title")]),
        toList([$html.text(section.title)]),
      ),
      $html.p(
        toList([$attribute.class$("page-body")]),
        toList([$html.text(section.body)]),
      ),
    ]),
  );
}

function ai_status_class(status) {
  if (status instanceof $ai.AiDisabled) {
    return "is-disabled";
  } else if (status instanceof $ai.AiReady) {
    return "is-ready";
  } else if (status instanceof $ai.AiAnalyzing) {
    return "is-busy";
  } else {
    return "is-error";
  }
}

function ai_status_label(copy, status) {
  if (status instanceof $ai.AiDisabled) {
    return copy.settings_ai_disabled;
  } else if (status instanceof $ai.AiReady) {
    return copy.settings_ai_ready;
  } else if (status instanceof $ai.AiAnalyzing) {
    return copy.settings_ai_busy;
  } else {
    return copy.settings_ai_error;
  }
}

function card_action_label(copy, action) {
  if (action instanceof ArchiveCard) {
    return copy.card_archive_action;
  } else if (action instanceof RestoreCard) {
    return copy.card_restore_action;
  } else if (action instanceof MoveToTrash) {
    return copy.card_trash_action;
  } else if (action instanceof RecoverToLibrary) {
    return copy.card_recover_library_action;
  } else {
    return copy.card_recover_archive_action;
  }
}

function card_action_button(copy, id, action) {
  return $html.button(
    toList([
      $attribute.class$("ghost-action"),
      $attribute.type_("button"),
      $event.on_click(new RunCardAction(id, action)),
    ]),
    toList([$html.text(card_action_label(copy, action))]),
  );
}

function card_tile(copy, card, model) {
  let _block;
  let $ = model.focus_tag;
  if ($ instanceof Some) {
    let tag = $[0];
    _block = $search.card_has_tag(card, tag);
  } else {
    _block = true;
  }
  let is_focused = _block;
  return $html.article(
    toList([
      $attribute.class$("card-tile"),
      $attribute.class$(class_when(is_focused, "is-focused", "is-muted")),
      $attribute.style("--card-gradient", card.palette),
      $attribute.style("--card-accent", card.accent),
    ]),
    toList([
      $html.div(
        toList([$attribute.class$("card-preview")]),
        toList([
          $html.div(
            toList([$attribute.class$("status-row")]),
            toList([
              $html.span(
                toList([$attribute.class$("card-kind")]),
                toList([$html.text($data.card_type_label(card.card_type))]),
              ),
              $html.span(
                toList([$attribute.class$("status-pill")]),
                toList([$html.text($data.card_status_label(card.status))]),
              ),
            ]),
          ),
          $html.h3(
            toList([$attribute.class$("card-title")]),
            toList([$html.text(card.title)]),
          ),
        ]),
      ),
      $html.div(
        toList([$attribute.class$("card-copy")]),
        toList([
          $html.p(
            toList([$attribute.class$("card-source")]),
            toList([$html.text(card.source)]),
          ),
          $html.p(
            toList([$attribute.class$("page-body compact")]),
            toList([$html.text(card.blurb)]),
          ),
          $html.p(
            toList([$attribute.class$("tag-line")]),
            toList([$html.text($search.tag_string(card.tags))]),
          ),
        ]),
      ),
      $html.div(
        toList([$attribute.class$("card-actions")]),
        toList([
          $html.button(
            toList([
              $attribute.class$("ghost-action"),
              $attribute.type_("button"),
              $event.on_click(new JumpToGraph($search.primary_tag(card))),
            ]),
            toList([$html.text(copy.card_graph_action)]),
          ),
          $html.div(
            toList([$attribute.class$("card-action-stack")]),
            $list.map(
              $cards.actions_for(model.screen, card.status),
              (action) => { return card_action_button(copy, card.id, action); },
            ),
          ),
        ]),
      ),
    ]),
  );
}

function storybook_view(copy, model) {
  let _block;
  let _pipe = $search.browseable_cards(model.cards);
  let _pipe$1 = $list.take(_pipe, 2);
  _block = $list.map(
    _pipe$1,
    (card) => { return card_tile(copy, card, model); },
  );
  let preview_cards = _block;
  return $storybook.view(
    copy,
    new $storybook.Controls(
      model.theme,
      model.accent,
      model.density,
      model.ai_enabled,
      ai_status_label(copy, model.ai_status),
      ai_status_class(model.ai_status),
      model.capture_draft.title,
      model.capture_draft.source,
      model.capture_draft.blurb,
      model.capture_draft.tags,
      preview_cards,
      (var0) => { return new ThemeChanged(var0); },
      (var0) => { return new AccentChanged(var0); },
      (var0) => { return new DensityChanged(var0); },
      new ToggleAiEnabled(),
      (var0) => { return new CaptureTitleChanged(var0); },
      (var0) => { return new CaptureSourceChanged(var0); },
      (var0) => { return new CaptureBlurbChanged(var0); },
      (var0) => { return new CaptureTagsChanged(var0); },
    ),
  );
}

function toggle_button(label, active, msg) {
  return $ui.toggle_button(label, active, msg);
}

function capture_type_button(current, next) {
  return toggle_button(
    $data.card_type_label(next),
    isEqual(current, next),
    new CaptureTypeChanged(next),
  );
}

function ai_feedback(model) {
  let $ = model.ai_status;
  if ($ instanceof $ai.AiError) {
    let message = $[0];
    return $html.p(
      toList([$attribute.class$("auth-error")]),
      toList([$html.text(message)]),
    );
  } else {
    let $1 = model.ai_note;
    if ($1 instanceof Some) {
      let note = $1[0];
      return $html.p(
        toList([$attribute.class$("ai-note")]),
        toList([$html.text(note)]),
      );
    } else {
      return none();
    }
  }
}

function capture_error(error) {
  if (error instanceof Some) {
    let message = error[0];
    return $html.p(
      toList([$attribute.class$("auth-error")]),
      toList([$html.text(message)]),
    );
  } else {
    return none();
  }
}

function editor_view(copy, model) {
  let preview_cards = $list.take($search.browseable_cards(model.cards), 3);
  return $html.section(
    toList([$attribute.class$("editor-grid")]),
    toList([
      $html.article(
        toList([$attribute.class$("setting-card")]),
        toList([
          $html.p(
            toList([$attribute.class$("eyebrow")]),
            toList([$html.text(copy.editor_density_label)]),
          ),
          $html.h3(
            toList([$attribute.class$("space-title")]),
            toList([$html.text(copy.editor_density_title)]),
          ),
          $html.div(
            toList([$attribute.class$("toggle-row")]),
            toList([
              toggle_button(
                "Compact",
                model.density instanceof Compact,
                new DensityChanged(new Compact()),
              ),
              toggle_button(
                "Cozy",
                model.density instanceof Cozy,
                new DensityChanged(new Cozy()),
              ),
            ]),
          ),
        ]),
      ),
      $html.article(
        toList([$attribute.class$("setting-card wide")]),
        toList([
          $html.p(
            toList([$attribute.class$("eyebrow")]),
            toList([$html.text(copy.capture_type_label)]),
          ),
          $html.h3(
            toList([$attribute.class$("space-title")]),
            toList([$html.text(copy.capture_save_action)]),
          ),
          $html.p(
            toList([$attribute.class$("page-body compact")]),
            toList([$html.text(copy.capture_help_body)]),
          ),
          $html.div(
            toList([$attribute.class$("space-actions")]),
            toList([
              $html.button(
                toList([
                  $attribute.class$("ghost-action"),
                  $attribute.type_("button"),
                  $event.on_click(new AnalyzeCaptureWithAi()),
                ]),
                toList([$html.text(copy.editor_ai_action)]),
              ),
              $html.p(
                toList([$attribute.class$("page-body compact inline-hint")]),
                toList([$html.text(copy.editor_ai_hint)]),
              ),
            ]),
          ),
          capture_error(model.capture_error),
          ai_feedback(model),
          $html.div(
            toList([$attribute.class$("editor-form-grid")]),
            toList([
              $ui.form_field(
                copy.capture_title_label,
                model.capture_draft.title,
                (var0) => { return new CaptureTitleChanged(var0); },
              ),
              $ui.form_field(
                copy.capture_source_label,
                model.capture_draft.source,
                (var0) => { return new CaptureSourceChanged(var0); },
              ),
              $ui.text_area_field(
                copy.capture_blurb_label,
                model.capture_draft.blurb,
                (var0) => { return new CaptureBlurbChanged(var0); },
              ),
              $ui.form_field(
                copy.capture_tags_label,
                model.capture_draft.tags,
                (var0) => { return new CaptureTagsChanged(var0); },
              ),
            ]),
          ),
          $html.div(
            toList([$attribute.class$("toggle-row")]),
            toList([
              capture_type_button(model.capture_draft.card_type, new Article()),
              capture_type_button(model.capture_draft.card_type, new Image()),
              capture_type_button(model.capture_draft.card_type, new Note()),
              capture_type_button(model.capture_draft.card_type, new Video()),
              capture_type_button(model.capture_draft.card_type, new Book()),
              capture_type_button(model.capture_draft.card_type, new Social()),
              capture_type_button(model.capture_draft.card_type, new Product()),
            ]),
          ),
          $html.button(
            toList([
              $attribute.class$("primary-action"),
              $attribute.type_("button"),
              $event.on_click(new SaveCapture()),
            ]),
            toList([$html.text(copy.capture_save_action)]),
          ),
        ]),
      ),
      $html.article(
        toList([$attribute.class$("setting-card wide")]),
        toList([
          $html.p(
            toList([$attribute.class$("eyebrow")]),
            toList([$html.text(copy.editor_preview_label)]),
          ),
          $html.h3(
            toList([$attribute.class$("space-title")]),
            toList([$html.text(copy.editor_preview_body)]),
          ),
          $html.div(
            toList([$attribute.class$("feed-grid preview-only")]),
            $list.map(
              preview_cards,
              (card) => { return card_tile(copy, card, model); },
            ),
          ),
        ]),
      ),
    ]),
  );
}

function feed_view(copy, model, cards) {
  if (cards instanceof $Empty) {
    return $html.section(
      toList([$attribute.class$("empty-state")]),
      toList([
        $html.p(
          toList([$attribute.class$("eyebrow")]),
          toList([$html.text(copy.empty_feed_eyebrow)]),
        ),
        $html.h3(
          toList([$attribute.class$("empty-title")]),
          toList([$html.text(copy.empty_feed_title)]),
        ),
        $html.p(
          toList([$attribute.class$("page-body")]),
          toList([$html.text(copy.empty_feed_body)]),
        ),
      ]),
    );
  } else {
    return $html.section(
      toList([$attribute.class$("feed-grid")]),
      $list.map(cards, (card) => { return card_tile(copy, card, model); }),
    );
  }
}

function accent_swatch(label, accent, current) {
  return $ui.swatch(label, accent, current, new AccentChanged(accent));
}

function ai_toggle_label(copy, enabled) {
  if (enabled) {
    return copy.settings_ai_disable;
  } else {
    return copy.settings_ai_enable;
  }
}

function ai_status_badge(copy, status) {
  return $ui.status_badge(
    ai_status_label(copy, status),
    ai_status_class(status),
  );
}

function settings_view(copy, model) {
  let export_text = $export.render(
    model.cards,
    model.spaces,
    model.review_items,
    model.export_format,
  );
  return $html.section(
    toList([$attribute.class$("settings-grid")]),
    toList([
      $html.article(
        toList([$attribute.class$("setting-card")]),
        toList([
          $html.p(
            toList([$attribute.class$("eyebrow")]),
            toList([$html.text(copy.settings_ai_label)]),
          ),
          $html.h3(
            toList([$attribute.class$("space-title")]),
            toList([$html.text(copy.settings_ai_title)]),
          ),
          $html.div(
            toList([$attribute.class$("setting-meta")]),
            toList([
              ai_status_badge(copy, model.ai_status),
              $html.button(
                toList([
                  $attribute.class$("ghost-action"),
                  $attribute.type_("button"),
                  $event.on_click(new ToggleAiEnabled()),
                ]),
                toList([$html.text(ai_toggle_label(copy, model.ai_enabled))]),
              ),
            ]),
          ),
          $html.p(
            toList([$attribute.class$("page-body compact")]),
            toList([$html.text(copy.settings_ai_body)]),
          ),
          ai_feedback(model),
        ]),
      ),
      $html.article(
        toList([$attribute.class$("setting-card")]),
        toList([
          $html.p(
            toList([$attribute.class$("eyebrow")]),
            toList([$html.text(copy.account_label)]),
          ),
          $html.h3(
            toList([$attribute.class$("space-title")]),
            toList([$html.text(model.user_email)]),
          ),
          $html.button(
            toList([
              $attribute.class$("ghost-action"),
              $attribute.type_("button"),
              $event.on_click(new Logout()),
            ]),
            toList([$html.text(copy.logout_action)]),
          ),
        ]),
      ),
      $html.article(
        toList([$attribute.class$("setting-card")]),
        toList([
          $html.p(
            toList([$attribute.class$("eyebrow")]),
            toList([$html.text(copy.settings_theme_label)]),
          ),
          $html.h3(
            toList([$attribute.class$("space-title")]),
            toList([$html.text(copy.settings_theme_title)]),
          ),
          $html.div(
            toList([$attribute.class$("toggle-row")]),
            toList([
              toggle_button(
                "Default",
                model.theme instanceof Default,
                new ThemeChanged(new Default()),
              ),
              toggle_button(
                "BYOA",
                model.theme instanceof Byoa,
                new ThemeChanged(new Byoa()),
              ),
              toggle_button(
                "Brutalist",
                model.theme instanceof Brutalist,
                new ThemeChanged(new Brutalist()),
              ),
              toggle_button(
                "Neubrutalism",
                model.theme instanceof Neubrutalism,
                new ThemeChanged(new Neubrutalism()),
              ),
              toggle_button(
                "Muji",
                model.theme instanceof Muji,
                new ThemeChanged(new Muji()),
              ),
              toggle_button(
                "Glass",
                model.theme instanceof Glassmorphism,
                new ThemeChanged(new Glassmorphism()),
              ),
              toggle_button(
                "NASA",
                model.theme instanceof Nasa,
                new ThemeChanged(new Nasa()),
              ),
              toggle_button(
                "Nord",
                model.theme instanceof Nord,
                new ThemeChanged(new Nord()),
              ),
              toggle_button(
                "Terminal",
                model.theme instanceof RetroTerminal,
                new ThemeChanged(new RetroTerminal()),
              ),
              toggle_button(
                "Dark",
                model.theme instanceof Dark,
                new ThemeChanged(new Dark()),
              ),
            ]),
          ),
        ]),
      ),
      $html.article(
        toList([$attribute.class$("setting-card")]),
        toList([
          $html.p(
            toList([$attribute.class$("eyebrow")]),
            toList([$html.text("Skin")]),
          ),
          $html.h3(
            toList([$attribute.class$("space-title")]),
            toList([$html.text("Visual Treatment")]),
          ),
          $html.div(
            toList([$attribute.class$("toggle-row")]),
            toList([
              toggle_button(
                "Default",
                model.skin instanceof SkinDefault,
                new SkinChanged(new SkinDefault()),
              ),
              toggle_button(
                "shadcn",
                model.skin instanceof Shadcn,
                new SkinChanged(new Shadcn()),
              ),
              toggle_button(
                "Material",
                model.skin instanceof Material,
                new SkinChanged(new Material()),
              ),
              toggle_button(
                "Brutalist",
                model.skin instanceof SkinBrutalist,
                new SkinChanged(new SkinBrutalist()),
              ),
              toggle_button(
                "Glass",
                model.skin instanceof Glassmorphic,
                new SkinChanged(new Glassmorphic()),
              ),
              toggle_button(
                "Native",
                model.skin instanceof Native,
                new SkinChanged(new Native()),
              ),
            ]),
          ),
        ]),
      ),
      $html.article(
        toList([$attribute.class$("setting-card")]),
        toList([
          $html.p(
            toList([$attribute.class$("eyebrow")]),
            toList([$html.text("Typography")]),
          ),
          $html.h3(
            toList([$attribute.class$("space-title")]),
            toList([$html.text("Font Pairing")]),
          ),
          $html.div(
            toList([$attribute.class$("toggle-row")]),
            toList([
              toggle_button(
                "Editorial",
                model.typography instanceof Editorial,
                new TypographyChanged(new Editorial()),
              ),
              toggle_button(
                "Technical",
                model.typography instanceof Technical,
                new TypographyChanged(new Technical()),
              ),
              toggle_button(
                "Warm",
                model.typography instanceof Warm,
                new TypographyChanged(new Warm()),
              ),
              toggle_button(
                "Helvetica",
                model.typography instanceof Helvetica,
                new TypographyChanged(new Helvetica()),
              ),
              toggle_button(
                "Inter",
                model.typography instanceof InterMono,
                new TypographyChanged(new InterMono()),
              ),
            ]),
          ),
        ]),
      ),
      $html.article(
        toList([$attribute.class$("setting-card")]),
        toList([
          $html.p(
            toList([$attribute.class$("eyebrow")]),
            toList([$html.text(copy.settings_accent_label)]),
          ),
          $html.h3(
            toList([$attribute.class$("space-title")]),
            toList([$html.text(copy.settings_accent_title)]),
          ),
          $html.div(
            toList([$attribute.class$("swatch-row")]),
            toList([
              accent_swatch(copy.accent_cobalt, new Cobalt(), model.accent),
              accent_swatch(copy.accent_orange, new Ember(), model.accent),
              accent_swatch(copy.accent_green, new Moss(), model.accent),
              accent_swatch(copy.accent_rose, new Rose(), model.accent),
            ]),
          ),
          $html.p(
            toList([$attribute.class$("page-body compact")]),
            toList([$html.text(copy.settings_accent_body)]),
          ),
        ]),
      ),
      $html.article(
        toList([$attribute.class$("setting-card wide")]),
        toList([
          $html.p(
            toList([$attribute.class$("eyebrow")]),
            toList([$html.text(copy.settings_principles_label)]),
          ),
          $html.h3(
            toList([$attribute.class$("space-title")]),
            toList([$html.text(copy.settings_principles_title)]),
          ),
          $html.ul(
            toList([$attribute.class$("principle-list")]),
            toList([
              $html.li(
                toList([]),
                toList([$html.text(copy.settings_principle_one)]),
              ),
              $html.li(
                toList([]),
                toList([$html.text(copy.settings_principle_two)]),
              ),
              $html.li(
                toList([]),
                toList([$html.text(copy.settings_principle_three)]),
              ),
            ]),
          ),
        ]),
      ),
      $html.article(
        toList([$attribute.class$("setting-card wide")]),
        toList([
          $html.p(
            toList([$attribute.class$("eyebrow")]),
            toList([$html.text(copy.export_label)]),
          ),
          $html.h3(
            toList([$attribute.class$("space-title")]),
            toList([$html.text(copy.export_title)]),
          ),
          $html.p(
            toList([$attribute.class$("page-body compact")]),
            toList([$html.text(copy.export_body)]),
          ),
          $html.div(
            toList([$attribute.class$("toggle-row")]),
            toList([
              toggle_button(
                $messages.export_format_label(new $export.JsonExport()),
                model.export_format instanceof $export.JsonExport,
                new ExportFormatChanged(new $export.JsonExport()),
              ),
              toggle_button(
                $messages.export_format_label(new $export.MarkdownExport()),
                model.export_format instanceof $export.MarkdownExport,
                new ExportFormatChanged(new $export.MarkdownExport()),
              ),
            ]),
          ),
          $html.pre(
            toList([$attribute.class$("export-preview")]),
            toList([$html.text(export_text)]),
          ),
        ]),
      ),
    ]),
  );
}

function review_value(label, value) {
  return $html.div(
    toList([$attribute.class$("review-value")]),
    toList([
      $html.p(
        toList([$attribute.class$("eyebrow")]),
        toList([$html.text(label)]),
      ),
      $html.p(
        toList([$attribute.class$("page-body compact")]),
        toList([$html.text(value)]),
      ),
    ]),
  );
}

function card_by_id(cards, id) {
  let $ = (() => {
    let _pipe = $list.filter(cards, (card) => { return card.id === id; });
    return $list.first(_pipe);
  })();
  if ($ instanceof Ok) {
    let card = $[0];
    return new Some(card);
  } else {
    return new None();
  }
}

function unsafe_card(cards, id) {
  let $ = card_by_id(cards, id);
  if ($ instanceof Some) {
    let card = $[0];
    return card;
  } else {
    return $data.fallback_card();
  }
}

function review_view(copy, model) {
  let $ = $review_queue.current(model.review_items);
  if ($ instanceof Some) {
    let item = $[0];
    let card = unsafe_card(model.cards, item.card_id);
    return $html.section(
      toList([$attribute.class$("review-shell")]),
      toList([
        $html.article(
          toList([$attribute.class$("review-card")]),
          toList([
            $html.div(
              toList([$attribute.class$("review-header")]),
              toList([
                $html.p(
                  toList([$attribute.class$("eyebrow")]),
                  toList([$html.text($messages.review_kind_label(item.kind))]),
                ),
                $html.p(
                  toList([$attribute.class$("review-confidence")]),
                  toList([
                    $html.text(
                      ((copy.review_confidence_label + " ") + $int.to_string(
                        item.confidence,
                      )) + "%",
                    ),
                  ]),
                ),
              ]),
            ),
            $html.h3(
              toList([$attribute.class$("space-title")]),
              toList([$html.text(card.title)]),
            ),
            $html.p(
              toList([$attribute.class$("page-body compact")]),
              toList([$html.text(item.critique)]),
            ),
            $html.div(
              toList([$attribute.class$("review-grid")]),
              toList([
                review_value("Current", item.current_value),
                $html.label(
                  toList([$attribute.class$("review-value review-editor")]),
                  toList([
                    $html.p(
                      toList([$attribute.class$("eyebrow")]),
                      toList([$html.text(copy.review_edit_label)]),
                    ),
                    $html.textarea(
                      toList([
                        $attribute.class$("search-input review-input"),
                        $attribute.value(item.proposed_value),
                        $attribute.attribute("rows", "4"),
                        $event.on_input(
                          (var0) => { return new ReviewProposedChanged(var0); },
                        ),
                      ]),
                      item.proposed_value,
                    ),
                  ]),
                ),
              ]),
            ),
            $html.div(
              toList([$attribute.class$("space-actions")]),
              toList([
                $html.button(
                  toList([
                    $attribute.class$("ghost-action"),
                    $attribute.type_("button"),
                    $event.on_click(new RewriteReviewWithAi()),
                  ]),
                  toList([$html.text(copy.review_ai_action)]),
                ),
                $html.button(
                  toList([
                    $attribute.class$("primary-action"),
                    $attribute.type_("button"),
                    $event.on_click(new ReviewApply()),
                  ]),
                  toList([$html.text(copy.review_apply_action)]),
                ),
                $html.button(
                  toList([
                    $attribute.class$("ghost-action"),
                    $attribute.type_("button"),
                    $event.on_click(new ReviewDismiss()),
                  ]),
                  toList([$html.text(copy.review_dismiss_action)]),
                ),
                $html.button(
                  toList([
                    $attribute.class$("ghost-action"),
                    $attribute.type_("button"),
                    $event.on_click(new ReviewReset()),
                  ]),
                  toList([$html.text(copy.review_reset_action)]),
                ),
              ]),
            ),
            ai_feedback(model),
          ]),
        ),
      ]),
    );
  } else {
    return $html.section(
      toList([$attribute.class$("empty-state")]),
      toList([
        $html.p(
          toList([$attribute.class$("eyebrow")]),
          toList([$html.text("Review")]),
        ),
        $html.h3(
          toList([$attribute.class$("empty-title")]),
          toList([$html.text(copy.review_empty_title)]),
        ),
        $html.p(
          toList([$attribute.class$("page-body")]),
          toList([$html.text(copy.review_empty_body)]),
        ),
      ]),
    );
  }
}

function serendipity_view(copy, card) {
  return $html.section(
    toList([$attribute.class$("serendipity-shell")]),
    toList([
      $html.article(
        toList([
          $attribute.class$("serendipity-card"),
          $attribute.style("--card-gradient", card.palette),
          $attribute.style("--card-accent", card.accent),
        ]),
        toList([
          $html.div(
            toList([$attribute.class$("card-preview hero")]),
            toList([
              $html.span(
                toList([$attribute.class$("card-kind")]),
                toList([$html.text($data.card_type_label(card.card_type))]),
              ),
              $html.h3(
                toList([$attribute.class$("hero-title")]),
                toList([$html.text(card.title)]),
              ),
              $html.p(
                toList([$attribute.class$("hero-body")]),
                toList([$html.text(card.blurb)]),
              ),
            ]),
          ),
          $html.div(
            toList([$attribute.class$("hero-meta")]),
            toList([
              $html.span(toList([]), toList([$html.text(card.source)])),
              $html.span(
                toList([]),
                toList([$html.text($search.tag_string(card.tags))]),
              ),
            ]),
          ),
          $html.div(
            toList([$attribute.class$("space-actions")]),
            toList([
              $html.button(
                toList([
                  $attribute.class$("primary-action"),
                  $attribute.type_("button"),
                  $event.on_click(new CycleSerendipity()),
                ]),
                toList([$html.text(copy.serendipity_shuffle)]),
              ),
              $html.button(
                toList([
                  $attribute.class$("ghost-action"),
                  $attribute.type_("button"),
                  $event.on_click(new JumpToGraph($search.primary_tag(card))),
                ]),
                toList([$html.text(copy.serendipity_graph)]),
              ),
            ]),
          ),
        ]),
      ),
    ]),
  );
}

function link_is_active(link, focus_tag) {
  if (focus_tag instanceof Some) {
    let tag = focus_tag[0];
    return link.shared_tag === tag;
  } else {
    return true;
  }
}

function connection_row(copy, link, focus_tag) {
  let is_active = link_is_active(link, focus_tag);
  return $html.button(
    toList([
      $attribute.class$("connection-row"),
      $attribute.class$(class_when(is_active, "active", "muted")),
      $attribute.type_("button"),
      $event.on_click(new FocusTag(link.shared_tag)),
    ]),
    toList([
      $html.span(
        toList([$attribute.class$("eyebrow")]),
        toList([
          $html.text(
            (((copy.graph_shared_via + " #") + link.shared_tag) + " · ") + $int.to_string(
              link.weight,
            ),
          ),
        ]),
      ),
      $html.span(
        toList([$attribute.class$("connection-title")]),
        toList([$html.text(link.label)]),
      ),
    ]),
  );
}

function chip_class(focus_tag, current) {
  if (focus_tag instanceof Some) {
    if (current instanceof Some) {
      let active = focus_tag[0];
      let current_tag = current[0];
      if (active === current_tag) {
        return "focus-chip active";
      } else {
        return "focus-chip";
      }
    } else {
      return "focus-chip";
    }
  } else if (current instanceof None) {
    return "focus-chip active";
  } else {
    return "focus-chip";
  }
}

function tag_chip(tag, focus_tag) {
  return $html.button(
    toList([
      $attribute.class$(chip_class(focus_tag, new Some(tag))),
      $attribute.type_("button"),
      $event.on_click(new FocusTag(tag)),
    ]),
    toList([$html.text("#" + tag)]),
  );
}

function graph_connection_detail(connection) {
  let link;
  let card;
  link = connection[0];
  card = connection[1];
  return $html.div(
    toList([$attribute.class$("connection-row active")]),
    toList([
      $html.span(
        toList([$attribute.class$("eyebrow")]),
        toList([
          $html.text(
            (("Weight " + $int.to_string(link.weight)) + " · #") + link.shared_tag,
          ),
        ]),
      ),
      $html.span(
        toList([$attribute.class$("connection-title")]),
        toList([$html.text(card.title)]),
      ),
    ]),
  );
}

function graph_detail_panel(copy, model, cards, links, selected) {
  if (selected instanceof Some) {
    let card = selected[0];
    let connections = $search.graph_connections(
      cards,
      links,
      card.id,
      model.graph_min_weight,
    );
    return $html.article(
      toList([$attribute.class$("setting-card")]),
      toList([
        $html.p(
          toList([$attribute.class$("eyebrow")]),
          toList([$html.text(copy.graph_detail_label)]),
        ),
        $html.h3(
          toList([$attribute.class$("space-title")]),
          toList([$html.text(card.title)]),
        ),
        $html.p(
          toList([$attribute.class$("page-body compact")]),
          toList([$html.text(card.blurb)]),
        ),
        $html.p(
          toList([$attribute.class$("tag-line")]),
          toList([$html.text($search.tag_string(card.tags))]),
        ),
        $html.div(
          toList([$attribute.class$("graph-detail-list")]),
          $list.map(
            connections,
            (connection) => { return graph_connection_detail(connection); },
          ),
        ),
      ]),
    );
  } else {
    return $html.article(
      toList([$attribute.class$("setting-card")]),
      toList([
        $html.p(
          toList([$attribute.class$("eyebrow")]),
          toList([$html.text(copy.graph_detail_label)]),
        ),
        $html.h3(
          toList([$attribute.class$("space-title")]),
          toList([$html.text(copy.graph_detail_empty)]),
        ),
        $html.p(
          toList([$attribute.class$("page-body compact")]),
          toList([$html.text(copy.graph_renderer_empty)]),
        ),
      ]),
    );
  }
}

function weight_button(current, weight) {
  return toggle_button(
    $int.to_string(weight),
    current === weight,
    new GraphMinWeightChanged(weight),
  );
}

function card_is_active(card, focus_tag) {
  if (focus_tag instanceof Some) {
    let tag = focus_tag[0];
    return $search.card_has_tag(card, tag);
  } else {
    return true;
  }
}

function graph_node(card, model) {
  let active = card_is_active(card, model.focus_tag);
  let _block;
  let $ = model.selected_graph_card_id;
  if ($ instanceof Some) {
    let id = $[0];
    _block = id === card.id;
  } else {
    _block = false;
  }
  let selected = _block;
  return $html.button(
    toList([
      $attribute.class$("graph-node"),
      $attribute.class$(class_when(active, "active", "muted")),
      $attribute.class$(class_when(selected, "selected", "")),
      $attribute.type_("button"),
      $attribute.style("left", $int.to_string(card.x) + "%"),
      $attribute.style("top", $int.to_string(card.y) + "%"),
      $attribute.style("--node-accent", card.accent),
      $event.on_click(new SelectGraphCard(card.id)),
      $attribute.aria_label(card.title),
    ]),
    toList([
      $html.span(
        toList([$attribute.class$("graph-node-title")]),
        toList([$html.text(card.title)]),
      ),
      $html.span(
        toList([$attribute.class$("graph-node-tag")]),
        toList([$html.text("#" + $search.primary_tag(card))]),
      ),
    ]),
  );
}

function graph_svg(cards, links, focus_tag) {
  return $svg.svg(
    toList([
      $attribute.class$("graph-svg"),
      $attribute.attribute("viewBox", "0 0 100 100"),
      $attribute.attribute("preserveAspectRatio", "none"),
      $attribute.aria_hidden(true),
    ]),
    $list.map(
      links,
      (link) => {
        let source = unsafe_card(cards, link.source_id);
        let target = unsafe_card(cards, link.target_id);
        let active = link_is_active(link, focus_tag);
        return $svg.line(
          toList([
            $attribute.attribute("x1", $int.to_string(source.x)),
            $attribute.attribute("y1", $int.to_string(source.y)),
            $attribute.attribute("x2", $int.to_string(target.x)),
            $attribute.attribute("y2", $int.to_string(target.y)),
            $attribute.attribute(
              "stroke",
              class_when(active, "var(--accent-strong)", "var(--line-muted)"),
            ),
            $attribute.attribute(
              "stroke-width",
              class_when(active, $int.to_string(link.weight), "0.6"),
            ),
            $attribute.attribute("stroke-linecap", "round"),
          ]),
        );
      },
    ),
  );
}

function graph_renderer_class(renderer) {
  if (renderer instanceof Constellation) {
    return "renderer-constellation";
  } else {
    return "renderer-outline";
  }
}

function selected_graph_card(model, cards) {
  let $ = model.selected_graph_card_id;
  if ($ instanceof Some) {
    let id = $[0];
    return card_by_id(cards, id);
  } else {
    return $;
  }
}

function graph_view(copy, model, cards) {
  let links = $search.visible_links(
    model.links,
    cards,
    model.graph_min_weight,
    model.focus_tag,
  );
  let selected = selected_graph_card(model, cards);
  return $html.section(
    toList([$attribute.class$("graph-layout")]),
    toList([
      $html.div(
        toList([
          $attribute.class$("graph-stage"),
          $attribute.class$(graph_renderer_class(model.graph_renderer)),
        ]),
        toList([
          graph_svg(cards, links, model.focus_tag),
          $html.div(
            toList([$attribute.class$("graph-overlay")]),
            $list.map(cards, (card) => { return graph_node(card, model); }),
          ),
        ]),
      ),
      $html.div(
        toList([$attribute.class$("graph-panel")]),
        toList([
          $html.article(
            toList([$attribute.class$("setting-card")]),
            toList([
              $html.p(
                toList([$attribute.class$("eyebrow")]),
                toList([$html.text(copy.graph_renderer_label)]),
              ),
              $html.h3(
                toList([$attribute.class$("space-title")]),
                toList([$html.text(copy.graph_renderer_title)]),
              ),
              $html.div(
                toList([$attribute.class$("toggle-row")]),
                toList([
                  toggle_button(
                    $messages.graph_renderer_label(new Constellation()),
                    model.graph_renderer instanceof Constellation,
                    new GraphRendererChanged(new Constellation()),
                  ),
                  toggle_button(
                    $messages.graph_renderer_label(new Outline()),
                    model.graph_renderer instanceof Outline,
                    new GraphRendererChanged(new Outline()),
                  ),
                ]),
              ),
              $html.p(
                toList([$attribute.class$("eyebrow")]),
                toList([$html.text(copy.graph_weight_label)]),
              ),
              $html.div(
                toList([$attribute.class$("toggle-row")]),
                toList([
                  weight_button(model.graph_min_weight, 1),
                  weight_button(model.graph_min_weight, 2),
                  weight_button(model.graph_min_weight, 3),
                ]),
              ),
            ]),
          ),
          graph_detail_panel(copy, model, cards, links, selected),
          $html.div(
            toList([$attribute.class$("chip-row")]),
            toList([
              $html.button(
                toList([
                  $attribute.class$(chip_class(model.focus_tag, new None())),
                  $attribute.type_("button"),
                  $event.on_click(new ClearFocus()),
                ]),
                toList([$html.text(copy.graph_all_tags)]),
              ),
              tag_chip("design", model.focus_tag),
              tag_chip("motion", model.focus_tag),
              tag_chip("research", model.focus_tag),
              tag_chip("systems", model.focus_tag),
              tag_chip("cinema", model.focus_tag),
            ]),
          ),
          $html.div(
            toList([$attribute.class$("connection-list")]),
            $list.map(
              links,
              (link) => { return connection_row(copy, link, model.focus_tag); },
            ),
          ),
        ]),
      ),
    ]),
  );
}

function space_by_id(spaces, id) {
  let $ = (() => {
    let _pipe = $list.filter(spaces, (space) => { return space.id === id; });
    return $list.first(_pipe);
  })();
  if ($ instanceof Ok) {
    let space = $[0];
    return new Some(space);
  } else {
    return new None();
  }
}

function space_detail_view(copy, model, id) {
  let $ = space_by_id(model.spaces, id);
  if ($ instanceof Some) {
    let space = $[0];
    let cards = $search.visible_cards(
      $search.workspace_cards_for_tag(model.cards, space.focus_tag),
      model.query,
      model.focus_tag,
    );
    return $html.section(
      toList([$attribute.class$("space-detail-shell")]),
      toList([
        $html.article(
          toList([$attribute.class$("setting-card wide")]),
          toList([
            $html.p(
              toList([$attribute.class$("eyebrow")]),
              toList([$html.text(space.query_label)]),
            ),
            $html.h3(
              toList([$attribute.class$("page-title space-detail-title")]),
              toList([$html.text(space.name)]),
            ),
            $html.p(
              toList([$attribute.class$("page-body")]),
              toList([$html.text(space.description)]),
            ),
            $html.div(
              toList([$attribute.class$("space-meta")]),
              toList([
                $html.span(
                  toList([]),
                  toList([
                    $html.text(
                      (copy.space_focus_label + " #") + space.focus_tag,
                    ),
                  ]),
                ),
                $html.span(
                  toList([]),
                  toList([
                    $html.text(
                      ($int.to_string($list.length(cards)) + " ") + copy.space_count_suffix,
                    ),
                  ]),
                ),
              ]),
            ),
            $html.div(
              toList([$attribute.class$("space-actions")]),
              toList([
                $html.button(
                  toList([
                    $attribute.class$("ghost-action"),
                    $attribute.type_("button"),
                    $event.on_click(new OpenSpaceLibrary(space.focus_tag)),
                  ]),
                  toList([$html.text(copy.space_open_library)]),
                ),
                $html.button(
                  toList([
                    $attribute.class$("primary-action"),
                    $attribute.type_("button"),
                    $event.on_click(new OpenSpaceGraph(space.focus_tag)),
                  ]),
                  toList([$html.text(copy.space_open_graph)]),
                ),
              ]),
            ),
          ]),
        ),
        feed_view(copy, model, cards),
      ]),
    );
  } else {
    return not_found_view($messages.section(new NotFound()));
  }
}

function spaces_view(copy, spaces, cards) {
  return $html.section(
    toList([$attribute.class$("space-grid")]),
    $list.map(
      spaces,
      (space) => {
        let total = $search.count_cards_for_tag(cards, space.focus_tag);
        return $html.article(
          toList([$attribute.class$("space-card")]),
          toList([
            $html.p(
              toList([$attribute.class$("eyebrow")]),
              toList([$html.text(space.query_label)]),
            ),
            $html.h3(
              toList([$attribute.class$("space-title")]),
              toList([$html.text(space.name)]),
            ),
            $html.p(
              toList([$attribute.class$("page-body compact")]),
              toList([$html.text(space.description)]),
            ),
            $html.div(
              toList([$attribute.class$("space-meta")]),
              toList([
                $html.span(
                  toList([]),
                  toList([
                    $html.text(
                      (copy.space_focus_label + " #") + space.focus_tag,
                    ),
                  ]),
                ),
                $html.span(
                  toList([]),
                  toList([
                    $html.text(
                      ($int.to_string(total) + " ") + copy.space_count_suffix,
                    ),
                  ]),
                ),
              ]),
            ),
            $html.div(
              toList([$attribute.class$("space-actions")]),
              toList([
                $html.button(
                  toList([
                    $attribute.class$("ghost-action"),
                    $attribute.type_("button"),
                    $event.on_click(new OpenSpaceLibrary(space.focus_tag)),
                  ]),
                  toList([$html.text(copy.space_open_library)]),
                ),
                $html.button(
                  toList([
                    $attribute.class$("ghost-action"),
                    $attribute.type_("button"),
                    $event.on_click(new OpenSpaceGraph(space.focus_tag)),
                  ]),
                  toList([$html.text(copy.space_open_graph)]),
                ),
                $html.button(
                  toList([
                    $attribute.class$("primary-action"),
                    $attribute.type_("button"),
                    $event.on_click(new OpenSpaceDetail(space.id)),
                  ]),
                  toList([$html.text(copy.space_open_detail)]),
                ),
              ]),
            ),
          ]),
        );
      },
    ),
  );
}

function page_view(copy, model, visible, workspace_cards, featured) {
  let $ = model.screen;
  if ($ instanceof Home) {
    return feed_view(copy, model, visible);
  } else if ($ instanceof Archive) {
    return feed_view(copy, model, visible);
  } else if ($ instanceof Spaces) {
    return spaces_view(copy, model.spaces, workspace_cards);
  } else if ($ instanceof SpaceDetail) {
    let id = $[0];
    return space_detail_view(copy, model, id);
  } else if ($ instanceof Graph) {
    return graph_view(copy, model, workspace_cards);
  } else if ($ instanceof Serendipity) {
    return serendipity_view(copy, featured);
  } else if ($ instanceof Review) {
    return review_view(copy, model);
  } else if ($ instanceof Settings) {
    return settings_view(copy, model);
  } else if ($ instanceof Trash) {
    return feed_view(copy, model, visible);
  } else if ($ instanceof Editor) {
    return editor_view(copy, model);
  } else if ($ instanceof Storybook) {
    return storybook_view(copy, model);
  } else {
    return not_found_view($messages.section(new NotFound()));
  }
}

function metric_strip(copy, cards, links, spaces) {
  return $html.section(
    toList([$attribute.class$("metric-strip")]),
    toList([
      $ui.metric_card(
        copy.metric_cards_label,
        $int.to_string($list.length(cards)),
        copy.metric_cards_body,
      ),
      $ui.metric_card(
        copy.metric_links_label,
        $int.to_string($list.length(links)),
        copy.metric_links_body,
      ),
      $ui.metric_card(
        copy.metric_spaces_label,
        $int.to_string($list.length(spaces)),
        copy.metric_spaces_body,
      ),
    ]),
  );
}

function section_for_screen(model) {
  let $ = model.screen;
  if ($ instanceof SpaceDetail) {
    let id = $[0];
    let $1 = space_by_id(model.spaces, id);
    if ($1 instanceof Some) {
      let space = $1[0];
      return new $messages.SectionCopy(
        "Collection",
        space.name,
        space.description,
      );
    } else {
      return $messages.section(new NotFound());
    }
  } else {
    return $messages.section(model.screen);
  }
}

function topbar(copy, model, cards, links) {
  let section = section_for_screen(model);
  let _block;
  let $ = model.focus_tag;
  if ($ instanceof Some) {
    let tag = $[0];
    _block = $html.button(
      toList([
        $attribute.class$("focus-chip active"),
        $attribute.type_("button"),
        $event.on_click(new ClearFocus()),
      ]),
      toList([$html.text((("#" + tag) + " ") + copy.clear_focus_label)]),
    );
  } else {
    _block = $html.span(
      toList([$attribute.class$("focus-chip passive")]),
      toList([$html.text(copy.no_focus_label)]),
    );
  }
  let active_focus = _block;
  return $html.header(
    toList([$attribute.class$("topbar")]),
    toList([
      $html.div(
        toList([$attribute.class$("section-copy")]),
        toList([
          $html.p(
            toList([$attribute.class$("eyebrow")]),
            toList([$html.text(section.label)]),
          ),
          $html.h2(
            toList([$attribute.class$("page-title")]),
            toList([$html.text(section.title)]),
          ),
          $html.p(
            toList([$attribute.class$("page-body")]),
            toList([$html.text(section.body)]),
          ),
        ]),
      ),
      $html.div(
        toList([$attribute.class$("search-row")]),
        toList([
          $html.label(
            toList([$attribute.class$("search-wrap")]),
            toList([
              $html.span(
                toList([$attribute.class$("search-label")]),
                toList([$html.text(copy.search_label)]),
              ),
              $html.input(
                toList([
                  $attribute.class$("search-input"),
                  $attribute.type_("text"),
                  $attribute.placeholder(copy.search_placeholder),
                  $attribute.value(model.query),
                  $attribute.aria_label(copy.search_placeholder),
                  $event.on_input((var0) => { return new SearchChanged(var0); }),
                ]),
              ),
            ]),
          ),
          active_focus,
          $html.div(
            toList([$attribute.class$("mini-stat-grid")]),
            toList([
              $ui.mini_stat(
                copy.metric_cards_label,
                $int.to_string($list.length(cards)),
              ),
              $ui.mini_stat(
                copy.metric_links_label,
                $int.to_string($list.length(links)),
              ),
            ]),
          ),
        ]),
      ),
    ]),
  );
}

function sidebar(copy, model, cards, links) {
  let _block;
  let $ = model.focus_tag;
  if ($ instanceof Some) {
    let tag = $[0];
    _block = $html.p(
      toList([$attribute.class$("sidebar-note")]),
      toList([$html.text("#" + tag)]),
    );
  } else {
    _block = $html.p(
      toList([$attribute.class$("sidebar-note")]),
      toList([$html.text(copy.sidebar_default_note)]),
    );
  }
  let focus_copy = _block;
  return $html.aside(
    toList([$attribute.class$("sidebar")]),
    toList([
      $html.div(
        toList([$attribute.class$("brand-block")]),
        toList([
          $html.button(
            toList([
              $attribute.class$("brand-mark"),
              $attribute.type_("button"),
              $event.on_click(new Navigate(new Home())),
            ]),
            toList([$html.text(copy.brand_mark)]),
          ),
          $html.div(
            toList([$attribute.class$("brand-copy")]),
            toList([
              $html.p(
                toList([$attribute.class$("eyebrow")]),
                toList([$html.text(copy.brand_name)]),
              ),
              $html.h1(
                toList([$attribute.class$("sidebar-title")]),
                toList([$html.text(copy.brand_tagline)]),
              ),
              $html.p(
                toList([$attribute.class$("sidebar-body")]),
                toList([$html.text(copy.sidebar_body)]),
              ),
            ]),
          ),
        ]),
      ),
      $html.nav(
        toList([
          $attribute.class$("primary-nav"),
          $attribute.aria_label(copy.nav_aria),
        ]),
        toList([
          nav_button(copy.nav_home, new Home(), model.screen),
          nav_button(copy.nav_archive, new Archive(), model.screen),
          nav_button(copy.nav_spaces, new Spaces(), model.screen),
          nav_button(copy.nav_graph, new Graph(), model.screen),
          nav_button(copy.nav_serendipity, new Serendipity(), model.screen),
          nav_button(copy.nav_review, new Review(), model.screen),
          nav_button(copy.nav_trash, new Trash(), model.screen),
          nav_button(copy.nav_settings, new Settings(), model.screen),
          nav_button(copy.nav_editor, new Editor(), model.screen),
          nav_button(copy.nav_storybook, new Storybook(), model.screen),
        ]),
      ),
      $html.div(
        toList([$attribute.class$("sidebar-panel")]),
        toList([
          $html.p(
            toList([$attribute.class$("eyebrow")]),
            toList([$html.text(copy.sidebar_focus_label)]),
          ),
          focus_copy,
          $html.dl(
            toList([$attribute.class$("sidebar-stats")]),
            toList([
              $ui.stat_row(
                copy.metric_cards_label,
                $int.to_string($list.length(cards)),
              ),
              $ui.stat_row(
                copy.metric_links_label,
                $int.to_string($list.length(links)),
              ),
              $ui.stat_row(
                copy.metric_spaces_label,
                $int.to_string($list.length(model.spaces)),
              ),
            ]),
          ),
        ]),
      ),
      $html.div(
        toList([$attribute.class$("sidebar-panel compact")]),
        toList([
          $html.p(
            toList([$attribute.class$("eyebrow")]),
            toList([$html.text(copy.account_label)]),
          ),
          $html.p(
            toList([$attribute.class$("sidebar-note")]),
            toList([$html.text(model.user_email)]),
          ),
          $html.button(
            toList([
              $attribute.class$("ghost-action"),
              $attribute.type_("button"),
              $event.on_click(new Logout()),
            ]),
            toList([$html.text(copy.logout_action)]),
          ),
        ]),
      ),
      $html.div(
        toList([$attribute.class$("sidebar-panel compact")]),
        toList([
          $html.p(
            toList([$attribute.class$("eyebrow")]),
            toList([$html.text(copy.sidebar_promise_label)]),
          ),
          $html.p(
            toList([$attribute.class$("sidebar-body")]),
            toList([$html.text(copy.sidebar_promise_body)]),
          ),
        ]),
      ),
    ]),
  );
}

function api_status_banner(model) {
  let $ = model.api_loading;
  let $1 = model.api_error;
  if ($) {
    return $html.p(
      toList([$attribute.class$("api-banner")]),
      toList([
        $html.text(
          "Connecting to the Rails API for cards, spaces, links, and review items.",
        ),
      ]),
    );
  } else if ($1 instanceof Some) {
    let message = $1[0];
    return $html.p(
      toList([$attribute.class$("auth-error api-banner")]),
      toList([$html.text(message)]),
    );
  } else {
    return none();
  }
}

function density_name(density) {
  if (density instanceof Compact) {
    return "compact";
  } else {
    return "cozy";
  }
}

function accent_name(accent) {
  if (accent instanceof Cobalt) {
    return "cobalt";
  } else if (accent instanceof Ember) {
    return "ember";
  } else if (accent instanceof Moss) {
    return "moss";
  } else {
    return "rose";
  }
}

export function typography_name(typo) {
  if (typo instanceof Editorial) {
    return "editorial";
  } else if (typo instanceof Technical) {
    return "technical";
  } else if (typo instanceof Warm) {
    return "warm";
  } else if (typo instanceof Helvetica) {
    return "helvetica";
  } else {
    return "inter";
  }
}

export function skin_name(skin) {
  if (skin instanceof SkinDefault) {
    return "default";
  } else if (skin instanceof Shadcn) {
    return "shadcn";
  } else if (skin instanceof Material) {
    return "material";
  } else if (skin instanceof SkinBrutalist) {
    return "brutalist";
  } else if (skin instanceof Glassmorphic) {
    return "glassmorphic";
  } else {
    return "native";
  }
}

export function theme_name(theme) {
  if (theme instanceof Default) {
    return "default";
  } else if (theme instanceof Byoa) {
    return "byoa";
  } else if (theme instanceof Brutalist) {
    return "brutalist";
  } else if (theme instanceof Neubrutalism) {
    return "neubrutalism";
  } else if (theme instanceof Muji) {
    return "muji";
  } else if (theme instanceof Glassmorphism) {
    return "glassmorphism";
  } else if (theme instanceof Nasa) {
    return "nasa";
  } else if (theme instanceof Nord) {
    return "nord";
  } else if (theme instanceof RetroTerminal) {
    return "retro-terminal";
  } else {
    return "dark";
  }
}

function serendipity_card(cards, index) {
  let candidates = $search.browseable_cards(cards);
  let $ = (() => {
    let _pipe = $list.drop(candidates, index);
    return $list.first(_pipe);
  })();
  if ($ instanceof Ok) {
    let card = $[0];
    return card;
  } else {
    return $data.fallback_card();
  }
}

function cards_for_screen(model, screen) {
  if (screen instanceof Home) {
    return $search.status_cards(model.cards, new Active());
  } else if (screen instanceof Archive) {
    return $search.status_cards(model.cards, new Archived());
  } else if (screen instanceof SpaceDetail) {
    let id = screen[0];
    let $ = space_by_id(model.spaces, id);
    if ($ instanceof Some) {
      let space = $[0];
      return $search.workspace_cards_for_tag(model.cards, space.focus_tag);
    } else {
      return toList([]);
    }
  } else if (screen instanceof Trash) {
    return $search.status_cards(model.cards, new Trashed());
  } else if (screen instanceof Storybook) {
    return $search.browseable_cards(model.cards);
  } else {
    return $search.browseable_cards(model.cards);
  }
}

function app_view(copy, model) {
  let workspace_cards = $search.browseable_cards(model.cards);
  let visible = $search.visible_cards(
    cards_for_screen(model, model.screen),
    model.query,
    model.focus_tag,
  );
  let shell_links = $search.visible_links(
    model.links,
    workspace_cards,
    1,
    new None(),
  );
  let featured = serendipity_card(model.cards, model.serendipity_index);
  return $html.div(
    toList([
      $attribute.class$("app-shell"),
      $attribute.attribute("data-theme", theme_name(model.theme)),
      $attribute.attribute("data-skin", skin_name(model.skin)),
      $attribute.attribute("data-typography", typography_name(model.typography)),
      $attribute.attribute("data-accent", accent_name(model.accent)),
      $attribute.attribute("data-density", density_name(model.density)),
    ]),
    toList([
      api_status_banner(model),
      $html.div(
        toList([$attribute.class$("frame")]),
        toList([
          sidebar(copy, model, workspace_cards, shell_links),
          $html.div(
            toList([$attribute.class$("main-panel")]),
            toList([
              topbar(copy, model, visible, shell_links),
              metric_strip(copy, visible, shell_links, model.spaces),
              page_view(copy, model, visible, workspace_cards, featured),
            ]),
          ),
        ]),
      ),
      mobile_nav(copy, model.screen),
    ]),
  );
}

function marketing_card(card) {
  return $html.article(
    toList([
      $attribute.class$("card-tile"),
      $attribute.style("--card-gradient", card.palette),
      $attribute.style("--card-accent", card.accent),
    ]),
    toList([
      $html.div(
        toList([$attribute.class$("card-preview")]),
        toList([
          $html.span(
            toList([$attribute.class$("card-kind")]),
            toList([$html.text($data.card_type_label(card.card_type))]),
          ),
          $html.h3(
            toList([$attribute.class$("card-title")]),
            toList([$html.text(card.title)]),
          ),
        ]),
      ),
      $html.p(
        toList([$attribute.class$("tag-line")]),
        toList([$html.text($search.tag_string(card.tags))]),
      ),
    ]),
  );
}

function landing_view(copy, model) {
  let section = $messages.section(new Landing());
  let demo_cards = $list.take(model.cards, 6);
  return $html.div(
    toList([$attribute.class$("guest-shell")]),
    toList([
      $html.section(
        toList([$attribute.class$("guest-hero")]),
        toList([
          $html.div(
            toList([$attribute.class$("brand-lockup")]),
            toList([
              $html.p(
                toList([$attribute.class$("eyebrow")]),
                toList([$html.text(section.label)]),
              ),
              $html.h1(
                toList([$attribute.class$("landing-title")]),
                toList([$html.text(section.title)]),
              ),
              $html.p(
                toList([$attribute.class$("landing-body")]),
                toList([$html.text(section.body)]),
              ),
            ]),
          ),
          $html.div(
            toList([$attribute.class$("landing-actions")]),
            toList([
              $html.button(
                toList([
                  $attribute.class$("primary-action"),
                  $attribute.type_("button"),
                  $event.on_click(new Navigate(new Signup())),
                ]),
                toList([$html.text(copy.landing_primary_action)]),
              ),
              $html.button(
                toList([
                  $attribute.class$("ghost-action"),
                  $attribute.type_("button"),
                  $event.on_click(new Navigate(new Login())),
                ]),
                toList([$html.text(copy.landing_secondary_action)]),
              ),
            ]),
          ),
          $html.p(
            toList([$attribute.class$("sidebar-body")]),
            toList([$html.text(copy.demo_note)]),
          ),
          $html.div(
            toList([$attribute.class$("feature-grid")]),
            $list.map(
              $messages.landing_features(),
              (feature) => {
                return $html.article(
                  toList([$attribute.class$("feature-card")]),
                  toList([
                    $html.h3(
                      toList([$attribute.class$("space-title")]),
                      toList([$html.text(feature[0])]),
                    ),
                    $html.p(
                      toList([$attribute.class$("page-body compact")]),
                      toList([$html.text(feature[1])]),
                    ),
                  ]),
                );
              },
            ),
          ),
        ]),
      ),
      $html.section(
        toList([$attribute.class$("landing-preview-grid")]),
        toList([
          $html.div(
            toList([$attribute.class$("feed-grid preview-only")]),
            $list.map(demo_cards, (card) => { return marketing_card(card); }),
          ),
        ]),
      ),
    ]),
  );
}

function auth_error(error) {
  if (error instanceof Some) {
    let message = error[0];
    return $html.p(
      toList([$attribute.class$("auth-error")]),
      toList([$html.text(message)]),
    );
  } else {
    return none();
  }
}

function auth_view(copy, model, is_signup) {
  let _block;
  if (is_signup) {
    _block = $messages.section(new Signup());
  } else {
    _block = $messages.section(new Login());
  }
  let section = _block;
  let _block$1;
  if (is_signup) {
    _block$1 = new SubmitSignup();
  } else {
    _block$1 = new SubmitLogin();
  }
  let primary_action = _block$1;
  let _block$2;
  if (is_signup) {
    _block$2 = copy.auth_signup_action;
  } else {
    _block$2 = copy.auth_login_action;
  }
  let button_label = _block$2;
  let _block$3;
  if (is_signup) {
    _block$3 = copy.auth_switch_to_login;
  } else {
    _block$3 = copy.auth_switch_to_signup;
  }
  let switch_prompt = _block$3;
  let _block$4;
  if (is_signup) {
    _block$4 = new Login();
  } else {
    _block$4 = new Signup();
  }
  let switch_target = _block$4;
  let _block$5;
  if (is_signup) {
    _block$5 = copy.auth_login_action;
  } else {
    _block$5 = copy.auth_signup_action;
  }
  let switch_label = _block$5;
  return $html.div(
    toList([$attribute.class$("auth-shell")]),
    toList([
      $html.article(
        toList([$attribute.class$("auth-card")]),
        toList([
          $html.p(
            toList([$attribute.class$("eyebrow")]),
            toList([$html.text(section.label)]),
          ),
          $html.h1(
            toList([$attribute.class$("landing-title auth-title")]),
            toList([$html.text(section.title)]),
          ),
          $html.p(
            toList([$attribute.class$("landing-body")]),
            toList([$html.text(section.body)]),
          ),
          auth_error(model.auth_error),
          $html.label(
            toList([$attribute.class$("search-wrap")]),
            toList([
              $html.span(
                toList([$attribute.class$("search-label")]),
                toList([$html.text(copy.auth_email_label)]),
              ),
              $html.input(
                toList([
                  $attribute.class$("search-input"),
                  $attribute.type_("email"),
                  $attribute.value(model.auth_email),
                  $attribute.placeholder("you@example.com"),
                  $attribute.aria_label(copy.auth_email_label),
                  $event.on_input(
                    (var0) => { return new AuthEmailChanged(var0); },
                  ),
                ]),
              ),
            ]),
          ),
          $html.label(
            toList([$attribute.class$("search-wrap")]),
            toList([
              $html.span(
                toList([$attribute.class$("search-label")]),
                toList([$html.text(copy.auth_password_label)]),
              ),
              $html.input(
                toList([
                  $attribute.class$("search-input"),
                  $attribute.type_("password"),
                  $attribute.value(model.auth_password),
                  $attribute.placeholder("At least 5 characters"),
                  $attribute.aria_label(copy.auth_password_label),
                  $event.on_input(
                    (var0) => { return new AuthPasswordChanged(var0); },
                  ),
                ]),
              ),
            ]),
          ),
          $html.div(
            toList([$attribute.class$("landing-actions auth-actions")]),
            toList([
              $html.button(
                toList([
                  $attribute.class$("primary-action"),
                  $attribute.type_("button"),
                  $event.on_click(primary_action),
                ]),
                toList([$html.text(button_label)]),
              ),
              $html.button(
                toList([
                  $attribute.class$("ghost-action"),
                  $attribute.type_("button"),
                  $event.on_click(new Navigate(new Landing())),
                ]),
                toList([$html.text(copy.auth_back_action)]),
              ),
            ]),
          ),
          $html.div(
            toList([$attribute.class$("auth-footer")]),
            toList([
              $html.span(
                toList([$attribute.class$("page-body compact")]),
                toList([$html.text(switch_prompt)]),
              ),
              $html.button(
                toList([
                  $attribute.class$("text-action"),
                  $attribute.type_("button"),
                  $event.on_click(new Navigate(switch_target)),
                ]),
                toList([$html.text(switch_label)]),
              ),
            ]),
          ),
        ]),
      ),
    ]),
  );
}

function guest_view(copy, model) {
  return $html.div(
    toList([
      $attribute.class$("app-shell guest-mode"),
      $attribute.attribute("data-theme", theme_name(model.theme)),
      $attribute.attribute("data-skin", skin_name(model.skin)),
      $attribute.attribute("data-typography", typography_name(model.typography)),
      $attribute.attribute("data-accent", accent_name(model.accent)),
      $attribute.attribute("data-density", density_name(model.density)),
    ]),
    toList([
      api_status_banner(model),
      (() => {
        let $ = model.screen;
        if ($ instanceof Landing) {
          return landing_view(copy, model);
        } else if ($ instanceof Login) {
          return auth_view(copy, model, false);
        } else if ($ instanceof Signup) {
          return auth_view(copy, model, true);
        } else if ($ instanceof NotFound) {
          return not_found_view($messages.section(new NotFound()));
        } else {
          return landing_view(copy, model);
        }
      })(),
    ]),
  );
}

function is_public_screen(screen) {
  if (screen instanceof Landing) {
    return true;
  } else if (screen instanceof Login) {
    return true;
  } else if (screen instanceof Signup) {
    return true;
  } else if (screen instanceof NotFound) {
    return true;
  } else {
    return false;
  }
}

function view(model) {
  let copy = $messages.english();
  let $ = is_public_screen(model.screen);
  if ($) {
    return guest_view(copy, model);
  } else {
    return app_view(copy, model);
  }
}

function status_for_action(action) {
  if (action instanceof ArchiveCard) {
    return new Archived();
  } else if (action instanceof RestoreCard) {
    return new Active();
  } else if (action instanceof MoveToTrash) {
    return new Trashed();
  } else if (action instanceof RecoverToLibrary) {
    return new Active();
  } else {
    return new Archived();
  }
}

function api_effect(model, msg) {
  let copy = $messages.english();
  if (msg instanceof SubmitLogin) {
    let $ = $auth.authenticate(
      model.auth_email,
      model.auth_password,
      copy.auth_error_blank,
      copy.auth_error_password,
    );
    if ($ instanceof Ok) {
      return $api.login(
        model.auth_email,
        model.auth_password,
        (var0) => { return new AuthSucceeded(var0); },
        (var0) => { return new AuthFailed(var0); },
      );
    } else {
      return $effect.none();
    }
  } else if (msg instanceof SubmitSignup) {
    let $ = $auth.authenticate(
      model.auth_email,
      model.auth_password,
      copy.auth_error_blank,
      copy.auth_error_password,
    );
    if ($ instanceof Ok) {
      return $api.signup(
        model.auth_email,
        model.auth_password,
        (var0) => { return new AuthSucceeded(var0); },
        (var0) => { return new AuthFailed(var0); },
      );
    } else {
      return $effect.none();
    }
  } else if (msg instanceof RunCardAction) {
    let id = msg[0];
    let action = msg[1];
    let $ = card_by_id(model.cards, id);
    if ($ instanceof Some) {
      let card = $[0];
      return $api.update_card_status(
        card.id,
        status_for_action(action),
        () => { return new CardActionPersisted(id, action); },
        (var0) => { return new ApiMutationFailed(var0); },
      );
    } else {
      return $effect.none();
    }
  } else if (msg instanceof ReviewApply) {
    let $ = $review_queue.current(model.review_items);
    if ($ instanceof Some) {
      let item = $[0];
      return $api.apply_review(
        item,
        () => { return new ReviewApplied(item.id); },
        (var0) => { return new ApiMutationFailed(var0); },
      );
    } else {
      return $effect.none();
    }
  } else if (msg instanceof ReviewDismiss) {
    let $ = $review_queue.current(model.review_items);
    if ($ instanceof Some) {
      let item = $[0];
      return $api.dismiss_review(
        item.id,
        () => { return new ReviewDismissed(item.id); },
        (var0) => { return new ApiMutationFailed(var0); },
      );
    } else {
      return $effect.none();
    }
  } else if (msg instanceof SaveCapture) {
    let $ = $cards.prepare(model.cards, model.capture_draft);
    if ($ instanceof Ok) {
      let card = $[0];
      return $api.create_card(
        card,
        () => { return new CapturePersisted(card); },
        (var0) => { return new ApiMutationFailed(var0); },
      );
    } else {
      return $effect.none();
    }
  } else if (msg instanceof CapturePersisted) {
    return $api.load_boot(
      (var0) => { return new ApiBootLoaded(var0); },
      (var0) => { return new ApiBootFailed(var0); },
    );
  } else if (msg instanceof CardActionPersisted) {
    return $api.load_boot(
      (var0) => { return new ApiBootLoaded(var0); },
      (var0) => { return new ApiBootFailed(var0); },
    );
  } else if (msg instanceof ReviewApplied) {
    return $api.load_boot(
      (var0) => { return new ApiBootLoaded(var0); },
      (var0) => { return new ApiBootFailed(var0); },
    );
  } else if (msg instanceof ReviewDismissed) {
    return $api.load_boot(
      (var0) => { return new ApiBootLoaded(var0); },
      (var0) => { return new ApiBootFailed(var0); },
    );
  } else {
    return $effect.none();
  }
}

function ai_effect(model, msg) {
  if (msg instanceof ToggleAiEnabled) {
    return $ai.persist_enabled(!model.ai_enabled);
  } else if (msg instanceof AnalyzeCaptureWithAi) {
    let $ = model.ai_enabled;
    if ($) {
      return $ai.analyze_capture(
        model.capture_draft,
        (var0) => { return new CaptureAiFinished(var0); },
        (var0) => { return new CaptureAiFailed(var0); },
      );
    } else {
      return $effect.none();
    }
  } else if (msg instanceof RewriteReviewWithAi) {
    let $ = model.ai_enabled;
    let $1 = $review_queue.current(model.review_items);
    if ($ && $1 instanceof Some) {
      let item = $1[0];
      return $ai.rewrite_review(
        unsafe_card(model.cards, item.card_id),
        item,
        (var0) => { return new ReviewAiFinished(var0); },
        (var0) => { return new ReviewAiFailed(var0); },
      );
    } else {
      return $effect.none();
    }
  } else {
    return $effect.none();
  }
}

export function current_route(model) {
  let $ = model.screen;
  if ($ instanceof Login) {
    let $1 = model.pending_screen;
    if ($1 instanceof Some) {
      let screen = $1[0];
      return $routes.login_redirect_path(screen);
    } else {
      return $routes.format(new Login());
    }
  } else {
    return $routes.format(model.screen);
  }
}

function complete_auth_success(model, email) {
  let _block;
  let $ = model.pending_screen;
  if ($ instanceof Some) {
    let target = $[0];
    _block = target;
  } else {
    _block = new Home();
  }
  let screen = _block;
  return new Model(
    screen,
    new None(),
    model.query,
    model.theme,
    model.skin,
    model.typography,
    model.accent,
    model.density,
    model.serendipity_index,
    model.focus_tag,
    true,
    email,
    model.auth_email,
    "",
    new None(),
    model.api_loading,
    model.api_error,
    model.cards,
    model.links,
    model.spaces,
    model.review_items,
    model.graph_min_weight,
    model.graph_renderer,
    model.selected_graph_card_id,
    model.capture_draft,
    model.capture_error,
    model.export_format,
    model.ai_enabled,
    model.ai_status,
    model.ai_note,
  );
}

function string_is_blank(value) {
  return $string.trim(value) === "";
}

function ai_status_for_enabled(enabled) {
  if (enabled) {
    return new $ai.AiReady();
  } else {
    return new $ai.AiDisabled();
  }
}

function navigate(model, screen) {
  let $ = is_public_screen(screen);
  let $1 = model.signed_in;
  if ($) {
    return new Model(
      screen,
      new None(),
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      new None(),
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if ($1) {
    return new Model(
      screen,
      new None(),
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      new None(),
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else {
    return new Model(
      new Login(),
      new Some(screen),
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      new None(),
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  }
}

export function next_serendipity_index(current, total) {
  let $ = total < 1;
  if ($) {
    return 0;
  } else {
    let $1 = $int.modulo(current + 1, total);
    let next;
    if ($1 instanceof Ok) {
      next = $1[0];
    } else {
      throw makeError(
        "let_assert",
        FILEPATH,
        "byoa",
        2297,
        "next_serendipity_index",
        "Pattern match failed, no pattern matched the value.",
        {
          value: $1,
          start: 70911,
          end: 70967,
          pattern_start: 70922,
          pattern_end: 70930
        }
      )
    }
    return next;
  }
}

function apply_requested_route(model, requested_screen, redirect_to) {
  let $ = model.signed_in;
  if ($) {
    if (requested_screen instanceof Landing) {
      return new Model(
        new Home(),
        new None(),
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        new None(),
        model.api_loading,
        model.api_error,
        model.cards,
        model.links,
        model.spaces,
        model.review_items,
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        model.capture_error,
        model.export_format,
        model.ai_enabled,
        model.ai_status,
        model.ai_note,
      );
    } else if (requested_screen instanceof Login) {
      return new Model(
        new Home(),
        new None(),
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        new None(),
        model.api_loading,
        model.api_error,
        model.cards,
        model.links,
        model.spaces,
        model.review_items,
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        model.capture_error,
        model.export_format,
        model.ai_enabled,
        model.ai_status,
        model.ai_note,
      );
    } else if (requested_screen instanceof Signup) {
      return new Model(
        new Home(),
        new None(),
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        new None(),
        model.api_loading,
        model.api_error,
        model.cards,
        model.links,
        model.spaces,
        model.review_items,
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        model.capture_error,
        model.export_format,
        model.ai_enabled,
        model.ai_status,
        model.ai_note,
      );
    } else {
      return new Model(
        requested_screen,
        new None(),
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        new None(),
        model.api_loading,
        model.api_error,
        model.cards,
        model.links,
        model.spaces,
        model.review_items,
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        model.capture_error,
        model.export_format,
        model.ai_enabled,
        model.ai_status,
        model.ai_note,
      );
    }
  } else {
    if (requested_screen instanceof Landing) {
      return new Model(
        requested_screen,
        redirect_to,
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        new None(),
        model.api_loading,
        model.api_error,
        model.cards,
        model.links,
        model.spaces,
        model.review_items,
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        model.capture_error,
        model.export_format,
        model.ai_enabled,
        model.ai_status,
        model.ai_note,
      );
    } else if (requested_screen instanceof Login) {
      return new Model(
        requested_screen,
        redirect_to,
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        new None(),
        model.api_loading,
        model.api_error,
        model.cards,
        model.links,
        model.spaces,
        model.review_items,
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        model.capture_error,
        model.export_format,
        model.ai_enabled,
        model.ai_status,
        model.ai_note,
      );
    } else if (requested_screen instanceof Signup) {
      return new Model(
        requested_screen,
        redirect_to,
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        new None(),
        model.api_loading,
        model.api_error,
        model.cards,
        model.links,
        model.spaces,
        model.review_items,
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        model.capture_error,
        model.export_format,
        model.ai_enabled,
        model.ai_status,
        model.ai_note,
      );
    } else if (requested_screen instanceof NotFound) {
      return new Model(
        requested_screen,
        redirect_to,
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        new None(),
        model.api_loading,
        model.api_error,
        model.cards,
        model.links,
        model.spaces,
        model.review_items,
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        model.capture_error,
        model.export_format,
        model.ai_enabled,
        model.ai_status,
        model.ai_note,
      );
    } else {
      return new Model(
        new Login(),
        new Some(requested_screen),
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        new None(),
        model.api_loading,
        model.api_error,
        model.cards,
        model.links,
        model.spaces,
        model.review_items,
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        model.capture_error,
        model.export_format,
        model.ai_enabled,
        model.ai_status,
        model.ai_note,
      );
    }
  }
}

export function update_model(model, msg) {
  let copy = $messages.english();
  if (msg instanceof RouteChanged) {
    let path = msg[0];
    let parsed = $routes.parse(path);
    return apply_requested_route(model, parsed.screen, parsed.redirect_to);
  } else if (msg instanceof Navigate) {
    let screen = msg[0];
    return navigate(model, screen);
  } else if (msg instanceof SearchChanged) {
    let query = msg[0];
    return new Model(
      model.screen,
      model.pending_screen,
      query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof ThemeChanged) {
    let theme = msg[0];
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof SkinChanged) {
    let skin = msg[0];
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof TypographyChanged) {
    let typo = msg[0];
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      typo,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof AccentChanged) {
    let accent = msg[0];
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof DensityChanged) {
    let density = msg[0];
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof CycleSerendipity) {
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      next_serendipity_index(
        model.serendipity_index,
        $list.length($search.browseable_cards(model.cards)),
      ),
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof FocusTag) {
    let tag = msg[0];
    return new Model(
      new Graph(),
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      new Some(tag),
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof ClearFocus) {
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      new None(),
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof OpenSpaceLibrary) {
    let tag = msg[0];
    return new Model(
      new Home(),
      model.pending_screen,
      tag,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      new Some(tag),
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      new None(),
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof OpenSpaceGraph) {
    let tag = msg[0];
    return new Model(
      new Graph(),
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      new Some(tag),
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      new None(),
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof OpenSpaceDetail) {
    let id = msg[0];
    return navigate(model, new SpaceDetail(id));
  } else if (msg instanceof JumpToGraph) {
    let tag = msg[0];
    return new Model(
      new Graph(),
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      new Some(tag),
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      new None(),
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof AuthEmailChanged) {
    let email = msg[0];
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      email,
      model.auth_password,
      new None(),
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof AuthPasswordChanged) {
    let password = msg[0];
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      password,
      new None(),
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof SubmitLogin) {
    let $ = $auth.authenticate(
      model.auth_email,
      model.auth_password,
      copy.auth_error_blank,
      copy.auth_error_password,
    );
    if ($ instanceof Ok) {
      return new Model(
        model.screen,
        model.pending_screen,
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        new None(),
        model.api_loading,
        new None(),
        model.cards,
        model.links,
        model.spaces,
        model.review_items,
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        model.capture_error,
        model.export_format,
        model.ai_enabled,
        model.ai_status,
        model.ai_note,
      );
    } else {
      let message = $[0];
      return new Model(
        model.screen,
        model.pending_screen,
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        new Some(message),
        model.api_loading,
        model.api_error,
        model.cards,
        model.links,
        model.spaces,
        model.review_items,
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        model.capture_error,
        model.export_format,
        model.ai_enabled,
        model.ai_status,
        model.ai_note,
      );
    }
  } else if (msg instanceof SubmitSignup) {
    let $ = $auth.authenticate(
      model.auth_email,
      model.auth_password,
      copy.auth_error_blank,
      copy.auth_error_password,
    );
    if ($ instanceof Ok) {
      return new Model(
        model.screen,
        model.pending_screen,
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        new None(),
        model.api_loading,
        new None(),
        model.cards,
        model.links,
        model.spaces,
        model.review_items,
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        model.capture_error,
        model.export_format,
        model.ai_enabled,
        model.ai_status,
        model.ai_note,
      );
    } else {
      let message = $[0];
      return new Model(
        model.screen,
        model.pending_screen,
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        new Some(message),
        model.api_loading,
        model.api_error,
        model.cards,
        model.links,
        model.spaces,
        model.review_items,
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        model.capture_error,
        model.export_format,
        model.ai_enabled,
        model.ai_status,
        model.ai_note,
      );
    }
  } else if (msg instanceof Logout) {
    return new Model(
      new Landing(),
      new None(),
      "",
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      new None(),
      false,
      "",
      "",
      "",
      new None(),
      model.api_loading,
      new None(),
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      new None(),
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof RunCardAction) {
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      new None(),
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof ReviewApply) {
    let $ = $review_queue.current(model.review_items);
    if ($ instanceof Some) {
      return new Model(
        model.screen,
        model.pending_screen,
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        model.auth_error,
        model.api_loading,
        new None(),
        model.cards,
        model.links,
        model.spaces,
        model.review_items,
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        model.capture_error,
        model.export_format,
        model.ai_enabled,
        model.ai_status,
        model.ai_note,
      );
    } else {
      return model;
    }
  } else if (msg instanceof ReviewDismiss) {
    let $ = $review_queue.current(model.review_items);
    if ($ instanceof Some) {
      return new Model(
        model.screen,
        model.pending_screen,
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        model.auth_error,
        model.api_loading,
        new None(),
        model.cards,
        model.links,
        model.spaces,
        model.review_items,
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        model.capture_error,
        model.export_format,
        model.ai_enabled,
        model.ai_status,
        model.ai_note,
      );
    } else {
      return model;
    }
  } else if (msg instanceof ReviewProposedChanged) {
    let value = msg[0];
    let $ = $review_queue.current(model.review_items);
    if ($ instanceof Some) {
      let item = $[0];
      return new Model(
        model.screen,
        model.pending_screen,
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        model.auth_error,
        model.api_loading,
        model.api_error,
        model.cards,
        model.links,
        model.spaces,
        $review_queue.update_proposed_value(model.review_items, item.id, value),
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        model.capture_error,
        model.export_format,
        model.ai_enabled,
        model.ai_status,
        model.ai_note,
      );
    } else {
      return model;
    }
  } else if (msg instanceof ReviewReset) {
    let $ = $review_queue.current(model.review_items);
    if ($ instanceof Some) {
      let item = $[0];
      return new Model(
        model.screen,
        model.pending_screen,
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        model.auth_error,
        model.api_loading,
        model.api_error,
        model.cards,
        model.links,
        model.spaces,
        $review_queue.update_proposed_value(
          model.review_items,
          item.id,
          item.current_value,
        ),
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        model.capture_error,
        model.export_format,
        model.ai_enabled,
        model.ai_status,
        model.ai_note,
      );
    } else {
      return model;
    }
  } else if (msg instanceof GraphMinWeightChanged) {
    let weight = msg[0];
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof GraphRendererChanged) {
    let renderer = msg[0];
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof SelectGraphCard) {
    let id = msg[0];
    let $ = card_by_id($search.browseable_cards(model.cards), id);
    if ($ instanceof Some) {
      let card = $[0];
      return new Model(
        model.screen,
        model.pending_screen,
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        new Some($search.primary_tag(card)),
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        model.auth_error,
        model.api_loading,
        model.api_error,
        model.cards,
        model.links,
        model.spaces,
        model.review_items,
        model.graph_min_weight,
        model.graph_renderer,
        new Some(id),
        model.capture_draft,
        model.capture_error,
        model.export_format,
        model.ai_enabled,
        model.ai_status,
        model.ai_note,
      );
    } else {
      return model;
    }
  } else if (msg instanceof CaptureTitleChanged) {
    let title = msg[0];
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      (() => {
        let _record = model.capture_draft;
        return new $cards.CaptureDraft(
          title,
          _record.source,
          _record.blurb,
          _record.tags,
          _record.card_type,
        );
      })(),
      new None(),
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof CaptureSourceChanged) {
    let source = msg[0];
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      (() => {
        let _record = model.capture_draft;
        return new $cards.CaptureDraft(
          _record.title,
          source,
          _record.blurb,
          _record.tags,
          _record.card_type,
        );
      })(),
      new None(),
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof CaptureBlurbChanged) {
    let blurb = msg[0];
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      (() => {
        let _record = model.capture_draft;
        return new $cards.CaptureDraft(
          _record.title,
          _record.source,
          blurb,
          _record.tags,
          _record.card_type,
        );
      })(),
      new None(),
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof CaptureTagsChanged) {
    let tags = msg[0];
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      (() => {
        let _record = model.capture_draft;
        return new $cards.CaptureDraft(
          _record.title,
          _record.source,
          _record.blurb,
          tags,
          _record.card_type,
        );
      })(),
      new None(),
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof CaptureTypeChanged) {
    let card_type = msg[0];
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      (() => {
        let _record = model.capture_draft;
        return new $cards.CaptureDraft(
          _record.title,
          _record.source,
          _record.blurb,
          _record.tags,
          card_type,
        );
      })(),
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof SaveCapture) {
    let $ = $cards.prepare(model.cards, model.capture_draft);
    if ($ instanceof Ok) {
      return new Model(
        model.screen,
        model.pending_screen,
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        model.auth_error,
        model.api_loading,
        new None(),
        model.cards,
        model.links,
        model.spaces,
        model.review_items,
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        new None(),
        model.export_format,
        model.ai_enabled,
        model.ai_status,
        model.ai_note,
      );
    } else {
      let message = $[0];
      return new Model(
        model.screen,
        model.pending_screen,
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        model.auth_error,
        model.api_loading,
        model.api_error,
        model.cards,
        model.links,
        model.spaces,
        model.review_items,
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        new Some(message),
        model.export_format,
        model.ai_enabled,
        model.ai_status,
        model.ai_note,
      );
    }
  } else if (msg instanceof ExportFormatChanged) {
    let format = msg[0];
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof AiPreferenceLoaded) {
    let enabled = msg[0];
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      enabled,
      ai_status_for_enabled(enabled),
      new None(),
    );
  } else if (msg instanceof ToggleAiEnabled) {
    let enabled = !model.ai_enabled;
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      enabled,
      ai_status_for_enabled(enabled),
      new None(),
    );
  } else if (msg instanceof AnalyzeCaptureWithAi) {
    let $ = model.ai_enabled;
    if ($) {
      return new Model(
        model.screen,
        model.pending_screen,
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        model.auth_error,
        model.api_loading,
        model.api_error,
        model.cards,
        model.links,
        model.spaces,
        model.review_items,
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        new None(),
        model.export_format,
        model.ai_enabled,
        new $ai.AiAnalyzing(),
        new None(),
      );
    } else {
      return new Model(
        model.screen,
        model.pending_screen,
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        model.auth_error,
        model.api_loading,
        model.api_error,
        model.cards,
        model.links,
        model.spaces,
        model.review_items,
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        new Some(copy.ai_disabled_notice),
        model.export_format,
        model.ai_enabled,
        model.ai_status,
        model.ai_note,
      );
    }
  } else if (msg instanceof CaptureAiFinished) {
    let suggestion = msg[0];
    let $ = model.capture_draft;
    let title;
    let source;
    let blurb;
    let tags;
    title = $.title;
    source = $.source;
    blurb = $.blurb;
    tags = $.tags;
    let _block;
    let $1 = string_is_blank(title);
    if ($1) {
      _block = suggestion.title;
    } else {
      _block = title;
    }
    let next_title = _block;
    let _block$1;
    let $2 = string_is_blank(blurb);
    if ($2) {
      _block$1 = suggestion.blurb;
    } else {
      _block$1 = blurb;
    }
    let next_blurb = _block$1;
    let _block$2;
    let $3 = string_is_blank(tags);
    if ($3) {
      _block$2 = suggestion.tags;
    } else {
      _block$2 = tags;
    }
    let next_tags = _block$2;
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      new $cards.CaptureDraft(
        next_title,
        source,
        next_blurb,
        next_tags,
        suggestion.card_type,
      ),
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      new $ai.AiReady(),
      new Some(
        ((((((copy.ai_note_label + ": ") + suggestion.note) + " ") + copy.review_confidence_label) + " ") + $int.to_string(
          suggestion.confidence,
        )) + "%",
      ),
    );
  } else if (msg instanceof CaptureAiFailed) {
    let message = msg[0];
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      new $ai.AiError(message),
      new None(),
    );
  } else if (msg instanceof RewriteReviewWithAi) {
    let $ = model.ai_enabled;
    if ($) {
      return new Model(
        model.screen,
        model.pending_screen,
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        model.auth_error,
        model.api_loading,
        model.api_error,
        model.cards,
        model.links,
        model.spaces,
        model.review_items,
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        model.capture_error,
        model.export_format,
        model.ai_enabled,
        new $ai.AiAnalyzing(),
        new None(),
      );
    } else {
      return new Model(
        model.screen,
        model.pending_screen,
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        model.auth_error,
        model.api_loading,
        model.api_error,
        model.cards,
        model.links,
        model.spaces,
        model.review_items,
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        model.capture_error,
        model.export_format,
        model.ai_enabled,
        new $ai.AiError(copy.ai_disabled_notice),
        model.ai_note,
      );
    }
  } else if (msg instanceof ReviewAiFinished) {
    let suggestion = msg[0];
    let $ = $review_queue.current(model.review_items);
    if ($ instanceof Some) {
      let item = $[0];
      return new Model(
        model.screen,
        model.pending_screen,
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        model.auth_error,
        model.api_loading,
        model.api_error,
        model.cards,
        model.links,
        model.spaces,
        $review_queue.replace_suggestion(
          model.review_items,
          item.id,
          suggestion.proposed_value,
          suggestion.confidence,
          suggestion.critique,
        ),
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        model.capture_error,
        model.export_format,
        model.ai_enabled,
        new $ai.AiReady(),
        new Some((copy.ai_note_label + ": ") + suggestion.critique),
      );
    } else {
      return new Model(
        model.screen,
        model.pending_screen,
        model.query,
        model.theme,
        model.skin,
        model.typography,
        model.accent,
        model.density,
        model.serendipity_index,
        model.focus_tag,
        model.signed_in,
        model.user_email,
        model.auth_email,
        model.auth_password,
        model.auth_error,
        model.api_loading,
        model.api_error,
        model.cards,
        model.links,
        model.spaces,
        model.review_items,
        model.graph_min_weight,
        model.graph_renderer,
        model.selected_graph_card_id,
        model.capture_draft,
        model.capture_error,
        model.export_format,
        model.ai_enabled,
        new $ai.AiReady(),
        model.ai_note,
      );
    }
  } else if (msg instanceof ReviewAiFailed) {
    let message = msg[0];
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      new $ai.AiError(message),
      new None(),
    );
  } else if (msg instanceof ApiBootLoaded) {
    let payload = msg[0];
    let cards;
    let links;
    let spaces;
    let review_items;
    cards = payload.cards;
    links = payload.links;
    spaces = payload.spaces;
    review_items = payload.review_items;
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      false,
      new None(),
      cards,
      links,
      spaces,
      review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof ApiBootFailed) {
    let message = msg[0];
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      false,
      new Some(message),
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof AuthSucceeded) {
    let email = msg[0];
    return complete_auth_success(model, email);
  } else if (msg instanceof AuthFailed) {
    let message = msg[0];
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      new Some(message),
      model.api_loading,
      model.api_error,
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof CapturePersisted) {
    let card = msg[0];
    return new Model(
      new Home(),
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      model.api_error,
      $cards.insert(model.cards, card),
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      $cards.new_draft(),
      new None(),
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      new None(),
    );
  } else if (msg instanceof CardActionPersisted) {
    let id = msg[0];
    let action = msg[1];
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      new None(),
      $cards.apply_action(model.cards, id, action),
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof ReviewApplied) {
    let id = msg[0];
    let $ = $review_queue.apply(model.cards, model.review_items, id);
    let next_cards;
    let next_items;
    next_cards = $[0];
    next_items = $[1];
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      new None(),
      next_cards,
      model.links,
      model.spaces,
      next_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else if (msg instanceof ReviewDismissed) {
    let id = msg[0];
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      new None(),
      model.cards,
      model.links,
      model.spaces,
      $review_queue.dismiss(model.review_items, id),
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  } else {
    let message = msg[0];
    return new Model(
      model.screen,
      model.pending_screen,
      model.query,
      model.theme,
      model.skin,
      model.typography,
      model.accent,
      model.density,
      model.serendipity_index,
      model.focus_tag,
      model.signed_in,
      model.user_email,
      model.auth_email,
      model.auth_password,
      model.auth_error,
      model.api_loading,
      new Some(message),
      model.cards,
      model.links,
      model.spaces,
      model.review_items,
      model.graph_min_weight,
      model.graph_renderer,
      model.selected_graph_card_id,
      model.capture_draft,
      model.capture_error,
      model.export_format,
      model.ai_enabled,
      model.ai_status,
      model.ai_note,
    );
  }
}

function update(model, msg) {
  let next = update_model(model, msg);
  let next_route = current_route(next);
  let _block;
  if (msg instanceof RouteChanged) {
    let path = msg[0];
    let $ = next_route !== $routes.canonical(path);
    if ($) {
      _block = $browser.sync(next_route);
    } else {
      _block = $effect.none();
    }
  } else {
    let $ = next_route !== current_route(model);
    if ($) {
      _block = $browser.sync(next_route);
    } else {
      _block = $effect.none();
    }
  }
  let route_effect = _block;
  return [
    next,
    $effect.batch(
      toList([route_effect, ai_effect(model, msg), api_effect(model, msg)]),
    ),
  ];
}

export function init_model(start_path) {
  let base = new Model(
    new Landing(),
    new None(),
    "",
    new Default(),
    new SkinDefault(),
    new Editorial(),
    new Cobalt(),
    new Cozy(),
    0,
    new None(),
    false,
    "",
    "",
    "",
    new None(),
    true,
    new None(),
    $data.cards(),
    $data.links(),
    $data.spaces(),
    $data.review_items(),
    1,
    new Constellation(),
    new None(),
    $cards.new_draft(),
    new None(),
    new $export.JsonExport(),
    false,
    new $ai.AiDisabled(),
    new None(),
  );
  let parsed = $routes.parse(start_path);
  return apply_requested_route(base, parsed.screen, parsed.redirect_to);
}

function init(start_path) {
  let model = init_model(start_path);
  return [
    model,
    $effect.batch(
      toList([
        $browser.sync(current_route(model)),
        $browser.listen((var0) => { return new RouteChanged(var0); }),
        $ai.load_enabled((var0) => { return new AiPreferenceLoaded(var0); }),
        $api.load_boot(
          (var0) => { return new ApiBootLoaded(var0); },
          (var0) => { return new ApiBootFailed(var0); },
        ),
      ]),
    ),
  ];
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", $browser.current_route());
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "byoa",
      135,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 3884,
        end: 3953,
        pattern_start: 3895,
        pattern_end: 3900
      }
    )
  }
  return undefined;
}

export function visible_cards(cards, query, focus_tag) {
  return $search.visible_cards(cards, query, focus_tag);
}

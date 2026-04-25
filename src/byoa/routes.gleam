import byoa/types.{
  type Screen, Archive, Editor, Graph, Home, Landing, Login, NotFound, Review,
  Serendipity, Settings, Signup, SpaceDetail, Spaces, Storybook, Trash,
}
import gleam/option.{type Option, None, Some}
import gleam/string

pub type ParsedRoute {
  ParsedRoute(screen: Screen, redirect_to: Option(Screen))
}

pub fn parse(input: String) -> ParsedRoute {
  let path = normalize(input)
  let #(pathname, query) = split_query(path)
  let screen = screen_from_path(pathname)
  let redirect_to = redirect_target(pathname, query)
  ParsedRoute(screen, redirect_to)
}

pub fn format(screen: Screen) -> String {
  case screen {
    Landing -> "/landing"
    Login -> "/login"
    Signup -> "/signup"
    Home -> "/"
    Archive -> "/archive"
    Spaces -> "/spaces"
    SpaceDetail(id) -> "/spaces/" <> id
    Graph -> "/graph"
    Serendipity -> "/serendipity"
    Review -> "/review"
    Settings -> "/settings"
    Trash -> "/trash"
    Editor -> "/editor"
    Storybook -> "/storybook"
    NotFound -> "/not-found"
  }
}

pub fn login_redirect_path(screen: Screen) -> String {
  "/login?redirectTo=" <> format(screen)
}

pub fn canonical(input: String) -> String {
  let parsed = parse(input)

  case parsed.screen {
    Login ->
      case parsed.redirect_to {
        Some(screen) -> login_redirect_path(screen)
        None -> "/login"
      }
    _ -> format(parsed.screen)
  }
}

fn redirect_target(pathname: String, query: String) -> Option(Screen) {
  case pathname == "/login" {
    True ->
      case query_value(query, "redirectTo") {
        Some(target) ->
          case screen_from_path(normalize(target)) {
            Home -> Some(Home)
            Archive -> Some(Archive)
            Spaces -> Some(Spaces)
            SpaceDetail(id) -> Some(SpaceDetail(id))
            Graph -> Some(Graph)
            Serendipity -> Some(Serendipity)
            Review -> Some(Review)
            Settings -> Some(Settings)
            Trash -> Some(Trash)
            Editor -> Some(Editor)
            Storybook -> Some(Storybook)
            _ -> None
          }
        None -> None
      }
    False -> None
  }
}

fn normalize(input: String) -> String {
  let without_hash = case string.starts_with(input, "#") {
    True -> string.drop_start(input, 1)
    False -> input
  }
  let base = case string.trim(without_hash) {
    "" -> "/landing"
    value -> value
  }
  let with_slash = case string.starts_with(base, "/") {
    True -> base
    False -> "/" <> base
  }

  case with_slash {
    "/index.html" -> "/landing"
    _ ->
      case string.ends_with(with_slash, "/") && with_slash != "/" {
        True -> string.drop_end(with_slash, 1)
        False -> with_slash
      }
  }
}

fn split_query(path: String) -> #(String, String) {
  case string.split_once(path, on: "?") {
    Ok(parts) -> parts
    Error(_) -> #(path, "")
  }
}

fn query_value(query: String, key: String) -> Option(String) {
  query
  |> string.split(on: "&")
  |> first_match(fn(part) {
    case string.split_once(part, on: "=") {
      Ok(#(current_key, value)) if current_key == key -> Some(value)
      _ -> None
    }
  })
}

fn screen_from_path(pathname: String) -> Screen {
  case pathname {
    "/landing" -> Landing
    "/login" -> Login
    "/signup" -> Signup
    "/" -> Home
    "/archive" -> Archive
    "/spaces" -> Spaces
    "/graph" -> Graph
    "/serendipity" -> Serendipity
    "/review" -> Review
    "/settings" -> Settings
    "/trash" -> Trash
    "/editor" -> Editor
    "/storybook" -> Storybook
    "/not-found" -> NotFound
    _ ->
      case string.starts_with(pathname, "/spaces/") {
        True -> SpaceDetail(string.drop_start(pathname, 8))
        False -> NotFound
      }
  }
}

fn first_match(items: List(a), predicate: fn(a) -> Option(b)) -> Option(b) {
  case items {
    [] -> None
    [first, ..rest] ->
      case predicate(first) {
        Some(value) -> Some(value)
        None -> first_match(rest, predicate)
      }
  }
}

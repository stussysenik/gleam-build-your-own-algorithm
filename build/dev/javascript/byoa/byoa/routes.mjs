import * as $option from "../../gleam_stdlib/gleam/option.mjs";
import { None, Some } from "../../gleam_stdlib/gleam/option.mjs";
import * as $string from "../../gleam_stdlib/gleam/string.mjs";
import * as $types from "../byoa/types.mjs";
import {
  Archive,
  Editor,
  Graph,
  Home,
  Landing,
  Login,
  NotFound,
  Review,
  Serendipity,
  Settings,
  Signup,
  SpaceDetail,
  Spaces,
  Storybook,
  Trash,
} from "../byoa/types.mjs";
import { Ok, Empty as $Empty, CustomType as $CustomType } from "../gleam.mjs";

export class ParsedRoute extends $CustomType {
  constructor(screen, redirect_to) {
    super();
    this.screen = screen;
    this.redirect_to = redirect_to;
  }
}
export const ParsedRoute$ParsedRoute = (screen, redirect_to) =>
  new ParsedRoute(screen, redirect_to);
export const ParsedRoute$isParsedRoute = (value) =>
  value instanceof ParsedRoute;
export const ParsedRoute$ParsedRoute$screen = (value) => value.screen;
export const ParsedRoute$ParsedRoute$0 = (value) => value.screen;
export const ParsedRoute$ParsedRoute$redirect_to = (value) => value.redirect_to;
export const ParsedRoute$ParsedRoute$1 = (value) => value.redirect_to;

function normalize(input) {
  let _block;
  let $ = $string.starts_with(input, "#");
  if ($) {
    _block = $string.drop_start(input, 1);
  } else {
    _block = input;
  }
  let without_hash = _block;
  let _block$1;
  let $1 = $string.trim(without_hash);
  if ($1 === "") {
    _block$1 = "/landing";
  } else {
    _block$1 = $1;
  }
  let base = _block$1;
  let _block$2;
  let $2 = $string.starts_with(base, "/");
  if ($2) {
    _block$2 = base;
  } else {
    _block$2 = "/" + base;
  }
  let with_slash = _block$2;
  if (with_slash === "/index.html") {
    return "/landing";
  } else {
    let $3 = $string.ends_with(with_slash, "/") && (with_slash !== "/");
    if ($3) {
      return $string.drop_end(with_slash, 1);
    } else {
      return with_slash;
    }
  }
}

function screen_from_path(pathname) {
  if (pathname === "/landing") {
    return new Landing();
  } else if (pathname === "/login") {
    return new Login();
  } else if (pathname === "/signup") {
    return new Signup();
  } else if (pathname === "/") {
    return new Home();
  } else if (pathname === "/archive") {
    return new Archive();
  } else if (pathname === "/spaces") {
    return new Spaces();
  } else if (pathname === "/graph") {
    return new Graph();
  } else if (pathname === "/serendipity") {
    return new Serendipity();
  } else if (pathname === "/review") {
    return new Review();
  } else if (pathname === "/settings") {
    return new Settings();
  } else if (pathname === "/trash") {
    return new Trash();
  } else if (pathname === "/editor") {
    return new Editor();
  } else if (pathname === "/storybook") {
    return new Storybook();
  } else if (pathname === "/not-found") {
    return new NotFound();
  } else {
    let $ = $string.starts_with(pathname, "/spaces/");
    if ($) {
      return new SpaceDetail($string.drop_start(pathname, 8));
    } else {
      return new NotFound();
    }
  }
}

function first_match(loop$items, loop$predicate) {
  while (true) {
    let items = loop$items;
    let predicate = loop$predicate;
    if (items instanceof $Empty) {
      return new None();
    } else {
      let first = items.head;
      let rest = items.tail;
      let $ = predicate(first);
      if ($ instanceof Some) {
        return $;
      } else {
        loop$items = rest;
        loop$predicate = predicate;
      }
    }
  }
}

function query_value(query, key) {
  let _pipe = query;
  let _pipe$1 = $string.split(_pipe, "&");
  return first_match(
    _pipe$1,
    (part) => {
      let $ = $string.split_once(part, "=");
      if ($ instanceof Ok) {
        let current_key = $[0][0];
        if (current_key === key) {
          let value = $[0][1];
          return new Some(value);
        } else {
          return new None();
        }
      } else {
        return new None();
      }
    },
  );
}

function redirect_target(pathname, query) {
  let $ = pathname === "/login";
  if ($) {
    let $1 = query_value(query, "redirectTo");
    if ($1 instanceof Some) {
      let target = $1[0];
      let $2 = screen_from_path(normalize(target));
      if ($2 instanceof Home) {
        return new Some(new Home());
      } else if ($2 instanceof Archive) {
        return new Some(new Archive());
      } else if ($2 instanceof Spaces) {
        return new Some(new Spaces());
      } else if ($2 instanceof SpaceDetail) {
        let id = $2[0];
        return new Some(new SpaceDetail(id));
      } else if ($2 instanceof Graph) {
        return new Some(new Graph());
      } else if ($2 instanceof Serendipity) {
        return new Some(new Serendipity());
      } else if ($2 instanceof Review) {
        return new Some(new Review());
      } else if ($2 instanceof Settings) {
        return new Some(new Settings());
      } else if ($2 instanceof Trash) {
        return new Some(new Trash());
      } else if ($2 instanceof Editor) {
        return new Some(new Editor());
      } else if ($2 instanceof Storybook) {
        return new Some(new Storybook());
      } else {
        return new None();
      }
    } else {
      return $1;
    }
  } else {
    return new None();
  }
}

function split_query(path) {
  let $ = $string.split_once(path, "?");
  if ($ instanceof Ok) {
    let parts = $[0];
    return parts;
  } else {
    return [path, ""];
  }
}

export function parse(input) {
  let path = normalize(input);
  let $ = split_query(path);
  let pathname;
  let query;
  pathname = $[0];
  query = $[1];
  let screen = screen_from_path(pathname);
  let redirect_to = redirect_target(pathname, query);
  return new ParsedRoute(screen, redirect_to);
}

export function format(screen) {
  if (screen instanceof Landing) {
    return "/landing";
  } else if (screen instanceof Login) {
    return "/login";
  } else if (screen instanceof Signup) {
    return "/signup";
  } else if (screen instanceof Home) {
    return "/";
  } else if (screen instanceof Archive) {
    return "/archive";
  } else if (screen instanceof Spaces) {
    return "/spaces";
  } else if (screen instanceof SpaceDetail) {
    let id = screen[0];
    return "/spaces/" + id;
  } else if (screen instanceof Graph) {
    return "/graph";
  } else if (screen instanceof Serendipity) {
    return "/serendipity";
  } else if (screen instanceof Review) {
    return "/review";
  } else if (screen instanceof Settings) {
    return "/settings";
  } else if (screen instanceof Trash) {
    return "/trash";
  } else if (screen instanceof Editor) {
    return "/editor";
  } else if (screen instanceof Storybook) {
    return "/storybook";
  } else {
    return "/not-found";
  }
}

export function login_redirect_path(screen) {
  return "/login?redirectTo=" + format(screen);
}

export function canonical(input) {
  let parsed = parse(input);
  let $ = parsed.screen;
  if ($ instanceof Login) {
    let $1 = parsed.redirect_to;
    if ($1 instanceof Some) {
      let screen = $1[0];
      return login_redirect_path(screen);
    } else {
      return "/login";
    }
  } else {
    return format(parsed.screen);
  }
}

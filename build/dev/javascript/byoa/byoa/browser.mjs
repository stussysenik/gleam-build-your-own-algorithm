import * as $effect from "../../lustre/lustre/effect.mjs";
import {
  currentRoute as current_route_internal,
  listen as register_listener,
  pushRoute as push_route,
  persistTheme as persist_theme_internal,
  loadTheme as load_theme_internal,
  persistSkin as persist_skin_internal,
  loadSkin as load_skin_internal,
  persistTypography as persist_typography_internal,
  loadTypography as load_typography_internal,
} from "./browser_ffi.mjs";

export function current_route() {
  return current_route_internal();
}

export function listen(to_message) {
  return $effect.from(
    (dispatch) => {
      return register_listener((path) => { return dispatch(to_message(path)); });
    },
  );
}

export function sync(route) {
  return $effect.from((_) => { return push_route(route); });
}

export function persist_theme(theme) {
  return persist_theme_internal(theme);
}

export function load_theme() {
  return load_theme_internal();
}

export function persist_skin(skin) {
  return persist_skin_internal(skin);
}

export function load_skin() {
  return load_skin_internal();
}

export function persist_typography(typo) {
  return persist_typography_internal(typo);
}

export function load_typography() {
  return load_typography_internal();
}

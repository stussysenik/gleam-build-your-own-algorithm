import lustre/effect

pub fn current_route() -> String {
  current_route_internal()
}

pub fn listen(to_message: fn(String) -> msg) -> effect.Effect(msg) {
  effect.from(fn(dispatch) {
    register_listener(fn(path) { dispatch(to_message(path)) })
  })
}

pub fn sync(route: String) -> effect.Effect(msg) {
  effect.from(fn(_dispatch) { push_route(route) })
}

@external(javascript, "./browser_ffi.mjs", "currentRoute")
fn current_route_internal() -> String

@external(javascript, "./browser_ffi.mjs", "listen")
fn register_listener(listener: fn(String) -> Nil) -> Nil

@external(javascript, "./browser_ffi.mjs", "pushRoute")
fn push_route(route: String) -> Nil

pub fn persist_theme(theme: String) -> Nil {
  persist_theme_internal(theme)
}

pub fn load_theme() -> String {
  load_theme_internal()
}

pub fn persist_skin(skin: String) -> Nil {
  persist_skin_internal(skin)
}

pub fn load_skin() -> String {
  load_skin_internal()
}

pub fn persist_typography(typo: String) -> Nil {
  persist_typography_internal(typo)
}

pub fn load_typography() -> String {
  load_typography_internal()
}

@external(javascript, "./browser_ffi.mjs", "persistTheme")
fn persist_theme_internal(theme: String) -> Nil

@external(javascript, "./browser_ffi.mjs", "loadTheme")
fn load_theme_internal() -> String

@external(javascript, "./browser_ffi.mjs", "persistSkin")
fn persist_skin_internal(skin: String) -> Nil

@external(javascript, "./browser_ffi.mjs", "loadSkin")
fn load_skin_internal() -> String

@external(javascript, "./browser_ffi.mjs", "persistTypography")
fn persist_typography_internal(typo: String) -> Nil

@external(javascript, "./browser_ffi.mjs", "loadTypography")
fn load_typography_internal() -> String

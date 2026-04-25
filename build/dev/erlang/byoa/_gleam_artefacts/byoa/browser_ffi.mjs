const listeners = new Set();
let attached = false;

function currentLogicalRoute() {
  const { pathname, search, hash } = window.location;
  const hasPathRoute = pathname !== "/" && pathname !== "/index.html";

  if (hasPathRoute) {
    return `${pathname}${search}`;
  }

  const route = hash.startsWith("#") ? hash.slice(1) : hash;
  return route === "" ? "/landing" : route;
}

function notify() {
  const route = currentLogicalRoute();
  listeners.forEach((listener) => listener(route));
}

export function currentRoute() {
  return currentLogicalRoute();
}

export function listen(listener) {
  listeners.add(listener);

  if (!attached) {
    attached = true;
    window.addEventListener("popstate", notify);
    window.addEventListener("hashchange", notify);
  }
}

export function pushRoute(route) {
  const current = currentLogicalRoute();

  if (current === route) {
    return;
  }

  window.history.pushState({}, "", route);
}

export function persistTheme(theme) {
  try { localStorage.setItem("byoa-theme", theme); } catch (e) {}
}

export function loadTheme() {
  try { return localStorage.getItem("byoa-theme") || "default"; } catch (e) { return "default"; }
}

export function persistSkin(skin) {
  try { localStorage.setItem("byoa-skin", skin); } catch (e) {}
}

export function loadSkin() {
  try { return localStorage.getItem("byoa-skin") || "default"; } catch (e) { return "default"; }
}

export function persistTypography(typo) {
  try { localStorage.setItem("byoa-typography", typo); } catch (e) {}
}

export function loadTypography() {
  try { return localStorage.getItem("byoa-typography") || "editorial"; } catch (e) { return "editorial"; }
}

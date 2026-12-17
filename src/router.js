// Tiny hash router. Every in-app navigation pushes a history entry with an
// index, so the phone's back button walks back through screens naturally.

let routes = [];
let onRender = () => {};

export function setRoutes(list, render) {
  routes = list;
  onRender = render;
}

export function currentPath() {
  return location.hash.replace(/^#/, '') || '/';
}

export function match(path = currentPath()) {
  for (const [pattern, view, opts] of routes) {
    const m = path.match(pattern);
    if (m) return { view, params: m.slice(1), opts: opts || {} };
  }
  return null;
}

function depth() {
  return (history.state && history.state.idx) || 0;
}

export function go(path, { replace = false } = {}) {
  if (path === currentPath() && !replace) return;
  const state = { idx: replace ? depth() : depth() + 1 };
  if (replace) history.replaceState(state, '', '#' + path);
  else history.pushState(state, '', '#' + path);
  onRender();
}

// Go back inside the app, or to a fallback screen when there is no history
// (for example when the app was opened straight on a habit page).
export function back(fallback = '/') {
  if (depth() > 0) history.back();
  else go(fallback, { replace: true });
}

export function startRouter() {
  window.addEventListener('popstate', onRender);
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#/"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    go(a.getAttribute('href').slice(1));
  });
  if (!history.state) history.replaceState({ idx: 0 }, '', location.href);
  onRender();
}

import '@fontsource-variable/bricolage-grotesque/standard.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/700.css';
import './styles/base.css';
import './styles/components.css';
import './styles/home.css';
import './styles/form.css';
import './styles/detail.css';
import './styles/stats.css';
import './styles/settings.css';

import { getState, subscribe } from './store.js';
import { todayKey } from './dates.js';
import { setRoutes, startRouter, match, currentPath } from './router.js';
import { closeModal } from './ui.js';
import { icon } from './icons.js';
import { homeView } from './views/home.js';
import { newHabitView, editHabitView } from './views/form.js';
import { detailView } from './views/detail.js';
import { statsView } from './views/stats.js';
import { settingsView } from './views/settings.js';
import { setupOffline } from './pwa.js';
import { syncSystemBars, setupBackButton } from './native.js';
import { syncReminders, setupReminderTaps } from './reminders.js';

const app = document.getElementById('app');
app.innerHTML = `<main class="shell"></main><nav class="dock" aria-label="Main"></nav>`;
const shell = app.querySelector('.shell');
const dock = app.querySelector('.dock');

setRoutes(
  [
    [/^\/$/, homeView, { dock: 'home' }],
    [/^\/stats$/, statsView, { dock: 'stats' }],
    [/^\/new$/, newHabitView, { form: true }],
    [/^\/habit\/([\w-]+)$/, detailView],
    [/^\/habit\/([\w-]+)\/edit$/, editHabitView, { form: true }],
    [/^\/settings$/, settingsView, { dock: 'settings' }],
  ],
  render,
);

let lastPath = null;

function render() {
  closeModal();
  const path = currentPath();
  const found = match(path) || match('/');
  const samePath = path === lastPath;
  const scroll = window.scrollY;

  shell.innerHTML = '<div class="view"></div>';
  const view = shell.firstElementChild;
  if (samePath) view.style.animation = 'none';
  found.view(view, ...found.params);

  renderDock(found.opts.dock);
  if (samePath) window.scrollTo(0, scroll);
  else window.scrollTo(0, 0);
  lastPath = path;
}

function renderDock(active) {
  if (!active) {
    dock.hidden = true;
    return;
  }
  dock.hidden = false;
  const link = (id, href, ic, text) =>
    `<a href="${href}" class="${active === id ? 'on' : ''}" aria-label="${text}">${icon(ic, { size: 22 })}<span>${text}</span></a>`;
  dock.innerHTML = `
    ${link('home', '#/', 'today', 'Today')}
    ${link('stats', '#/stats', 'chart', 'Stats')}
    <a href="#/new" class="add" aria-label="Add a habit">${icon('plus', { size: 30, stroke: 3 })}</a>
    ${link('settings', '#/settings', 'gear', 'Setup')}`;
}

// Theme: follow the phone unless the user picked one.
const media = window.matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  const pref = getState().settings.theme;
  const dark = pref === 'dark' || (pref === 'auto' && media.matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.querySelector('meta[name="theme-color"]').content = dark ? '#13120f' : '#f3eee3';
  syncSystemBars(dark);
}
media.addEventListener('change', applyTheme);
applyTheme();

// Re-render when data changes (but not while the user is typing in a form).
subscribe(() => {
  applyTheme();
  syncReminders();
  if (!match()?.opts.form) render();
});

// Roll over to the new day at midnight, or when the app comes back to the front.
let day = todayKey();
function checkDay() {
  if (todayKey() === day) return;
  day = todayKey();
  syncReminders();
  if (!match()?.opts.form) render();
}
setInterval(checkDay, 30000);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') checkDay();
});

startRouter();
setupOffline();
setupBackButton(closeModal);
setupReminderTaps();
syncReminders();

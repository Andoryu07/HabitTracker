import { getState, activeHabits, toggleDone, setMark, SKIP } from '../store.js';
import { todayKey, addDays, startOfWeek, weekday, dayName, formatDay, fromKey } from '../dates.js';
import { dayStatus, dayProgress, currentStreak, tally, pct } from '../stats.js';
import { icon } from '../icons.js';
import { esc, toast } from '../ui.js';

// The day being looked at. Resets to today whenever the date rolls over.
let selected = null;
let selectedFor = null;
let popId = null;

function weekStripHtml(habits, today, weekStart) {
  const ws = startOfWeek(selected, weekStart);
  const cells = [];
  for (let i = 0; i < 7; i++) {
    const k = addDays(ws, i);
    const future = k > today;
    const p = future ? { rate: null } : dayProgress(habits, k, today);
    const full = p.rate === 1;
    cells.push(`
      <button class="wd ${k === selected ? 'on' : ''} ${k === today ? 'today' : ''}" data-day="${k}" ${future ? 'disabled' : ''}
        aria-label="${esc(formatDay(k, { weekday: 'long', day: 'numeric', month: 'long' }))}">
        <small>${esc(dayName(weekday(k), 'narrow'))}</small>
        <b class="mono">${fromKey(k).getDate()}</b>
        <span class="ring ${full ? 'full' : ''}" style="--p:${p.rate ?? 0}">${full ? icon('check', { size: 12, stroke: 3.5 }) : ''}</span>
      </button>`);
  }
  const canNext = addDays(ws, 7) <= today;
  return `
    <button class="wk-nav" data-week="-1" aria-label="Previous week">${icon('back', { size: 20 })}</button>
    <div class="wk-days">${cells.join('')}</div>
    <button class="wk-nav" data-week="1" aria-label="Next week" ${canNext ? '' : 'disabled'}>${icon('next', { size: 20 })}</button>`;
}

function dotsHtml(h, today, weekStart) {
  const ws = startOfWeek(selected, weekStart);
  let out = '';
  for (let i = 0; i < 7; i++) {
    const k = addDays(ws, i);
    const s = dayStatus(h, k, today);
    out += `<i class="dot ${s} ${k === selected ? 'sel' : ''}"></i>`;
  }
  return `<span class="dots" aria-hidden="true">${out}</span>`;
}

function cardHtml(h, i, today, weekStart) {
  const s = dayStatus(h, selected, today);
  const streak = currentStreak(h, today);
  const rate = tally(h, addDays(today, -29), today, today).rate;
  const off = s === 'off';
  const tickCls = s === 'done' ? 'on' : s === 'skip' ? 'skip' : '';
  const tickIcon = s === 'skip' ? icon('skip', { size: 26, stroke: 2.6 }) : icon('check', { size: 30, stroke: 3.2 });
  return `
    <div class="drill box accent-shadow ${off ? 'off hatch' : ''} ${s} ${popId === h.id ? 'pop' : ''}" style="--accent:${esc(h.color)};--i:${i}" data-id="${esc(h.id)}">
      <a class="drill-main" href="#/habit/${esc(h.id)}">
        <span class="badge">${icon(h.icon, { size: 28 })}</span>
        <span class="drill-text">
          <h3>${esc(h.name)}</h3>
          <span class="drill-meta">
            <span class="meta">${icon('flame', { size: 14 })}<b class="mono">${streak}</b></span>
            <span class="meta">${icon('target', { size: 14 })}<b class="mono">${pct(rate)}</b></span>
            ${dotsHtml(h, today, weekStart)}
          </span>
        </span>
      </a>
      ${
        off
          ? `<span class="off-tag stamp">Day off</span>`
          : `<button class="tick ${tickCls}" data-tick aria-pressed="${s === 'done'}" aria-label="${s === 'done' ? 'Untick' : 'Tick'} ${esc(h.name)}">${tickIcon}</button>`
      }
    </div>`;
}

export function homeView(root) {
  const { settings } = getState();
  const habits = activeHabits();
  const today = todayKey();
  if (!selected || selectedFor !== today || selected > today) {
    selected = today;
    selectedFor = today;
  }
  const isToday = selected === today;
  const weekStart = settings.weekStart;

  const due = [];
  const off = [];
  for (const h of habits) {
    const s = dayStatus(h, selected, today);
    if (s === 'off') off.push(h);
    else if (s !== 'before') due.push(h);
  }
  const p = dayProgress(habits, selected, today);
  const allClear = p.due > 0 && p.done === p.due;
  const bestRun = habits.reduce((m, h) => Math.max(m, currentStreak(h, today)), 0);

  root.innerHTML = `
    <header class="hq-head">
      <div class="hq-logo" aria-label="Good HQ">
        <span class="good">GOOD</span><span class="hq">HQ</span>
      </div>
      <p class="label">Daily drill · ${esc(formatDay(today))}</p>
    </header>

    ${
      habits.length
        ? `
      <nav class="week box" aria-label="Pick a day">${weekStripHtml(habits, today, weekStart)}</nav>

      <section class="score box" aria-label="Progress">
        <div class="score-main">
          <span class="label">${isToday ? 'Ticked today' : `Ticked · ${esc(formatDay(selected))}`}</span>
          <b class="mono">${p.done}<u>/${p.due}</u></b>
          ${allClear ? '<span class="stamp score-stamp">All clear</span>' : ''}
        </div>
        <div class="score-side">
          <div><span class="label">Day</span><b class="mono">${pct(p.rate)}</b></div>
          <div><span class="label">Top streak</span><b class="mono">${bestRun}</b></div>
        </div>
        <div class="score-bar"><div class="bar ${p.rate === 1 ? 'full' : ''}"><i style="--p:${p.rate ?? 0}"></i></div></div>
      </section>

      ${
        isToday
          ? ''
          : `<button class="btn ghost wide back-today" data-today>${icon('today', { size: 20 })} Back to today</button>`
      }

      <div class="section-head"><span class="label">Due · ${String(due.length).padStart(2, '0')}</span></div>
      ${
        due.length
          ? `<div class="drills">${due.map((h, i) => cardHtml(h, i, today, weekStart)).join('')}</div>`
          : `<p class="rest-note">Nothing scheduled for this day. Rest up.</p>`
      }

      ${
        off.length
          ? `
        <div class="section-head"><span class="label">Day off · not counted · ${String(off.length).padStart(2, '0')}</span></div>
        <div class="drills">${off.map((h, i) => cardHtml(h, i, today, weekStart)).join('')}</div>`
          : ''
      }
      <p class="hint label">Tap to tick · hold to skip a day without breaking the streak</p>`
        : `
      <section class="empty box hatch">
        <span class="stamp">Board empty</span>
        <h2>No habits on the board yet.</h2>
        <p>Add something you want to do regularly, pick the days it counts on, and tick it off each day.</p>
        <a class="btn primary" href="#/new">${icon('plus')} Add a habit</a>
      </section>`
    }`;

  popId = null;

  root.querySelectorAll('[data-day]').forEach((b) => {
    b.onclick = () => {
      selected = b.dataset.day;
      homeView(root);
    };
  });
  root.querySelectorAll('[data-week]').forEach((b) => {
    b.onclick = () => {
      let k = addDays(selected, Number(b.dataset.week) * 7);
      if (k > today) k = today;
      selected = k;
      homeView(root);
    };
  });
  const backBtn = root.querySelector('[data-today]');
  if (backBtn) {
    backBtn.onclick = () => {
      selected = today;
      homeView(root);
    };
  }

  root.querySelectorAll('[data-tick]').forEach((btn) => {
    const id = btn.closest('[data-id]').dataset.id;
    let timer = null;
    let held = false;
    const cancel = () => clearTimeout(timer);
    btn.addEventListener('pointerdown', () => {
      held = false;
      timer = setTimeout(() => {
        held = true;
        const h = activeHabits().find((x) => x.id === id);
        const skipped = h && h.log[selected] === SKIP;
        popId = id;
        setMark(id, selected, skipped ? 0 : SKIP);
        if (navigator.vibrate) navigator.vibrate(20);
        toast(skipped ? 'Skip removed' : 'Skipped · this day is not counted');
      }, 550);
    });
    btn.addEventListener('pointerup', cancel);
    btn.addEventListener('pointerleave', cancel);
    btn.addEventListener('pointercancel', cancel);
    btn.addEventListener('contextmenu', (e) => e.preventDefault());
    btn.addEventListener('click', () => {
      if (held) return;
      popId = id;
      const on = toggleDone(id, selected);
      if (on && navigator.vibrate) navigator.vibrate(12);
      const after = dayProgress(activeHabits(), selected, today);
      if (on && after.due > 0 && after.done === after.due) toast('All clear! Every habit ticked.');
    });
  });
}

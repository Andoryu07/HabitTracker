import { getState, activeHabits } from '../store.js';
import {
  todayKey,
  addDays,
  startOfWeek,
  startOfMonth,
  addMonths,
  daysInMonth,
  eachDay,
  weekday,
  dayName,
  formatDay,
  monthTitle,
  fromKey,
} from '../dates.js';
import {
  combinedTally,
  currentStreak,
  dayProgress,
  dayStatus,
  firstStart,
  perfectDays,
  tally,
  weeklyRates,
  pct,
} from '../stats.js';
import { scheduleText } from '../schedule.js';
import { icon } from '../icons.js';
import { esc } from '../ui.js';

const RANGES = [
  ['week', 'Week'],
  ['month', 'Month'],
  ['year', 'Year'],
  ['all', 'All time'],
];

// Chosen range and how many periods back from the current one (0 = now).
let range = 'week';
let offset = 0;
let slide = '';

function periodOf(today, weekStart, first) {
  if (range === 'week') {
    const from = addDays(startOfWeek(today, weekStart), 7 * offset);
    return { from, to: addDays(from, 6) };
  }
  if (range === 'month') {
    const from = addMonths(startOfMonth(today), offset);
    return { from, to: addDays(from, daysInMonth(from) - 1) };
  }
  if (range === 'year') {
    const y = Number(today.slice(0, 4)) + offset;
    return { from: `${y}-01-01`, to: `${y}-12-31` };
  }
  return { from: first, to: today };
}

const short = (k) => formatDay(k, { day: 'numeric', month: 'short' });

function periodTitle({ from, to }) {
  if (range === 'week') return `${short(from)} – ${short(to)}`;
  if (range === 'month') return monthTitle(from);
  if (range === 'year') return from.slice(0, 4);
  return 'All time';
}

function periodSub() {
  if (offset === 0) return `This ${range}`;
  if (offset === -1) return `Last ${range}`;
  return `${-offset} ${range}s ago`;
}

// ---------- Grids ----------

function habitHead(h, rate) {
  return `
    <span class="mx-name">
      <span class="mx-badge">${icon(h.icon, { size: 14, stroke: 2.4 })}</span>
      <b>${esc(h.name)}</b>
      <span class="mx-rate mono">${pct(rate)}</span>
    </span>`;
}

function heatCell(p, k, today, extra = '') {
  if (k > today) return `<i class="mx-c future ${extra}"></i>`;
  if (!p.due) return `<i class="mx-c none ${extra}" title="${esc(short(k))}: nothing due"></i>`;
  return `<i class="mx-c heat ${p.done === 0 ? 'zero' : ''} ${extra}" style="--p:${p.rate}" title="${esc(short(k))}: ${p.done}/${p.due}"></i>`;
}

// Week and month: one row of day cells per habit, plus a row for all habits.
function dayGridHtml(habits, from, to, today) {
  const days = [];
  eachDay(from, to, (k, wd) => days.push({ k, wd }));
  const dense = days.length > 7;
  const n = days.length;
  const head = days
    .map(({ k, wd }) => {
      const d = fromKey(k).getDate();
      const cls = k === today ? 'today' : '';
      if (!dense) return `<span class="mx-h ${cls}"><small>${esc(dayName(wd, 'narrow'))}</small>${d}</span>`;
      return `<span class="mx-h ${cls}">${d === 1 || d % 7 === 1 || k === today ? d : ''}</span>`;
    })
    .join('');

  const rows = habits
    .map((h) => {
      const t = tally(h, from, to, today);
      const cells = days.map(({ k }) => `<i class="mx-c ${dayStatus(h, k, today)}" title="${esc(short(k))}"></i>`).join('');
      return `
      <a class="mx-row" href="#/habit/${esc(h.id)}" style="--accent:${esc(h.color)}">
        ${habitHead(h, t.rate)}
        <span class="mx-cells">${cells}</span>
      </a>`;
    })
    .join('');

  const total = days.map(({ k }) => heatCell(dayProgress(habits, k, today), k, today)).join('');

  return `
    <section class="mx box ${dense ? 'dense' : ''}" style="--n:${n}">
      <div class="mx-cells mx-head">${head}</div>
      ${rows}
      <div class="mx-row mx-total">
        <span class="mx-name"><b>All habits · daily</b></span>
        <span class="mx-cells">${total}</span>
      </div>
      ${legendHtml()}
    </section>`;
}

// Year: each habit as 12 month cells, plus a day-by-day heatmap for all habits.
function yearGridHtml(habits, from, to, today, weekStart) {
  const months = Array.from({ length: 12 }, (_, i) => {
    const m = addMonths(from, i);
    return { from: m, to: addDays(m, daysInMonth(m) - 1) };
  });
  const head = months
    .map((m) => `<span class="mx-h">${esc(fromKey(m.from).toLocaleDateString(undefined, { month: 'narrow' }))}</span>`)
    .join('');

  const monthCell = (t, m) => {
    if (m.from > today) return '<i class="mx-c future"></i>';
    if (!t.due) return '<i class="mx-c none"></i>';
    return `<i class="mx-c heat own ${t.done === 0 ? 'zero' : ''}" style="--p:${t.rate}" title="${esc(monthTitle(m.from))}: ${pct(t.rate)}"><em>${Math.round(t.rate * 100)}</em></i>`;
  };

  const rows = habits
    .map((h) => {
      const t = tally(h, from, to, today);
      const cells = months.map((m) => monthCell(tally(h, m.from, m.to, today), m)).join('');
      return `
      <a class="mx-row" href="#/habit/${esc(h.id)}" style="--accent:${esc(h.color)}">
        ${habitHead(h, t.rate)}
        <span class="mx-cells">${cells}</span>
      </a>`;
    })
    .join('');

  const lead = (weekday(from) - weekStart + 7) % 7;
  const cells = [];
  for (let i = 0; i < lead; i++) cells.push('<i class="hm-pad"></i>');
  eachDay(from, to, (k) => cells.push(heatCell(dayProgress(habits, k, today), k, today)));

  return `
    <section class="mx box months" style="--n:12">
      <div class="mx-cells mx-head">${head}</div>
      ${rows}
      <div class="mx-row mx-total">
        <span class="mx-name"><b>All habits · every day of ${esc(from.slice(0, 4))}</b></span>
        <span class="hm">${cells.join('')}</span>
      </div>
      ${legendHtml(true)}
    </section>`;
}

function legendHtml(year = false) {
  return `
    <div class="cal-legend label">
      ${year ? '' : '<span><i class="lg done"></i>Done</span><span><i class="lg missed"></i>Missed</span><span><i class="lg skip"></i>Skipped</span><span><i class="lg off"></i>Off</span>'}
      <span><i class="lg heat-lo"></i>Few</span><span><i class="lg heat-hi"></i>All ticked</span>
    </div>`;
}

// ---------- View ----------

export function statsView(root) {
  const { weekStart } = getState().settings;
  const habits = activeHabits();
  const today = todayKey();

  if (!habits.length) {
    root.innerHTML = `
      <header class="page-head"><span class="label">The numbers</span><h1>Stats</h1></header>
      <section class="empty box hatch">
        <span class="stamp">No data</span>
        <h2>Nothing to count yet.</h2>
        <p>Add a habit and tick it off for a few days. Your success rates show up here.</p>
        <a class="btn primary" href="#/new">${icon('plus')} Add a habit</a>
      </section>`;
    return;
  }

  const first = firstStart(habits, today);
  const p = periodOf(today, weekStart, first);
  const canPrev = range !== 'all' && p.from > first;
  const canNext = range !== 'all' && offset < 0;
  const end = p.to > today ? today : p.to;
  const total = combinedTally(habits, p.from, p.to, today);
  const perHabit = habits
    .map((h) => ({ h, t: tally(h, p.from, p.to, today), streak: currentStreak(h, today) }))
    .sort((a, b) => (b.t.rate ?? -1) - (a.t.rate ?? -1));
  const perfect = perfectDays(habits, today, p.from < first ? first : p.from, p.to);
  const topStreak = perHabit.reduce((m, x) => Math.max(m, x.streak), 0);
  const future = p.from > today;

  let grid = '';
  if (range === 'week' || range === 'month') grid = dayGridHtml(habits, p.from, p.to, today);
  else if (range === 'year') grid = yearGridHtml(habits, p.from, p.to, today, weekStart);
  else {
    const weeks = weeklyRates(habits, today, weekStart, 12);
    grid = `
      <section class="cols box">
        ${weeks
          .map(
            (w) => `
          <div class="col ${w.rate == null ? 'empty' : ''}" title="${esc(short(w.start))}: ${pct(w.rate)}">
            <i style="--p:${w.rate ?? 0}"></i>
          </div>`,
          )
          .join('')}
        <div class="cols-axis label"><span>${esc(short(weeks[0].start))}</span><span>This week</span></div>
      </section>`;
  }

  root.innerHTML = `
    <header class="page-head">
      <span class="label">The numbers</span>
      <h1>Stats</h1>
    </header>

    <div class="seg range-seg" role="tablist">
      ${RANGES.map(([v, l]) => `<button type="button" data-range="${v}" class="${range === v ? 'on' : ''}">${l}</button>`).join('')}
    </div>

    ${
      range === 'all'
        ? ''
        : `
    <nav class="period-nav box" aria-label="Change ${range}">
      <button class="icon-btn" data-step="-1" aria-label="Previous ${range}" ${canPrev ? '' : 'disabled'}>${icon('back', { size: 20 })}</button>
      <div class="period-title">
        <span class="label">${esc(periodSub())}</span>
        <b>${esc(periodTitle(p))}</b>
      </div>
      <button class="icon-btn" data-step="1" aria-label="Next ${range}" ${canNext ? '' : 'disabled'}>${icon('next', { size: 20 })}</button>
    </nav>
    <p class="swipe-hint label">Swipe left or right to change the ${range}</p>`
    }

    <div class="period ${slide}" data-period>
      <section class="big-rate box">
        <span class="label">Success rate · ${esc(short(p.from < first ? first : p.from))} – ${end === today ? 'today' : esc(short(end))}</span>
        <b class="mono">${pct(total.rate)}</b>
        <div class="bar ${total.rate === 1 ? 'full' : ''}"><i style="--p:${total.rate ?? 0}"></i></div>
        <p>${
          future || p.to < first
            ? 'No habits were being tracked yet in this period.'
            : `${total.done} of ${total.due} scheduled ticks done. Off days and skipped days are not counted.`
        }</p>
      </section>

      <section class="tiles">
        <div class="tile box"><span class="tile-ic">${icon('check', { size: 20 })}</span><b class="mono">${total.done}</b><span class="label">Ticks</span></div>
        <div class="tile box"><span class="tile-ic">${icon('star', { size: 20 })}</span><b class="mono">${perfect}</b><span class="label">Perfect days</span></div>
        <div class="tile box"><span class="tile-ic">${icon('target', { size: 20 })}</span><b class="mono">${total.missed}</b><span class="label">Missed</span></div>
        <div class="tile box"><span class="tile-ic">${icon('flame', { size: 20 })}</span><b class="mono">${topStreak}</b><span class="label">Top streak now</span></div>
      </section>

      <div class="section-head"><span class="label">${range === 'all' ? 'Last 12 weeks · all habits' : range === 'year' ? 'Month by month' : 'Day by day'}</span></div>
      ${grid}

      <div class="section-head"><span class="label">Leaderboard · ${esc(range === 'all' ? 'All time' : periodTitle(p))}</span></div>
      <section class="board">
        ${perHabit
          .map(
            ({ h, t, streak }, i) => `
          <a class="board-row box accent-shadow" href="#/habit/${esc(h.id)}" style="--accent:${esc(h.color)}">
            <span class="board-rank mono">${String(i + 1).padStart(2, '0')}</span>
            <span class="badge">${icon(h.icon, { size: 22 })}</span>
            <span class="board-main">
              <b>${esc(h.name)}</b>
              <span class="label">${esc(scheduleText(h.days, weekStart))} · ${icon('flame', { size: 11 })} ${streak}</span>
              <span class="bar ${t.rate === 1 ? 'full' : ''}"><i style="--p:${t.rate ?? 0}"></i></span>
            </span>
            <span class="board-pct mono">${pct(t.rate)}</span>
          </a>`,
          )
          .join('')}
      </section>
    </div>`;

  slide = '';

  const step = (dir) => {
    if (range === 'all') return;
    if (dir < 0 && !canPrev) return;
    if (dir > 0 && !canNext) return;
    offset += dir;
    slide = dir < 0 ? 'from-left' : 'from-right';
    statsView(root);
  };

  root.querySelectorAll('[data-range]').forEach((b) => {
    b.onclick = () => {
      if (range === b.dataset.range) return;
      range = b.dataset.range;
      offset = 0;
      statsView(root);
    };
  });
  root.querySelectorAll('[data-step]').forEach((b) => {
    b.onclick = () => step(Number(b.dataset.step));
  });

  // Swipe between periods: drag right for the previous one, left for the next.
  // The listeners live on the view root, which survives these re-renders.
  root.stepPeriod = step;
  if (!root.dataset.swipe) {
    root.dataset.swipe = '1';
    let sx = null;
    let sy = 0;
    let horizontal = null;
    const period = () => root.querySelector('[data-period]');
    root.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length !== 1 || e.target.closest('.seg')) return;
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
        horizontal = null;
      },
      { passive: true },
    );
    root.addEventListener(
      'touchmove',
      (e) => {
        if (sx == null) return;
        const dx = e.touches[0].clientX - sx;
        const dy = e.touches[0].clientY - sy;
        if (horizontal == null && Math.abs(dx) + Math.abs(dy) > 10) horizontal = Math.abs(dx) > Math.abs(dy);
        const el = period();
        if (horizontal && el) el.style.transform = `translateX(${dx * 0.35}px)`;
      },
      { passive: true },
    );
    const end = (e) => {
      if (sx == null) return;
      const t = e.changedTouches && e.changedTouches[0];
      const dx = t ? t.clientX - sx : 0;
      const el = period();
      if (el) el.style.transform = '';
      if (horizontal && Math.abs(dx) > 60) root.stepPeriod(dx > 0 ? -1 : 1);
      sx = null;
    };
    root.addEventListener('touchend', end, { passive: true });
    root.addEventListener('touchcancel', end, { passive: true });
  }
}

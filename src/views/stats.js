import { getState, activeHabits } from '../store.js';
import { todayKey, addDays, startOfWeek, startOfMonth, formatDay } from '../dates.js';
import { combinedTally, habitStats, perfectDays, weeklyRates, pct } from '../stats.js';
import { scheduleText } from '../schedule.js';
import { icon } from '../icons.js';
import { esc } from '../ui.js';

const RANGES = [
  ['week', 'Week'],
  ['month', 'Month'],
  ['30', '30 days'],
  ['all', 'All time'],
];
let range = '30';

function rangeStart(habits, today, weekStart) {
  if (range === 'week') return startOfWeek(today, weekStart);
  if (range === 'month') return startOfMonth(today);
  if (range === '30') return addDays(today, -29);
  return habits.reduce((m, h) => (h.start < m ? h.start : m), today);
}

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

  const from = rangeStart(habits, today, weekStart);
  const total = combinedTally(habits, from, today, today);
  const perHabit = habits
    .map((h) => ({ h, st: habitStats(h, today), t: combinedTally([h], from, today, today) }))
    .sort((a, b) => (b.t.rate ?? -1) - (a.t.rate ?? -1));
  const weeks = weeklyRates(habits, today, weekStart, 12);
  const perfect = perfectDays(habits, today);
  const topStreak = perHabit.reduce((m, x) => Math.max(m, x.st.streak), 0);
  const bestEver = perHabit.reduce((m, x) => Math.max(m, x.st.best), 0);
  const ticks = perHabit.reduce((m, x) => m + x.st.total, 0);

  root.innerHTML = `
    <header class="page-head">
      <span class="label">The numbers</span>
      <h1>Stats</h1>
    </header>

    <div class="seg range-seg" role="tablist">
      ${RANGES.map(([v, l]) => `<button type="button" data-range="${v}" class="${range === v ? 'on' : ''}">${l}</button>`).join('')}
    </div>

    <section class="big-rate box">
      <span class="label">Success rate · ${esc(formatDay(from, { day: 'numeric', month: 'short' }))} – today</span>
      <b class="mono">${pct(total.rate)}</b>
      <div class="bar ${total.rate === 1 ? 'full' : ''}"><i style="--p:${total.rate ?? 0}"></i></div>
      <p>${total.done} of ${total.due} scheduled ticks done. Off days and skipped days are not counted.</p>
    </section>

    <section class="tiles">
      <div class="tile box"><span class="tile-ic">${icon('flame', { size: 20 })}</span><b class="mono">${topStreak}</b><span class="label">Top streak now</span></div>
      <div class="tile box"><span class="tile-ic">${icon('trophy', { size: 20 })}</span><b class="mono">${bestEver}</b><span class="label">Best streak ever</span></div>
      <div class="tile box"><span class="tile-ic">${icon('star', { size: 20 })}</span><b class="mono">${perfect}</b><span class="label">Perfect days</span></div>
      <div class="tile box"><span class="tile-ic">${icon('check', { size: 20 })}</span><b class="mono">${ticks}</b><span class="label">Total ticks</span></div>
    </section>

    <div class="section-head"><span class="label">Last 12 weeks · all habits</span></div>
    <section class="cols box">
      ${weeks
        .map(
          (w) => `
        <div class="col ${w.rate == null ? 'empty' : ''}" title="${esc(formatDay(w.start, { day: 'numeric', month: 'short' }))}: ${pct(w.rate)}">
          <i style="--p:${w.rate ?? 0}"></i>
        </div>`,
        )
        .join('')}
      <div class="cols-axis label"><span>${esc(formatDay(weeks[0].start, { day: 'numeric', month: 'short' }))}</span><span>This week</span></div>
    </section>

    <div class="section-head"><span class="label">Leaderboard · ${esc(RANGES.find((r) => r[0] === range)[1])}</span></div>
    <section class="board">
      ${perHabit
        .map(
          ({ h, st, t }, i) => `
        <a class="board-row box accent-shadow" href="#/habit/${esc(h.id)}" style="--accent:${esc(h.color)}">
          <span class="board-rank mono">${String(i + 1).padStart(2, '0')}</span>
          <span class="badge">${icon(h.icon, { size: 22 })}</span>
          <span class="board-main">
            <b>${esc(h.name)}</b>
            <span class="label">${esc(scheduleText(h.days, weekStart))} · ${icon('flame', { size: 11 })} ${st.streak}</span>
            <span class="bar ${t.rate === 1 ? 'full' : ''}"><i style="--p:${t.rate ?? 0}"></i></span>
          </span>
          <span class="board-pct mono">${pct(t.rate)}</span>
        </a>`,
        )
        .join('')}
    </section>`;

  root.querySelectorAll('[data-range]').forEach((b) => {
    b.onclick = () => {
      range = b.dataset.range;
      statsView(root);
    };
  });
}

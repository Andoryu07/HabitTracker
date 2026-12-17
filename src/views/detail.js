import { getState, getHabit, setMark, updateHabit, deleteHabit, DONE, SKIP } from '../store.js';
import { todayKey, addDays, startOfMonth, addMonths, daysInMonth, weekday, weekOrder, dayName, formatDay, monthTitle } from '../dates.js';
import { dayStatus, habitStats, weekdayRates, weeklyRates, pct } from '../stats.js';
import { scheduleText } from '../schedule.js';
import { icon } from '../icons.js';
import { esc, toast, confirm } from '../ui.js';
import { go, back } from '../router.js';

// Month shown in the calendar, per habit, kept while moving between screens.
const shownMonth = {};

function calendarHtml(h, month, today, weekStart) {
  const first = startOfMonth(month);
  const lead = (weekday(first) - weekStart + 7) % 7;
  const n = daysInMonth(first);
  const cells = [];
  for (let i = 0; i < lead; i++) cells.push('<span class="cal-pad"></span>');
  for (let d = 0; d < n; d++) {
    const k = addDays(first, d);
    const s = dayStatus(h, k, today);
    const label = `${formatDay(k, { weekday: 'long', day: 'numeric', month: 'long' })}: ${s}`;
    cells.push(
      `<button class="cal-day ${s} ${k === today ? 'is-today' : ''}" data-k="${k}" aria-label="${esc(label)}">
        <span>${d + 1}</span>${s === 'skip' ? `<i>${icon('skip', { size: 10, stroke: 3 })}</i>` : ''}
      </button>`,
    );
  }
  const head = weekOrder(weekStart)
    .map((wd) => `<span class="cal-head ${h.days.includes(wd) ? '' : 'off'}">${esc(dayName(wd, 'narrow'))}</span>`)
    .join('');
  const canNext = addMonths(first, 1) <= today;
  const canPrev = first > startOfMonth(h.start);
  return `
    <div class="cal-top">
      <button class="icon-btn" data-month="-1" aria-label="Previous month" ${canPrev ? '' : 'disabled'}>${icon('back', { size: 20 })}</button>
      <b>${esc(monthTitle(first))}</b>
      <button class="icon-btn" data-month="1" aria-label="Next month" ${canNext ? '' : 'disabled'}>${icon('next', { size: 20 })}</button>
    </div>
    <div class="cal-grid">${head}${cells.join('')}</div>
    <div class="cal-legend label">
      <span><i class="lg done"></i>Done</span>
      <span><i class="lg missed"></i>Missed</span>
      <span><i class="lg skip"></i>Skipped</span>
      <span><i class="lg off"></i>Off day</span>
    </div>`;
}

export function detailView(root, id) {
  const h = getHabit(id);
  if (!h) {
    go('/', { replace: true });
    return;
  }
  const { weekStart } = getState().settings;
  const today = todayKey();
  const st = habitStats(h, today);
  const todayStatus = dayStatus(h, today, today);
  const month = shownMonth[id] || startOfMonth(today);
  const rows = weekdayRates(h, today);
  const weeks = weeklyRates([h], today, weekStart, 12);

  const todayStamp = {
    done: 'Ticked today',
    pending: 'Due today',
    skip: 'Skipped today',
    off: 'Day off today',
  }[todayStatus] || '';

  root.innerHTML = `
    <div class="topbar">
      <button class="icon-btn" data-back aria-label="Back">${icon('back')}</button>
      <div class="title"><span class="label">Habit file</span><b>Stats</b></div>
      <a class="icon-btn" href="#/habit/${esc(h.id)}/edit" aria-label="Edit">${icon('edit')}</a>
    </div>

    <section class="dossier box accent-shadow hatch" style="--accent:${esc(h.color)}">
      <span class="badge big">${icon(h.icon, { size: 44 })}</span>
      <div class="dossier-text">
        <span class="label">${esc(scheduleText(h.days, weekStart))}${h.reminder ? ` · Reminder ${esc(h.reminder)}` : ''}</span>
        <h1>${esc(h.name)}</h1>
      </div>
      ${todayStamp ? `<span class="stamp dossier-stamp">${todayStamp}</span>` : ''}
    </section>

    ${h.note ? `<div class="note" style="--accent:${esc(h.color)}"><span class="label">Why it matters</span><blockquote>${esc(h.note)}</blockquote></div>` : ''}

    <section class="odo" style="--accent:${esc(h.color)}" aria-label="Numbers">
      <div class="odo-cell box"><b class="mono">${st.streak}</b><span class="label">Streak</span></div>
      <div class="odo-cell box"><b class="mono">${st.best}</b><span class="label">Best</span></div>
      <div class="odo-cell box"><b class="mono">${pct(st.all.rate)}</b><span class="label">Success</span></div>
      <div class="odo-cell box"><b class="mono">${st.total}</b><span class="label">Ticks</span></div>
    </section>

    <section class="rate box" style="--accent:${esc(h.color)}">
      <div class="rate-row"><span class="label">Last 30 days</span><b class="mono">${pct(st.last30.rate)}</b></div>
      <div class="bar ${st.last30.rate === 1 ? 'full' : ''}"><i style="--p:${st.last30.rate ?? 0}"></i></div>
      <p class="rate-note">${st.last30.done} of ${st.last30.due} scheduled day${st.last30.due === 1 ? '' : 's'} ticked${st.last30.skipped ? ` · ${st.last30.skipped} skipped` : ''}.
        Since ${esc(formatDay(h.start, { day: 'numeric', month: 'short', year: 'numeric' }))}: ${st.all.done} of ${st.all.due}.</p>
    </section>

    <div class="section-head"><span class="label">Calendar · tap a day to change it</span></div>
    <section class="cal box" style="--accent:${esc(h.color)}" data-cal>${calendarHtml(h, month, today, weekStart)}</section>

    <div class="section-head"><span class="label">By weekday</span></div>
    <section class="wk-rates box" style="--accent:${esc(h.color)}">
      ${weekOrder(weekStart)
        .filter((wd) => h.days.includes(wd))
        .map((wd) => {
          const r = rows[wd];
          const rate = r.due ? r.done / r.due : null;
          return `
          <div class="wk-row">
            <span class="wk-name">${esc(dayName(wd))}</span>
            <div class="bar ${rate === 1 ? 'full' : ''}"><i style="--p:${rate ?? 0}"></i></div>
            <b class="mono">${pct(rate)}</b>
          </div>`;
        })
        .join('')}
    </section>

    <div class="section-head"><span class="label">Last 12 weeks</span></div>
    <section class="cols box" style="--accent:${esc(h.color)}">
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

    <div class="detail-actions">
      <a class="btn wide" href="#/habit/${esc(h.id)}/edit">${icon('edit', { size: 20 })} Edit habit</a>
      <button class="btn wide" data-archive>${icon(h.archived ? 'unarchive' : 'archive', { size: 20 })} ${h.archived ? 'Bring back' : 'Archive'}</button>
      <button class="btn ghost wide" data-delete>${icon('trash', { size: 20 })} Delete</button>
    </div>`;

  root.querySelector('[data-back]').onclick = () => back('/');

  const cal = root.querySelector('[data-cal]');
  cal.addEventListener('click', (e) => {
    const nav = e.target.closest('[data-month]');
    if (nav) {
      shownMonth[id] = addMonths(month, Number(nav.dataset.month));
      detailView(root, id);
      root.querySelector('[data-cal]').scrollIntoView({ block: 'nearest' });
      return;
    }
    const cell = e.target.closest('[data-k]');
    if (!cell) return;
    const k = cell.dataset.k;
    const s = dayStatus(getHabit(id), k, todayKey());
    if (s === 'future') return;
    if (s === 'off') return toast(`${dayName(weekday(k), 'long')} is a day off for this habit`);
    if (s === 'before') return toast('Before the start date. Change it in Edit.');
    // Cycle: not ticked -> done -> skipped -> not ticked
    const next = s === 'done' ? SKIP : s === 'skip' ? 0 : DONE;
    setMark(id, k, next);
    toast(next === DONE ? 'Ticked' : next === SKIP ? 'Skipped · not counted' : 'Cleared');
  });

  root.querySelector('[data-archive]').onclick = async () => {
    if (h.archived) {
      updateHabit(id, { archived: false });
      toast('Back on the board');
      return;
    }
    const ok = await confirm('Archive habit?', 'It leaves the Today screen and stops counting, but keeps its history. You can bring it back from Setup.', {
      yes: 'Archive',
    });
    if (!ok) return;
    updateHabit(id, { archived: true });
    toast('Archived');
    go('/', { replace: true });
  };

  root.querySelector('[data-delete]').onclick = async () => {
    const ok = await confirm('Delete habit?', `"${h.name}" and all of its history will be deleted. This cannot be undone.`, {
      yes: 'Delete',
      danger: true,
    });
    if (!ok) return;
    deleteHabit(id);
    toast('Habit deleted');
    go('/', { replace: true });
  };
}

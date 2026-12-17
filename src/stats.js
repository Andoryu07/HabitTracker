// Streaks and success rates. A habit only counts on the weekdays it is
// scheduled for: other days are "off" and never help or hurt the numbers.
// Skipped (excused) days are also left out. Today only counts once it is
// ticked, so an unticked today never breaks a streak or lowers the rate.
import { DONE, SKIP } from './store.js';
import { addDays, eachDay, weekday, startOfWeek } from './dates.js';

export function isScheduled(h, wd) {
  return h.days.includes(wd);
}

// done | skip | missed | pending (today, not ticked yet) | off | before | future
export function dayStatus(h, k, today) {
  if (k > today) return 'future';
  if (k < h.start) return 'before';
  if (!isScheduled(h, weekday(k))) return 'off';
  const m = h.log[k];
  if (m === DONE) return 'done';
  if (m === SKIP) return 'skip';
  return k === today ? 'pending' : 'missed';
}

function statusFast(h, k, wd, today) {
  if (!isScheduled(h, wd)) return 'off';
  const m = h.log[k];
  if (m === DONE) return 'done';
  if (m === SKIP) return 'skip';
  return k === today ? 'pending' : 'missed';
}

// Counts scheduled days that were ticked or missed in [from, to].
export function tally(h, from, to, today) {
  const a = from < h.start ? h.start : from;
  const b = to > today ? today : to;
  let done = 0;
  let missed = 0;
  let skipped = 0;
  eachDay(a, b, (k, wd) => {
    const s = statusFast(h, k, wd, today);
    if (s === 'done') done++;
    else if (s === 'missed') missed++;
    else if (s === 'skip') skipped++;
  });
  const due = done + missed;
  return { done, missed, skipped, due, rate: due ? done / due : null };
}

export function currentStreak(h, today) {
  let n = 0;
  let k = today;
  while (k >= h.start) {
    const s = dayStatus(h, k, today);
    if (s === 'done') n++;
    else if (s === 'missed') break;
    k = addDays(k, -1);
  }
  return n;
}

export function bestStreak(h, today) {
  let best = 0;
  let run = 0;
  eachDay(h.start, today, (k, wd) => {
    const s = statusFast(h, k, wd, today);
    if (s === 'done') {
      run++;
      if (run > best) best = run;
    } else if (s === 'missed') run = 0;
  });
  return best;
}

export function habitStats(h, today) {
  const all = tally(h, h.start, today, today);
  const last30 = tally(h, addDays(today, -29), today, today);
  return {
    streak: currentStreak(h, today),
    best: bestStreak(h, today),
    total: all.done,
    all,
    last30,
  };
}

// Success rate per weekday (only the weekdays the habit is scheduled on).
export function weekdayRates(h, today) {
  const rows = {};
  for (const wd of h.days) rows[wd] = { done: 0, due: 0 };
  eachDay(h.start, today, (k, wd) => {
    const s = statusFast(h, k, wd, today);
    if (s === 'done') {
      rows[wd].done++;
      rows[wd].due++;
    } else if (s === 'missed') rows[wd].due++;
  });
  return rows;
}

// How many habits are due on a day and how many of them are ticked.
export function dayProgress(habits, k, today) {
  let due = 0;
  let done = 0;
  for (const h of habits) {
    const s = dayStatus(h, k, today);
    if (s === 'done') {
      due++;
      done++;
    } else if (s === 'missed' || s === 'pending') due++;
  }
  return { due, done, rate: due ? done / due : null };
}

// Combined success rate of several habits over a range.
export function combinedTally(habits, from, to, today) {
  let done = 0;
  let due = 0;
  let missed = 0;
  let skipped = 0;
  for (const h of habits) {
    const t = tally(h, from, to, today);
    done += t.done;
    due += t.due;
    missed += t.missed;
    skipped += t.skipped;
  }
  return { done, due, missed, skipped, rate: due ? done / due : null };
}

export function firstStart(habits, today) {
  return habits.reduce((m, h) => (h.start < m ? h.start : m), today);
}

// Days where every due habit was ticked (today counts once it is complete).
// Without a range it counts from the first habit's start until today.
export function perfectDays(habits, today, from = firstStart(habits, today), to = today) {
  if (!habits.length) return 0;
  let n = 0;
  eachDay(from, to > today ? today : to, (k) => {
    const p = dayProgress(habits, k, today);
    if (p.due > 0 && p.done === p.due) n++;
  });
  return n;
}

// The last `count` weeks (oldest first), each with its combined success rate.
export function weeklyRates(habits, today, weekStart, count = 12) {
  const out = [];
  let ws = startOfWeek(today, weekStart);
  for (let i = 0; i < count; i++) {
    const t = combinedTally(habits, ws, addDays(ws, 6), today);
    out.unshift({ start: ws, ...t });
    ws = addDays(ws, -7);
  }
  return out;
}

export function pct(rate) {
  return rate == null ? '–' : `${Math.round(rate * 100)}%`;
}

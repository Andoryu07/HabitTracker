// Calendar-day helpers. Days are stored as local "YYYY-MM-DD" keys, so a tick
// always belongs to the day the user saw on their phone, whatever the timezone.
// Weekdays use the JavaScript numbering: 0 = Sunday ... 6 = Saturday.

const p2 = (n) => String(n).padStart(2, '0');

export function dayKey(d = new Date()) {
  return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
}

export function todayKey() {
  return dayKey(new Date());
}

export function isKey(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(fromKey(value).getTime());
}

export function fromKey(k) {
  const [y, m, d] = k.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(k, n) {
  const d = fromKey(k);
  d.setDate(d.getDate() + n);
  return dayKey(d);
}

export function weekday(k) {
  return fromKey(k).getDay();
}

// Whole days from a to b (positive when b is later).
export function daysBetween(a, b) {
  return Math.round((fromKey(b) - fromKey(a)) / 86400000);
}

export function startOfWeek(k, weekStart = 1) {
  const back = (weekday(k) - weekStart + 7) % 7;
  return addDays(k, -back);
}

export function startOfMonth(k) {
  return k.slice(0, 8) + '01';
}

export function addMonths(k, n) {
  const d = fromKey(startOfMonth(k));
  d.setMonth(d.getMonth() + n);
  return dayKey(d);
}

export function daysInMonth(k) {
  const d = fromKey(startOfMonth(k));
  return new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
}

// Calls fn(key, weekday) for every day from `from` to `to`, both included.
export function eachDay(from, to, fn) {
  if (from > to) return;
  const d = fromKey(from);
  let k = from;
  while (k <= to) {
    fn(k, d.getDay());
    d.setDate(d.getDate() + 1);
    k = dayKey(d);
  }
}

// The seven weekdays in display order for the chosen first day of the week.
export function weekOrder(weekStart = 1) {
  return Array.from({ length: 7 }, (_, i) => (weekStart + i) % 7);
}

const names = {};
export function dayName(wd, style = 'short') {
  const id = style + wd;
  if (!names[id]) {
    // 2023-01-01 was a Sunday.
    names[id] = new Date(2023, 0, 1 + wd).toLocaleDateString(undefined, { weekday: style });
  }
  return names[id];
}

export function formatDay(k, opts = { weekday: 'short', day: 'numeric', month: 'short' }) {
  return fromKey(k).toLocaleDateString(undefined, opts);
}

export function monthTitle(k) {
  return fromKey(k).toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
}

// Habit reminders, Android app only. Every time the data changes the app
// clears its pending notifications and books one for each scheduled day in
// the next three weeks, leaving out days that are already ticked or skipped.
import { isNative } from './native.js';
import { activeHabits } from './store.js';
import { todayKey, addDays, weekday, fromKey } from './dates.js';
import { go } from './router.js';

const DAYS_AHEAD = 21;

export function remindersSupported() {
  return isNative;
}

let plugin = null;
async function api() {
  if (!plugin) plugin = (await import('@capacitor/local-notifications')).LocalNotifications;
  return plugin;
}

// Tapping a reminder opens the app straight on the Today screen.
export async function setupReminderTaps() {
  if (!isNative) return;
  try {
    const ln = await api();
    ln.addListener('localNotificationActionPerformed', () => go('/', { replace: true }));
  } catch (err) {
    console.warn('Reminder taps unavailable', err);
  }
}

export async function askReminderPermission() {
  if (!isNative) return false;
  try {
    const ln = await api();
    let { display } = await ln.checkPermissions();
    if (display !== 'granted') ({ display } = await ln.requestPermissions());
    return display === 'granted';
  } catch {
    return false;
  }
}

let timer = null;
let running = Promise.resolve();

// Debounced: many quick ticks only reschedule once.
export function syncReminders() {
  if (!isNative) return;
  clearTimeout(timer);
  timer = setTimeout(() => {
    running = running.then(reschedule).catch((err) => console.warn('Reminders failed', err));
  }, 600);
}

async function reschedule() {
  const ln = await api();
  const pending = await ln.getPending();
  if (pending.notifications.length) {
    await ln.cancel({ notifications: pending.notifications.map((n) => ({ id: n.id })) });
  }

  const habits = activeHabits().filter((h) => h.reminder);
  if (!habits.length) return;
  const { display } = await ln.checkPermissions();
  if (display !== 'granted') return;

  const now = Date.now();
  const today = todayKey();
  const list = [];
  let id = 1;
  for (let i = 0; i < DAYS_AHEAD; i++) {
    const k = addDays(today, i);
    const wd = weekday(k);
    for (const h of habits) {
      if (k < h.start || !h.days.includes(wd) || h.log[k]) continue;
      const [hh, mm] = h.reminder.split(':').map(Number);
      const at = fromKey(k);
      at.setHours(hh, mm, 0, 0);
      if (at.getTime() <= now) continue;
      list.push({
        id: id++,
        title: h.name,
        body: 'Time to tick it off. Keep the streak alive!',
        schedule: { at, allowWhileIdle: true },
        extra: { habit: h.id },
      });
    }
  }
  // Android keeps at most a few hundred alarms per app.
  if (list.length) await ln.schedule({ notifications: list.slice(0, 400) });
}

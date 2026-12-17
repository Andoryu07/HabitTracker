import { dayName, weekOrder } from './dates.js';

// "Every day", "Weekdays", or the picked days in week order: "Mon · Wed · Fri".
export function scheduleText(days, weekStart = 1, style = 'short') {
  if (days.length === 7) return 'Every day';
  const key = [...days].sort().join();
  if (key === '1,2,3,4,5') return 'Weekdays';
  if (key === '0,6') return 'Weekends';
  return weekOrder(weekStart)
    .filter((d) => days.includes(d))
    .map((d) => dayName(d, style))
    .join(' · ');
}

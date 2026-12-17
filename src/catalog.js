// Ready-made habits to start from. Each comes with its own icon, colour and
// a suggested schedule (weekdays: 0 = Sunday ... 6 = Saturday).

export const palette = {
  lime: '#C6F432',
  tomato: '#FF6A45',
  cobalt: '#7B93FF',
  sun: '#FFCB2E',
  bubble: '#FF8FD6',
  mint: '#43E2AE',
  violet: '#B79BFF',
  sky: '#6FD0FF',
  orange: '#FFA03A',
  latte: '#E2B07E',
};

export const paletteList = Object.values(palette);

const EVERY = [0, 1, 2, 3, 4, 5, 6];
const WORKDAYS = [1, 2, 3, 4, 5];

export const templates = [
  { id: 'gym', name: 'Go to the gym', icon: 'gym', color: palette.tomato, days: [1, 3, 5] },
  { id: 'read', name: 'Read 20 pages', icon: 'read', color: palette.cobalt, days: EVERY },
  { id: 'water', name: 'Drink 2 L of water', icon: 'water', color: palette.sky, days: EVERY },
  { id: 'run', name: 'Go for a run', icon: 'run', color: palette.orange, days: [2, 4, 6] },
  { id: 'meditate', name: 'Meditate', icon: 'meditate', color: palette.violet, days: EVERY },
  { id: 'journal', name: 'Write a journal', icon: 'journal', color: palette.sun, days: EVERY },
  { id: 'sleep', name: 'In bed by 23:00', icon: 'sleep', color: palette.cobalt, days: EVERY },
  { id: 'wake', name: 'Wake up early', icon: 'sunrise', color: palette.sun, days: WORKDAYS },
  { id: 'food', name: 'Eat fruit & veg', icon: 'food', color: palette.mint, days: EVERY },
  { id: 'vitamins', name: 'Take vitamins', icon: 'pill', color: palette.bubble, days: EVERY },
  { id: 'study', name: 'Study', icon: 'study', color: palette.lime, days: WORKDAYS },
  { id: 'language', name: 'Practise a language', icon: 'language', color: palette.bubble, days: EVERY },
  { id: 'music', name: 'Practise an instrument', icon: 'music', color: palette.orange, days: EVERY },
  { id: 'floss', name: 'Floss', icon: 'tooth', color: palette.sky, days: EVERY },
  { id: 'tidy', name: 'Tidy up 10 min', icon: 'clean', color: palette.latte, days: EVERY },
  { id: 'phone', name: 'No phone in bed', icon: 'phoneoff', color: palette.tomato, days: EVERY },
  { id: 'plants', name: 'Water the plants', icon: 'plant', color: palette.mint, days: [3, 0] },
  { id: 'custom', name: 'Blank habit', icon: 'custom', color: palette.lime, days: EVERY },
];

export function getTemplate(id) {
  return templates.find((t) => t.id === id) || templates[templates.length - 1];
}

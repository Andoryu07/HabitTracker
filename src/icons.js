// Hand-drawn 24x24 stroke icons. Every icon is drawn with currentColor
// so it picks up the ink colour of whatever it is placed on.

const paths = {
  // Habit icons
  gym: '<path d="M6.5 6v12M17.5 6v12M3.5 9v6M20.5 9v6M6.5 12h11"/>',
  read: '<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5v13"/>',
  water: '<path d="M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
  meditate:
    '<circle cx="12" cy="4.8" r="2"/><path d="M12 8.5v5"/><path d="M6 11.5l6 2 6-2"/><path d="M4 18.5c2.2-2 5-3 8-3s5.8 1 8 3"/><path d="M8 20.5h8"/>',
  run: '<circle cx="14.5" cy="4.5" r="1.8"/><path d="M8 9l4-2 3 3.5 3.5 1"/><path d="M12 7l-2 6 4 3v5"/><path d="M10 13l-3 4H3.5"/>',
  journal: '<path d="M5 3.5h10.5l3 3v14H5z"/><path d="M8.5 9h7M8.5 12.5h7M8.5 16h4"/>',
  sleep: '<path d="M3 19V6.5"/><path d="M3 14h18v5"/><path d="M21 14v-2.5a3 3 0 0 0-3-3h-7V14"/><circle cx="7" cy="11" r="1.8"/>',
  food: '<path d="M12 7.5c-1.5-1-5-1.5-6.5 1.5S5 17 7.5 19.5s3.5 1 4.5.3c1 .7 2.5 2 4.5-.3S20 12 18.5 9 13.5 6.5 12 7.5z"/><path d="M12 7.5c0-2 1-3.5 3-4.5"/>',
  pill: '<path d="M10.5 3.5a4.95 4.95 0 0 1 7 7l-7 7a4.95 4.95 0 0 1-7-7z"/><path d="M7 7l7 7"/>',
  tooth:
    '<path d="M7.5 3.5c-2.5 0-4 2-4 4.5 0 3 1.5 4 2 7s1 5.5 2.5 5.5 1.5-4.5 4-4.5 2.5 4.5 4 4.5 2-2.5 2.5-5.5 2-4 2-7c0-2.5-1.5-4.5-4-4.5-2 0-3 1-4.5 1s-2.5-1-4.5-1z"/>',
  clean: '<path d="M11 3l2 5.5 5.5 2-5.5 2-2 5.5-2-5.5-5.5-2 5.5-2z"/><path d="M19 15v5M16.5 17.5h5"/>',
  study: '<path d="M2 9l10-4.5L22 9l-10 4.5z"/><path d="M6.5 11v5c3 2.5 8 2.5 11 0v-5"/><path d="M21 9.5v5"/>',
  language: '<path d="M3.5 4.5h12v9H8l-4.5 3.5z"/><path d="M18.5 9h2v9.5l-3-2.5H11v-2.5"/>',
  music: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
  sunrise: '<path d="M3 18.5h18"/><path d="M7 18.5a5 5 0 0 1 10 0"/><path d="M12 4v4M5 9.5l2 2M19 9.5l-2 2M3 14.5h1.5M19.5 14.5H21"/>',
  phoneoff: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18.5h2"/><path d="M3 3l18 18"/>',
  plant: '<path d="M12 21v-9"/><path d="M12 12c0-4-3-6.5-7.5-6.5 0 4.5 3 6.5 7.5 6.5z"/><path d="M12 14.5c0-3.5 2.5-6 6.5-6 0 4-2.5 6-6.5 6z"/><path d="M7.5 21h9"/>',
  bike: '<circle cx="5.5" cy="16.5" r="3.5"/><circle cx="18.5" cy="16.5" r="3.5"/><path d="M5.5 16.5 9 9h6.5l3 7.5M9 9l3.5 7.5H5.5M14 5.5h2.5l-1 3.5"/>',
  heart: '<path d="M12 20.5 4 12.7a4.8 4.8 0 0 1 8-5.3 4.8 4.8 0 0 1 8 5.3z"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z"/>',
  money: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9.5v.01M18 14.5v.01"/>',
  custom: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  flame:
    '<path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-2 2-2.5 4-2.5 6C10 9.5 9.5 8 9.5 6 7 8.5 5 11.5 5 15a7 7 0 0 0 7 7z"/>',
  // UI icons
  plus: '<path d="M12 5v14M5 12h14"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  next: '<path d="M9 5l7 7-7 7"/>',
  up: '<path d="M6 15l6-6 6 6"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  today:
    '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8.5 15l2.5 2.5 4.5-4.5"/>',
  chart: '<path d="M3.5 20.5h17"/><path d="M6 17v-5M10.5 17V7M15 17v-7.5M19.5 17V4.5"/>',
  gear:
    '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  trash: '<path d="M4 7h16"/><path d="M9.5 7V4h5v3"/><path d="M6 7l1 13h10l1-13"/><path d="M10 11v5M14 11v5"/>',
  check: '<path d="M4.5 12.5l5 5 10-11"/>',
  skip: '<path d="M5 5l7 7-7 7"/><path d="M13 5l7 7-7 7"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 21h4"/>',
  archive: '<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v11h14V9"/><path d="M10 13h4"/>',
  unarchive: '<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v11h14V9"/><path d="M12 18v-6M9.5 14.5 12 12l2.5 2.5"/>',
  trophy:
    '<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5"/><path d="M12 14v4M8 21h8M9.5 18h5"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5z"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  sort: '<path d="M7 4v16M3.5 7.5 7 4l3.5 3.5M17 20V4M13.5 16.5 17 20l3.5-3.5"/>',
  skull:
    '<path d="M12 3a8 8 0 0 0-5 14.2V21h10v-3.8A8 8 0 0 0 12 3z"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><path d="M10.5 21v-2.5M13.5 21v-2.5"/>',
  download: '<path d="M12 4v11M7 10.5l5 5 5-5"/><path d="M4.5 20h15"/>',
  upload: '<path d="M12 16V5M7 9.5l5-5 5 5"/><path d="M4.5 20h15"/>',
  copy:
    '<rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"/>',
};

export function icon(name, { size = 24, stroke = 2, cls = '' } = {}) {
  const body = paths[name] || paths.custom;
  return `<svg class="ic ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

// Icons the user can choose for a habit.
export const pickableIcons = [
  'custom', 'gym', 'run', 'bike', 'read', 'study', 'water', 'food',
  'meditate', 'sleep', 'sunrise', 'journal', 'pill', 'tooth', 'clean', 'plant',
  'language', 'music', 'phoneoff', 'money', 'heart', 'star', 'flame', 'target',
];

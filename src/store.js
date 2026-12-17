// All data lives on the device in localStorage. Nothing is sent anywhere.
import { todayKey, isKey } from './dates.js';

const KEY = 'goodhq:v1';

// Values stored in a habit's log, per day.
export const DONE = 1;
export const SKIP = 2; // excused: the day is not counted either way

export const ALL_DAYS = [0, 1, 2, 3, 4, 5, 6];

const defaultSettings = {
  theme: 'auto', // auto | light | dark
  weekStart: 1, // 1 = Monday, 0 = Sunday
};

function emptyState() {
  return { version: 1, settings: { ...defaultSettings }, habits: [] };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyState();
    return normalize(JSON.parse(raw));
  } catch {
    return emptyState();
  }
}

function normalizeDays(days) {
  if (!Array.isArray(days)) return [...ALL_DAYS];
  const list = [...new Set(days.map(Number).filter((d) => Number.isInteger(d) && d >= 0 && d <= 6))].sort();
  return list.length ? list : [...ALL_DAYS];
}

function normalizeLog(log) {
  const out = {};
  if (log && typeof log === 'object') {
    for (const [k, v] of Object.entries(log)) {
      if (isKey(k) && (v === DONE || v === SKIP)) out[k] = v;
    }
  }
  return out;
}

function normalizeHabit(h) {
  const today = todayKey();
  return {
    id: String(h.id || uid()),
    template: String(h.template || 'custom'),
    name: String(h.name || 'Unnamed habit').slice(0, 60),
    icon: String(h.icon || 'custom'),
    color: String(h.color || '#C6F432'),
    days: normalizeDays(h.days),
    start: isKey(h.start) ? h.start : today,
    reminder: /^\d{2}:\d{2}$/.test(h.reminder || '') ? h.reminder : '',
    note: String(h.note || '').slice(0, 300),
    archived: !!h.archived,
    createdAt: Number(h.createdAt) || Date.now(),
    log: normalizeLog(h.log),
  };
}

function normalize(data) {
  if (!data || typeof data !== 'object') return emptyState();
  const settings = { ...defaultSettings, ...(data.settings || {}) };
  settings.weekStart = settings.weekStart === 0 ? 0 : 1;
  if (!['auto', 'light', 'dark'].includes(settings.theme)) settings.theme = 'auto';
  return {
    version: 1,
    settings,
    habits: Array.isArray(data.habits) ? data.habits.map(normalizeHabit) : [],
  };
}

let state = load();
const listeners = new Set();

function commit() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Could not save data', err);
  }
  listeners.forEach((fn) => fn(state));
}

export function uid() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
}

export function getState() {
  return state;
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getHabit(id) {
  return state.habits.find((h) => h.id === id);
}

export function activeHabits() {
  return state.habits.filter((h) => !h.archived);
}

export function addHabit(data) {
  const habit = normalizeHabit({ ...data, id: uid(), createdAt: Date.now(), log: {} });
  state = { ...state, habits: [...state.habits, habit] };
  commit();
  return habit;
}

export function updateHabit(id, patch) {
  state = {
    ...state,
    habits: state.habits.map((h) => (h.id === id ? normalizeHabit({ ...h, ...patch, id }) : h)),
  };
  commit();
}

export function deleteHabit(id) {
  state = { ...state, habits: state.habits.filter((h) => h.id !== id) };
  commit();
}

// Set a day's mark: DONE, SKIP, or 0 to clear it.
export function setMark(id, day, value) {
  const h = getHabit(id);
  if (!h || day > todayKey() || day < h.start) return;
  const log = { ...h.log };
  if (value === DONE || value === SKIP) log[day] = value;
  else delete log[day];
  updateHabit(id, { log });
}

export function toggleDone(id, day) {
  const h = getHabit(id);
  if (!h) return false;
  const done = h.log[day] === DONE;
  setMark(id, day, done ? 0 : DONE);
  return !done;
}

// Move a habit up (-1) or down (+1) in the list.
export function moveHabit(id, dir) {
  const list = [...state.habits];
  const i = list.findIndex((h) => h.id === id);
  if (i < 0) return;
  // Step over archived habits so the move is visible on the Today list.
  let j = i + dir;
  while (j >= 0 && j < list.length && list[j].archived !== list[i].archived) j += dir;
  if (j < 0 || j >= list.length) return;
  [list[i], list[j]] = [list[j], list[i]];
  state = { ...state, habits: list };
  commit();
}

export function updateSettings(patch) {
  state = normalize({ ...state, settings: { ...state.settings, ...patch } });
  commit();
}

export function exportData() {
  return JSON.stringify({ app: 'good-hq', exportedAt: new Date().toISOString(), ...state }, null, 2);
}

// Replaces everything with the contents of a backup. Throws on bad input.
export function importData(text) {
  const data = JSON.parse(text);
  if (!data || !Array.isArray(data.habits)) throw new Error('This does not look like a Good HQ backup.');
  state = normalize(data);
  commit();
  return state.habits.length;
}

export function wipeAll() {
  state = emptyState();
  commit();
}

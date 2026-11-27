// Persistencia del progreso. IndexedDB es la fuente de verdad; si el navegador
// no la permite (modo privado, por ejemplo), usamos localStorage como respaldo.

const DB_NAME = 'maisonlingo';
const DB_VERSION = 1;
const STORE = 'progress';
const KEY = 'player';

export const HEART_REFILL_MS = 30 * 60 * 1000;
export const MAX_HEARTS = 5;

export function dayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function defaultState() {
  return {
    version: 1,
    name: '',
    xp: 0,
    hearts: MAX_HEARTS,
    lastHeartLoss: 0,
    dailyGoal: 10,
    daily: { date: dayKey(), xp: 0, lessons: 0 },
    history: {},
    streak: { count: 0, last: null, best: 0 },
    completed: {},
    mistakes: [],
    settings: { sound: true, autoPlay: true, rate: 0.9, dark: false },
    stats: { totalAnswers: 0, correctAnswers: 0, practiceSessions: 0, listenCorrect: 0 },
    createdAt: Date.now(),
  };
}

let dbPromise = null;

function openDB() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (!('indexedDB' in globalThis)) {
      reject(new Error('IndexedDB no disponible'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('No se pudo abrir IndexedDB'));
  }).catch((error) => {
    console.warn('[MaisonLingo] IndexedDB no disponible, usando localStorage:', error.message);
    return null;
  });
  return dbPromise;
}

function normalize(value) {
  const base = defaultState();
  const incoming = value && typeof value === 'object' ? value : {};
  return {
    ...base,
    ...incoming,
    daily: { ...base.daily, ...(incoming.daily || {}) },
    streak: { ...base.streak, ...(incoming.streak || {}) },
    settings: { ...base.settings, ...(incoming.settings || {}) },
    stats: { ...base.stats, ...(incoming.stats || {}) },
    completed: incoming.completed && typeof incoming.completed === 'object' ? incoming.completed : {},
    mistakes: Array.isArray(incoming.mistakes) ? incoming.mistakes.slice(0, 60) : [],
    history: incoming.history && typeof incoming.history === 'object' ? incoming.history : {},
  };
}

export async function loadState() {
  try {
    const db = await openDB();
    if (db) {
      const value = await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, 'readonly');
        const req = tx.objectStore(STORE).get(KEY);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
      if (value) return normalize(JSON.parse(JSON.stringify(value)));
    }
  } catch (error) {
    console.warn('[MaisonLingo] No se pudo leer IndexedDB:', error);
  }
  try {
    const raw = localStorage.getItem('maisonlingo:player');
    if (raw) return normalize(JSON.parse(raw));
  } catch (error) {
    console.warn('[MaisonLingo] No se pudo leer localStorage:', error);
  }
  return defaultState();
}

export async function saveState(state) {
  const plain = JSON.parse(JSON.stringify(state));
  try {
    const db = await openDB();
    if (db) {
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).put(plain, KEY);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    }
  } catch (error) {
    console.warn('[MaisonLingo] No se pudo escribir IndexedDB:', error);
  }
  try {
    localStorage.setItem('maisonlingo:player', JSON.stringify(plain));
  } catch (error) {
    // Almacenamiento lleno o bloqueado: la app sigue funcionando en memoria.
  }
}

export async function clearState() {
  try {
    const db = await openDB();
    if (db) {
      await new Promise((resolve) => {
        const tx = db.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).delete(KEY);
        tx.oncomplete = resolve;
        tx.onerror = resolve;
      });
    }
  } catch (error) {
    console.warn('[MaisonLingo] No se pudo borrar de IndexedDB:', error);
  }
  try {
    localStorage.removeItem('maisonlingo:player');
  } catch (error) {
    // Nada que borrar.
  }
}

// Devuelve el estado con las vidas recuperadas según el tiempo transcurrido.
export function refillHearts(state, now = Date.now()) {
  if (state.hearts >= MAX_HEARTS) {
    state.lastHeartLoss = 0;
    return false;
  }
  if (!state.lastHeartLoss) state.lastHeartLoss = now;
  const earned = Math.floor((now - state.lastHeartLoss) / HEART_REFILL_MS);
  if (earned <= 0) return false;
  state.hearts = Math.min(MAX_HEARTS, state.hearts + earned);
  state.lastHeartLoss = state.hearts >= MAX_HEARTS ? 0 : state.lastHeartLoss + earned * HEART_REFILL_MS;
  return true;
}

export function registerHeartLoss(state, now = Date.now()) {
  if (!state.lastHeartLoss) state.lastHeartLoss = now;
  state.hearts = Math.max(0, state.hearts - 1);
}

export function registerActivity(state, xpGain, isLesson, now = Date.now()) {
  const today = dayKey(new Date(now));
  if (state.daily.date !== today) {
    state.daily = { date: today, xp: 0, lessons: 0 };
  }
  state.xp += xpGain;
  state.daily.xp += xpGain;
  if (isLesson) state.daily.lessons += 1;

  state.history[today] = (state.history[today] || 0) + xpGain;
  const keys = Object.keys(state.history).sort();
  for (const key of keys.slice(0, -60)) delete state.history[key];

  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  const yKey = dayKey(yesterday);
  if (state.streak.last === today) {
    // Ya se registró actividad hoy.
  } else if (state.streak.last === yKey) {
    state.streak.count += 1;
  } else {
    state.streak.count = 1;
  }
  state.streak.last = today;
  state.streak.best = Math.max(state.streak.best, state.streak.count);
}

/**
 * Preferences storage module — the only place that knows where preferences live.
 *
 * Phase 2 backend: browser localStorage.
 * Later: the same functions can talk to FastAPI + PostgreSQL. The UI never imports
 * localStorage and never changes when the backend changes.
 *
 * All read/write calls return promises so a network backend fits the same interface.
 */

import { LANGUAGES, CATEGORIES } from "../data/content.js";

export const PREFERENCES_STORAGE_KEY = "moodreels.preferences.v1";
export const PREFERENCES_SCHEMA_VERSION = 1;

const DEFAULT_LANGUAGE = "te"; // Telugu is the first-run suggestion.
const MAX_HISTORY = 200;
const FEEDBACK_LIMIT = 500;

const LANGUAGE_CODES = LANGUAGES.map((lang) => lang.code);
const CATEGORY_IDS = CATEGORIES.map((cat) => cat.id);

export const DEFAULT_PREFERENCES = Object.freeze({
  version: PREFERENCES_SCHEMA_VERSION,
  languages: [DEFAULT_LANGUAGE],
  categories: [],
  cameraOptIn: false,
  onboarded: false,
  history: [],
  likes: [],
  favourites: [],
  dislikes: [],
  hidden: [],
  updatedAt: null,
});

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */

const isBrowser = typeof window !== "undefined";
let memoryOnly = false;

let memoryFallback = null; // used when localStorage is blocked or full
const listeners = new Set();
let storageListenerAttached = false;

function clone(value) {
  if (typeof structuredClone === "function") return structuredClone(value);
  return JSON.parse(JSON.stringify(value));
}

function uniqueKnown(values, known, limit) {
  if (!Array.isArray(values)) return [];
  const out = [];
  for (const value of values) {
    if (typeof value === "string" && known.includes(value) && !out.includes(value)) {
      out.push(value);
    }
  }
  return Number.isFinite(limit) ? out.slice(0, limit) : out;
}

/** Keep the language list in the order the product defines, not click order. */
export function sortByLanguageOrder(codes) {
  return [...codes].sort((a, b) => LANGUAGE_CODES.indexOf(a) - LANGUAGE_CODES.indexOf(b));
}

export function sortByCategoryOrder(ids) {
  return [...ids].sort((a, b) => CATEGORY_IDS.indexOf(a) - CATEGORY_IDS.indexOf(b));
}

function sanitizeIdList(values, limit) {
  if (!Array.isArray(values)) return [];
  const out = [];
  for (const value of values) {
    if (typeof value === "string" && value.length && !out.includes(value)) {
      out.push(value.slice(0, 64));
    }
  }
  return out.slice(0, limit);
}

function sanitizeHistory(entries) {
  if (!Array.isArray(entries)) return [];
  return entries
    .filter((entry) => entry && typeof entry.videoId === "string")
    .slice(0, MAX_HISTORY)
    .map((entry) => ({
      videoId: entry.videoId.slice(0, 64),
      source: ["instagram", "nasa", "original", "local"].includes(entry.source) ? entry.source : "youtube",
      language: LANGUAGE_CODES.includes(entry.language) ? entry.language : null,
      category: CATEGORY_IDS.includes(entry.category) ? entry.category : null,
      watchedSeconds: Number.isFinite(entry.watchedSeconds) ? Math.max(0, entry.watchedSeconds) : 0,
      durationSeconds: Number.isFinite(entry.durationSeconds) ? Math.max(0, entry.durationSeconds) : 0,
      watchedAt: typeof entry.watchedAt === "string" ? entry.watchedAt : new Date(0).toISOString(),
    }));
}

/** Turn any input into a valid preference object. Unknown values are dropped. */
export function normalizePreferences(raw) {
  const source = raw && typeof raw === "object" ? raw : {};

  const languages = sortByLanguageOrder(uniqueKnown(source.languages, LANGUAGE_CODES));
  const categories = sortByCategoryOrder(uniqueKnown(source.categories, CATEGORY_IDS));

  return {
    version: PREFERENCES_SCHEMA_VERSION,
    // A feed with no language cannot search, so keep the default when nothing is valid.
    languages: languages.length ? languages : [DEFAULT_LANGUAGE],
    categories,
    cameraOptIn: source.cameraOptIn === true,
    onboarded: source.onboarded === true,
    history: sanitizeHistory(source.history),
    likes: sanitizeIdList(source.likes, FEEDBACK_LIMIT),
    favourites: sanitizeIdList(source.favourites, FEEDBACK_LIMIT),
    dislikes: sanitizeIdList(source.dislikes, FEEDBACK_LIMIT),
    hidden: sanitizeIdList(source.hidden, FEEDBACK_LIMIT),
    updatedAt: typeof source.updatedAt === "string" ? source.updatedAt : null,
  };
}

/* ------------------------------------------------------------------ */
/* storage primitives                                                  */
/* ------------------------------------------------------------------ */

function readRaw() {
  if (isBrowser && !memoryOnly) {
    try {
      return window.localStorage.getItem(PREFERENCES_STORAGE_KEY);
    } catch {
      // Private mode or blocked storage: fall through to memory.
    }
  }
  return memoryFallback;
}

function writeRaw(serialized) {
  memoryFallback = serialized;
  if (isBrowser) {
    try {
      window.localStorage.setItem(PREFERENCES_STORAGE_KEY, serialized);
      memoryOnly = false;
    } catch {
      memoryOnly = true;
      // Quota or blocked storage: memory copy keeps this session working.
    }
  }
}

function notify() {
  readPreferences().then((prefs) => {
    listeners.forEach((listener) => listener(prefs));
  });
}

function attachStorageListener() {
  if (storageListenerAttached || !isBrowser) return;
  storageListenerAttached = true;
  // Keep other tabs in sync.
  window.addEventListener("storage", (event) => {
    if (event.key === PREFERENCES_STORAGE_KEY || event.key === null) {
      memoryOnly = false;
      memoryFallback = event.newValue;
      notify();
    }
  });
}

/* ------------------------------------------------------------------ */
/* public interface                                                    */
/* ------------------------------------------------------------------ */

/** Read preferences. Missing or corrupt data returns the defaults. */
export async function readPreferences() {
  const raw = readRaw();
  if (!raw) return clone(DEFAULT_PREFERENCES);
  try {
    return normalizePreferences(JSON.parse(raw));
  } catch {
    return clone(DEFAULT_PREFERENCES);
  }
}

/** Replace the whole preference object. Returns what was stored. */
export async function writePreferences(next) {
  const normalized = normalizePreferences({ ...next, updatedAt: new Date().toISOString() });
  writeRaw(JSON.stringify(normalized));
  listeners.forEach((listener) => listener(clone(normalized)));
  return normalized;
}

/** Merge a partial change into the stored preferences. */
export async function updatePreferences(patch) {
  const current = await readPreferences();
  const partial = typeof patch === "function" ? patch(current) : patch;
  return writePreferences({ ...current, ...partial });
}

/** Remove saved preferences. The next read returns the defaults. */
export async function clearPreferences() {
  memoryFallback = null;
  if (isBrowser) {
    try {
      window.localStorage.removeItem(PREFERENCES_STORAGE_KEY);
      memoryOnly = false;
    } catch {
      memoryOnly = true;
    }
  }
  const defaults = clone(DEFAULT_PREFERENCES);
  listeners.forEach((listener) => listener(defaults));
  return defaults;
}

/** Watch preferences from any tab. Returns an unsubscribe function. */
export function subscribePreferences(listener) {
  if (typeof listener !== "function") return () => {};
  listeners.add(listener);
  attachStorageListener();
  return () => listeners.delete(listener);
}

/** Where the data lives right now. Used for the honest label in the UI. */
export function getStorageKind() {
  if (!isBrowser || memoryOnly) return "memory";
  try {
    const probe = "__moodreels_probe__";
    window.localStorage.setItem(probe, "1");
    window.localStorage.removeItem(probe);
    return "localStorage";
  } catch {
    return "memory";
  }
}

/** Build the query string the backend will receive in Phase 4. */
export function preferencesToRequestParams(prefs) {
  const normalized = normalizePreferences(prefs);
  return {
    languages: normalized.languages.join(","),
    categories: normalized.categories.join(","),
  };
}

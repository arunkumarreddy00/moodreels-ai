import { VIDEOS } from "../data/videos.js";
import { LANGUAGES, CATEGORIES } from "../data/content.js";

export const byId = new Map(VIDEOS.map(item => [item.id, item]));
export const language = code => LANGUAGES.find(item => item.code === code)?.name || "Visuals";
export const category = id => CATEGORIES.find(item => item.id === id)?.name || id;
export const moods = [
  { id: "smiling", name: "Upbeat", icon: "face-smile" },
  { id: "neutral", name: "Easygoing", icon: "face-neutral" },
  { id: "surprised", name: "Curious", icon: "face-surprised" },
  { id: "tired", name: "Wind down", icon: "moon" },
];

export function discover(prefs, { mood, lang, topic, query = "" } = {}) {
  const terms = query.toLowerCase().trim().split(/\s+/);
  const interests = new Set(prefs.likes.flatMap(id => byId.get(id)?.categories || []));
  const seen = new Set(prefs.history.map(h => h.videoId));
  const score = video =>
    (prefs.languages.includes(video.lang) ? 10 : video.lang === "all" ? 5 : 0) +
    (video.categories.some(c => prefs.categories.includes(c)) ? 8 : 0) +
    (video.categories.some(c => interests.has(c)) ? 2 : 0) -
    (seen.has(video.id) ? 4 : 0);
  return VIDEOS.filter(video => {
    if (mood && video.mood !== mood) return false;
    if (lang && video.lang !== lang) return false;
    if (topic && !video.categories.includes(topic)) return false;
    if (prefs.hidden.includes(video.id)) return false;
    const text = [video.title, video.creator, language(video.lang),
      LANGUAGES.find(l => l.code === video.lang)?.native, ...video.categories.map(category)].join(" ").toLowerCase();
    return terms.every(term => text.includes(term));
  }).sort((a, b) => score(b) - score(a));
}

export function collection(prefs, key) {
  const ids = key === "history" ? prefs.history.map(row => row.videoId) : prefs[key];
  return ids.map(id => byId.get(id)).filter(Boolean);
}

// Start with a short local meme, then alternate with matched videos.
// Prioritize unseen clips, keeping the selected language and topic filters.
export function moodQueue(prefs, mood, filters = {}) {
  const matches = discover(prefs, { ...filters, mood });
  const freshness = item => {
    const i = prefs.history.findIndex(row => row.videoId === item.id);
    return i < 0 ? Infinity : i;
  };
  const originals = matches.filter(item => item.original)
    .sort((a, b) => freshness(b) - freshness(a));
  const clips = matches.filter(item => !item.original);
  const result = [];
  while (originals.length || clips.length) {
    if (originals.length) result.push(originals.shift());
    if (clips.length) result.push(clips.shift());
  }
  return result;
}

export const mediaUrl = (item, field) =>
  item.original ? import.meta.env.BASE_URL + item[field] : item[field];

export const watchUrl = item => item.original ? mediaUrl(item, "src") : item.src
  ? "https://svs.gsfc.nasa.gov/" + item.id.slice(5) + "/"
  : "https://www.youtube.com/watch?v=" + item.id;

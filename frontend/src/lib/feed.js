import { timeSlot } from "./studio.js";
import { VIDEOS } from "../data/videos.js";
import { withRoast } from "../data/scanRoasts.js";
import { LANGUAGES, CATEGORIES } from "../data/content.js";

export const byId = new Map(VIDEOS.map(item => [item.id, item]));
let additions = [];
export function setLocalClips(rows) {
  for (const row of additions) byId.delete(row.id);
  additions = rows.filter(row => row.active);
  for (const row of additions) byId.set(row.id, row);
}
export const language = code => LANGUAGES.find(item => item.code === code)?.name || "Visuals";
export const category = id => CATEGORIES.find(item => item.id === id)?.name || id;
export const moods = [
  { id: "smiling", name: "Upbeat", icon: "face-smile" },
  { id: "neutral", name: "Easygoing", icon: "face-neutral" },
  { id: "surprised", name: "Curious", icon: "face-surprised" },
  { id: "tired", name: "Wind down", icon: "moon" },
];

export function visibleVideo(id, adultComedy = false) {
  const item = byId.get(id);
  return item?.mature && !adultComedy ? undefined : item;
}

export function discover(prefs, { mood, lang, topic, query = "", shortsOnly = false, adultComedy = false } = {}) {
  const terms = query.toLowerCase().trim().split(/\s+/);
  const interests = new Set(prefs.likes.flatMap(id => visibleVideo(id, adultComedy)?.categories || []));
  const seen = new Set(prefs.history.map(h => h.videoId));
  const score = video =>
    (prefs.languages.includes(video.lang) ? 10 : video.lang === "all" ? 5 : 0) +
    (video.categories.some(c => prefs.categories.includes(c)) ? 8 : 0) +
    (video.categories.some(c => interests.has(c)) ? 2 : 0) -
    (seen.has(video.id) ? 4 : 0);
  return [...additions, ...VIDEOS].filter(video => {
    if (shortsOnly && !video.reactionClip && !video.situation && !(video.categories.includes("cinema") && !video.mature)) return false;
    if (video.mature && !adultComedy) return false;
    if (video.reactionClip && !shortsOnly && topic !== "reactions") return false;
    // Instagram has no end event we can use. Keep it out of autoplay queues.
    if (video.reel && topic !== "instagram") return false;
    if (mood && video.mood !== mood) return false;
    if (lang && video.lang !== lang) return false;
    if (topic && !video.categories.includes(topic)) return false;
    if (prefs.hidden.includes(video.id)) return false;
    const text = [video.title, video.creator, video.caption, video.situation, language(video.lang),
      LANGUAGES.find(l => l.code === video.lang)?.native, ...video.categories.map(category)].join(" ").toLowerCase();
    return terms.every(term => text.includes(term));
  }).sort((a, b) => score(b) - score(a));
}

export function collection(prefs, key, adultComedy = false) {
  const ids = key === "history" ? prefs.history.map(row => row.videoId) : prefs[key];
  return ids.map(id => visibleVideo(id, adultComedy)).filter(Boolean);
}

// Start with a short local meme, then alternate with matched videos.
// Prioritize unseen clips, keeping the selected language and topic filters.
export function moodQueue(prefs, mood, filters = {}) {
  const matches = discover(prefs, { ...filters, mood });
  const freshness = item => {
    const i = prefs.history.findIndex(row => row.videoId === item.id);
    return i < 0 ? Infinity : i;
  };
  // Rotate the cinema mix without inserting cartoons or non-Telugu videos.
  if (["cinema", "creators", "instagram"].includes(filters.topic)) {
    return matches.sort((a, b) =>
      freshness(b) - freshness(a) ||
      Number(!!b.custom) - Number(!!a.custom) ||
      Number(!!b.mature) - Number(!!a.mature) ||
      (b.viewsK || 0) - (a.viewsK || 0));
  }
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

// Use only the local hour and the visible expression. Never infer the user's
// actual activity or ask them for a situation. Let newly added clips play first.
export function roastQueue(prefs, mood, round = 0, slot = timeSlot(), previousId) {
  if (!moods.some(m => m.id === mood)) return [];
  const recent = new Map(prefs.history.map((row, i) => [row.videoId, i]));
  const rank = item => recent.get(item.id) ?? Infinity;
  const candidates = discover(prefs, { mood, topic: "reactions" })
    .filter(item => !item.slot || item.slot === "any" || item.slot === slot)
    .sort((a, b) => rank(b) - rank(a) || Number(!!b.custom) - Number(!!a.custom));
  const timely = candidates.findIndex(v => v.line);
  if (timely > 0 && !recent.has(candidates[timely].id)) {
    const position = candidates[0].custom || !candidates.some(v => recent.has(v.id)) ? 1 : 0;
    candidates.splice(position, 0, candidates.splice(timely, 1)[0]);
  }
  // A scan plays exactly one meme. Avoid repeating even a skipped intro on the next scan.
  const pick = candidates.find(item => item.id !== previousId) ?? candidates[0];
  return pick ? [withRoast(pick, round, true)] : [];
}

export const mediaUrl = (item, field) =>
  item.original ? import.meta.env.BASE_URL + item[field] : item[field];

export const watchUrl = item => item.custom ? (item.src || item.link) : item.reel ? "https://www.instagram.com/reel/" + item.reel + "/"
  : item.original ? mediaUrl(item, "src") : item.src
  ? "https://svs.gsfc.nasa.gov/" + item.id.slice(5) + "/"
  : "https://www.youtube.com/watch?v=" + item.id;

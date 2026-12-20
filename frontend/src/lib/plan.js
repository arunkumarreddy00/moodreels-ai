// Shared selection -> search plan logic.
// This builds the request the backend WILL send in Phase 4. It does not call an API.

import { LANGUAGES, CATEGORIES } from "../data/content.js";
import { moodLabel } from "./mood.js";

export const MAX_LANGUAGES = 8;

export function languageName(code) {
  return LANGUAGES.find((l) => l.code === code)?.name || code;
}

export function categoryName(id) {
  return CATEGORIES.find((c) => c.id === id)?.name || id;
}

/**
 * Build a readable description of the planned request.
 * `mood` is the session estimate or a hand-picked label: { label, source } | null.
 * Returns null when no language or no category is selected.
 */
export function buildPlan({ languages, categories, mood = null }) {
  if (!languages.length || !categories.length) return null;

  const langNames = languages.map(languageName);
  const catNames = categories.map(categoryName);
  const query = `${langNames.slice(0, 2).join(" ")} ${catNames[0].toLowerCase()}`;
  const moodName = mood?.label ? moodLabel(mood.label)?.label || mood.label : null;

  return {
    // YouTube Data API search (Phase 4)
    endpoint: "GET https://www.googleapis.com/youtube/v3/search",
    params: [
      ["q", query],
      ["type", "video"],
      ["relevanceLanguage", languages[0]],
      ["videoEmbeddable", "true"],
      ["videoDuration", "short"],
      ["order", "relevance"],
      ["maxResults", "25"],
      ["safeSearch", "moderate"],
      ["part", "snippet"],
    ],
    // Our own feed request (Phase 5 ranking). Mood is our filter, not a YouTube one.
    feedParams: [
      ["languages", languages.join(",")],
      ["categories", categories.join(",")],
      ["mood", mood?.label || "none"],
      ["moodSource", mood?.source || "none"],
    ],
    summary: {
      languages: langNames,
      categories: catNames,
      mood: moodName ? `${moodName} (${mood.source})` : "not used",
    },
    // Planned ranking mix for Phase 5. Numbers are a design target, not tuned weights.
    weights: [
      { label: "Language match", value: 40 },
      { label: "Category match", value: 25 },
      { label: "Your feedback and history", value: 20 },
      { label: "Mood signal", value: 15 },
    ],
  };
}

export function toggleValue(list, value, limit = Infinity) {
  if (list.includes(value)) return list.filter((item) => item !== value);
  if (list.length >= limit) return list;
  return [...list, value];
}

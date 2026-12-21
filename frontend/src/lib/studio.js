// Used on both sides of the local-only editor. Only keep canonical provider IDs.
export const EXPRESSIONS = { smiling: "Smiling", neutral: "Poker face", surprised: "Shocked", tired: "Sleepy" };
export const WINDOWS = {
  any: "Any time",
  morning: "Morning · 5 am – 11 am",
  day: "Daytime · 11 am – 5 pm",
  evening: "Evening · 5 pm – 10 pm",
  night: "Late night · 10 pm – 5 am",
};
export const MAX_BYTES = 50 * 1024 * 1024;
export const onThisComputer = typeof window !== "undefined" && ["127.0.0.1", "localhost", "[::1]"].includes(window.location.hostname);

export function timeSlot(hour = new Date().getHours()) {
  if (hour < 5 || hour >= 22) return "night";
  return hour < 11 ? "morning" : hour < 17 ? "day" : "evening";
}

export function parseVideoLink(value) {
  const bad = new Error("Use a YouTube Short or Instagram Reel link.");
  let url;
  try { url = new URL(value.trim()); } catch { throw bad; }
  if (url.protocol !== "https:" || url.username || url.password || url.port) throw bad;
  const host = url.hostname.replace(/^(www\.|m\.)/, "");
  const path = url.pathname;
  if (host === "instagram.com") {
    const reel = path.match(/^\/reels?\/([a-zA-Z0-9_-]{5,20})\/?$/)?.[1];
    if (!reel) throw bad;
    return { reel, link: "https://www.instagram.com/reel/" + reel + "/" };
  }
  const youtube = host === "youtu.be" ? path.slice(1).replace(/\/$/, "")
    : host === "youtube.com" ? (path === "/watch" ? url.searchParams.get("v") : path.match(/^\/shorts\/([^/]+)\/?$/)?.[1]) : null;
  if (!youtube || !/^[A-Za-z0-9_-]{11}$/.test(youtube)) throw bad;
  return { youtube, link: "https://www.youtube.com/shorts/" + youtube };
}

function field(value, name, max) {
  if (typeof value !== "string" || !value.trim() || value.trim().length > max) {
    throw new Error("Enter " + name + " (up to " + max + " characters).");
  }
  return value.trim();
}

export function validateEntry(value, isFile) {
  if (!Object.hasOwn(EXPRESSIONS, value.mood) || !Object.hasOwn(WINDOWS, value.slot)) {
    throw new Error("Choose an expression and a time.");
  }
  return {
    ...(!isFile && parseVideoLink(value.link)),
    title: field(value.title, "a title", 85),
    creator: field(value.creator || "My collection", "a creator name", 65),
    caption: field(value.caption, "a punchline", 185),
    mood: value.mood,
    slot: value.slot,
    active: value.active !== false,
    spoken: value.spoken !== false,
  };
}

export function studioVideo(record, root) {
  const media = record.file || record.localFile ? { src: root + "media/" + record.id } : {};
  return { ...record, ...media, custom: true, lang: "te", reactionClip: !record.reel,
    end: 30, categories: [record.reel ? "instagram" : "reactions", "comedy"] };
}

// Frontend runtime configuration. Nothing secret belongs here.
// API keys live in the backend .env only.

export const API_BASE_URL =
  import.meta.env?.VITE_API_BASE_URL?.replace(/\/$/, "") || "http://localhost:8000";

export const CONTACT_EMAIL =
  import.meta.env?.VITE_CONTACT_EMAIL || "arunkumarreddyseelam@gmail.com";

export const APP_VERSION = "0.4.0";
export const CURRENT_PHASE = 4;

/**
 * On-device expression model. Downloaded on first use, never bundled.
 * The URL can be changed with VITE_MOOD_MODEL_URL. The Android build uses the same file.
 */
export const MOOD_MODEL = {
  url:
    import.meta.env?.VITE_MOOD_MODEL_URL ||
    "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
  wasmBaseUrl: "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0/wasm",
  approxBytes: 3758596,
  sizeLabel: "about 3.6 MB",
  modelVersion: "face_landmarker float16 / 1",
};

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/explore", label: "Explore" },
  { to: "/mood", label: "Face scan" },
  { to: "/favourites", label: "Favourites" },
];

export const BOTTOM_NAV = [
  { to: "/", label: "Home", icon: "home" },
  { to: "/explore", label: "Explore", icon: "compass" },
  { to: "/mood", label: "Face scan", icon: "scan" },
  { to: "/favourites", label: "Favourites", icon: "bookmark" },
  { to: "/profile", label: "Profile", icon: "user" },
];

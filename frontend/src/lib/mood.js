/**
 * On-device expression estimator.
 *
 * One module, one interface, for the website and the Flutter app:
 *   loadEstimator({ onProgress })  -> warm the model (lazy download, once)
 *   openCamera()                   -> MediaStream, after an explicit user tap
 *   estimateFromVideo(model, video)-> { label, confidence, isEstimate }
 *   estimateFromPhoto(model, file, signal) -> local file, same expression scoring
 *   classifyExpression(categories) -> pure label scoring, testable without a camera
 *   stopStream(stream)             -> stop every track
 *
 * Privacy rules enforced here:
 *   - no frame is stored, copied to disk or sent over the network
 *   - the model reads the camera directly or a temporary resized photo
 *   - only four visual labels are produced, never a statement about feelings
 */

import { MOOD_MODEL } from "../config.js";

// `icon` is a name from components/Icons.jsx, not an emoji, so every platform matches.
export const MOOD_LABELS = [
  {
    id: "smiling",
    label: "Smiling",
    icon: "face-smile",
    about: "Mouth corners up, cheeks raised.",
  },
  {
    id: "neutral",
    label: "Neutral",
    icon: "face-neutral",
    about: "Relaxed face, no strong movement.",
  },
  {
    id: "surprised",
    label: "Surprised",
    icon: "face-surprised",
    about: "Brows raised, mouth open.",
  },
  {
    id: "tired",
    label: "Tired-looking",
    icon: "face-tired",
    about: "Eyes closing, low brow.",
  },
];

export const MOOD_LABEL_IDS = MOOD_LABELS.map((item) => item.id);

export function moodLabel(id) {
  return MOOD_LABELS.find((item) => item.id === id) || null;
}

/** Error with a stable code so the UI and the app show the same copy. */
export class MoodError extends Error {
  constructor(code, message) {
    super(message || code);
    this.name = "MoodError";
    this.code = code;
  }
}

export const MOOD_ERROR_COPY = {
  "permission-denied": {
    title: "Camera permission is blocked",
    body: "Your browser did not allow the camera. Nothing was recorded and no frame was read.",
    next: "Allow the camera for this site in your browser settings, then tap “Try camera again” again. You can also try without a camera.",
  },
  "camera-unavailable": {
    title: "This browser cannot open a camera here",
    body: "The camera needs a secure page (https) and a browser with camera support.",
    next: "Open the site on https, or on your phone. You can try without a camera instead.",
  },
  "no-device": {
    title: "No camera found",
    body: "This device did not report a camera.",
    next: "Connect a camera or use a phone, then tap “Try camera again” again. You can try without a camera instead.",
  },
  "camera-busy": {
    title: "The camera is busy",
    body: "Another app or tab is using the camera right now.",
    next: "Close the other app, then tap “Try camera again” again.",
  },
  "camera-error": {
    title: "The camera did not start",
    body: "The browser stopped the camera before it could show a picture.",
    next: "Reload the page and try again. Picking a label by hand always works.",
  },
  "model-download": {
    title: "The model did not download",
    body: "The expression model could not be fetched. Nothing was read and no frame was used.",
    next: "Check your connection and try again. A slow network can take a minute.",
  },
  "model-init": {
    title: "The model could not start",
    body: "The file arrived, but this device could not run it.",
    next: "Try again, or use a newer browser. A label picked by hand works exactly the same.",
  },
  photo: {
    title: "We couldn’t read that photo",
    body: "Choose a JPG, PNG or WebP file up to 10 MB.",
    next: "Try another photo or try without a camera.",
  },
  frame: {
    title: "The picture is not ready yet",
    body: "The camera opened but no frame was available in time.",
    next: "Try again or try without a camera.",
  },
};

/* ------------------------------------------------------------------ */
/* camera                                                              */
/* ------------------------------------------------------------------ */

/** Map a getUserMedia failure to our stable codes. */
export function toCameraError(error) {
  const name = error?.name || "Error";
  if (name === "NotAllowedError" || name === "SecurityError" || name === "PermissionDeniedError") {
    return new MoodError("permission-denied", error?.message);
  }
  if (name === "NotFoundError" || name === "DevicesNotFoundError" || name === "OverconstrainedError") {
    return new MoodError("no-device", error?.message);
  }
  if (name === "NotReadableError" || name === "TrackStartError" || name === "AbortError") {
    return new MoodError("camera-busy", error?.message);
  }
  return new MoodError("camera-error", error?.message);
}

/** Request the camera. Call this only from a user tap. */
export async function openCamera() {
  if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
    throw new MoodError("camera-unavailable", "getUserMedia is not available");
  }
  try {
    return await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: {
        facingMode: "user",
        width: { ideal: 640 },
        height: { ideal: 480 },
      },
    });
  } catch (error) {
    throw toCameraError(error);
  }
}

/** Stop every track. Safe to call more than once. */
export function stopStream(stream) {
  if (!stream || typeof stream.getTracks !== "function") return;
  stream.getTracks().forEach((track) => {
    try {
      track.stop();
    } catch {
      /* ignore */
    }
  });
}

/* ------------------------------------------------------------------ */
/* model                                                               */
/* ------------------------------------------------------------------ */

let cachedModel = null;

export function isEstimatorReady() {
  return Boolean(cachedModel);
}

function concatChunks(chunks, total) {
  const bytes = new Uint8Array(total);
  let offset = 0;
  chunks.forEach((chunk) => {
    bytes.set(chunk, offset);
    offset += chunk.length;
  });
  return bytes;
}

/**
 * Download and start the model. The first call downloads; later calls reuse it.
 * Called only after the user starts a camera scan or selects a photo.
 */
export async function loadEstimator({ onProgress, signal } = {}) {
  const report = (patch) => onProgress && onProgress({ stage: "download", ratio: 0, loaded: 0, total: MOOD_MODEL.approxBytes, ...patch });

  if (cachedModel) {
    report({ stage: "ready", ratio: 1, loaded: MOOD_MODEL.approxBytes, total: MOOD_MODEL.approxBytes });
    return cachedModel;
  }

  let response;
  try {
    response = await fetch(MOOD_MODEL.url, { signal, mode: "cors" });
  } catch (error) {
    if (error?.name === "AbortError") throw error;
    throw new MoodError("model-download", "network error");
  }
  if (!response.ok) throw new MoodError("model-download", `HTTP ${response.status}`);

  const total = Number(response.headers.get("content-length")) || MOOD_MODEL.approxBytes;
  const chunks = [];
  let loaded = 0;

  if (response.body?.getReader) {
    const reader = response.body.getReader();
    try {
      // eslint-disable-next-line no-constant-condition
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        loaded += value.length;
        report({ ratio: total ? Math.min(1, loaded / total) : 0, loaded, total });
      }
    } catch (error) {
      if (error?.name === "AbortError") throw error;
      throw new MoodError("model-download", "download interrupted");
    }
  } else {
    chunks.push(new Uint8Array(await response.arrayBuffer()));
    loaded = chunks[0].length;
    report({ ratio: 1, loaded, total });
  }

  report({ stage: "init", ratio: 1, loaded, total });

  let vision;
  try {
    vision = await import("@mediapipe/tasks-vision");
  } catch {
    throw new MoodError("model-init", "tasks-vision failed to load");
  }

  let fileset;
  try {
    fileset = await vision.FilesetResolver.forVisionTasks(MOOD_MODEL.wasmBaseUrl);
  } catch {
    throw new MoodError("model-init", "wasm runtime failed to load");
  }

  const modelBytes = concatChunks(chunks, loaded);
  const options = (delegate) => ({
    baseOptions: { modelAssetBuffer: modelBytes, delegate },
    runningMode: "IMAGE",
    numFaces: 1,
    outputFaceBlendshapes: true,
    outputFaceLandmarks: false,
  });

  try {
    cachedModel = await vision.FaceLandmarker.createFromOptions(fileset, options("GPU"));
  } catch {
    try {
      cachedModel = await vision.FaceLandmarker.createFromOptions(fileset, options("CPU"));
    } catch {
      throw new MoodError("model-init", "FaceLandmarker could not start");
    }
  }

  report({ stage: "ready", ratio: 1, loaded, total });
  return cachedModel;
}

/* ------------------------------------------------------------------ */
/* scoring                                                             */
/* ------------------------------------------------------------------ */

const clamp01 = (value) => Math.max(0, Math.min(1, value));

/**
 * Turn MediaPipe blendshape scores into one of the four labels.
 * Pure function: no camera, no DOM. The app can port this as it is.
 */
export function classifyExpression(categories = []) {
  const get = (name) => {
    const hit = categories.find((item) => item.categoryName === name || item.displayName === name);
    return hit ? Number(hit.score) || 0 : 0;
  };

  const smile = (get("mouthSmileLeft") + get("mouthSmileRight")) / 2;
  const squint = (get("eyeSquintLeft") + get("eyeSquintRight")) / 2;
  const browRaise =
    (get("browInnerUp") + get("browOuterUpLeft") + get("browOuterUpRight")) / 3;
  const jaw = get("jawOpen");
  const eyesClosed = (get("eyeBlinkLeft") + get("eyeBlinkRight")) / 2;

  const scores = {
    smiling: clamp01(smile * 1.15 + squint * 0.15),
    surprised: clamp01(browRaise * 0.75 + jaw * 0.5),
    tired: clamp01(eyesClosed * 0.95 - smile * 0.2 + (1 - browRaise) * 0.12),
    neutral: clamp01(0.45 - smile * 0.25 - jaw * 0.15 - eyesClosed * 0.15),
  };

  const ranked = MOOD_LABEL_IDS.map((id) => ({ id, score: scores[id] })).sort(
    (a, b) => b.score - a.score
  );
  const top = ranked[0];
  const runnerUp = ranked[1];
  const confidence = clamp01(top.score + (top.score - runnerUp.score) * 0.5);

  return {
    label: top.id,
    confidence: Number(confidence.toFixed(2)),
    scores,
    isEstimate: true,
  };
}

/**
 * Read one frame from a playing <video> and return an estimate.
 * Returns { reason: "no-face" } when no face is in view. The frame is not kept.
 */
export function estimateFromVideo(model, video) {
  if (!model) throw new MoodError("model-init", "model not loaded");
  if (!video || video.readyState < 2 || !video.videoWidth) {
    throw new MoodError("frame", "no frame");
  }
  return estimateFromImage(model, video);
}

function estimateFromImage(model, image) {
  const result = model.detect(image);
  const categories = result?.faceBlendshapes?.[0]?.categories;
  if (!categories?.length) {
    return { label: null, confidence: 0, scores: {}, isEstimate: true, reason: "no-face" };
  }
  return { ...classifyExpression(categories), reason: null };
}

export function validatePhoto(file) {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
      !file.size || file.size > 10 * 1024 * 1024) {
    throw new MoodError("photo");
  }
}

// Decode locally, bound the model input and discard the pixels on every exit.
export async function estimateFromPhoto(model, file, signal) {
  validatePhoto(file);
  const canvas = document.createElement("canvas");
  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
    if (signal.aborted) return;
    const scale = Math.min(1, 1024 / Math.max(bitmap.width, bitmap.height));
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    return estimateFromImage(model, canvas);
  } catch {
    throw new MoodError("photo");
  } finally {
    bitmap?.close();
    canvas.width = canvas.height = 0;
  }
}

/** Human-readable size for the progress line. */
export function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 MB";
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

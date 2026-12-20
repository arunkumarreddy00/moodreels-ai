# Mood contract (Phase 3)

The on-device expression estimate for the website and the Flutter app. One interface, one
label set, one rule: the frame and the result never leave the device and are never stored.

## 1. What the feature does

1. The user opens the AI Mood tab and taps **Allow camera**. Nothing runs before that tap.
2. The browser asks for camera permission.
3. The model downloads once, with the size shown before the download starts and progress
   during it.
4. One frame is read from the video element. It goes straight into the model and is then
   dropped. It is not copied to disk, a canvas or the network.
5. The model returns one of four labels with a confidence value.
6. The camera track stops. The label is offered as an estimate. The user can replace it.
7. The chosen label lives in memory for the visit and feeds the planner and the feed
   request. A reload clears it.

## 2. Labels

| id | UI label | Meaning (visual only) |
| --- | --- | --- |
| `smiling` | Smiling | Mouth corners up, cheeks raised |
| `neutral` | Neutral | Relaxed face, no strong movement |
| `surprised` | Surprised | Brows raised, mouth open |
| `tired` | Tired-looking | Eyes closing, low brow |

Rules:

- The words "estimate", "looks" and "label" are allowed. "You are happy/sad/angry" is not.
- The label is never used on its own to decide the feed. It is one weighted signal.
- A hand-picked label always replaces the camera result.

## 3. Model and runtime

| Item | Value |
| --- | --- |
| Model | MediaPipe Face Landmarker (`face_landmarker.task`, float16, version 1) |
| Model URL | `https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task` |
| Model size | about 3.6 MB (`MOOD_MODEL.approxBytes`) |
| Runtime | `@mediapipe/tasks-vision` 1.5.0, WebAssembly files from `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0/wasm` |
| Download | Lazy, on first use, after the camera tap. Never bundled into the site or the APK. |
| Override | `VITE_MOOD_MODEL_URL` changes the URL without touching code |
| Licence note | Model files come from Google MediaPipe. Check the licence before redistribution. |

For Android, use the same model file locally or download it on first use with the same size
label and progress messages. Do not ship it inside the APK.

## 4. Interface

Website module: `frontend/src/lib/mood.js`.

| Function | Signature | Notes |
| --- | --- | --- |
| `loadEstimator` | `({ onProgress, signal }) => Promise<model>` | Downloads once, then cached. `onProgress({stage, ratio, loaded, total})`, stages: `download`, `init`, `ready`. |
| `openCamera` | `() => Promise<MediaStream>` | Call only from a user tap. Throws `MoodError` with a code. |
| `estimateFromVideo` | `(model, video) => Estimate` | One frame. Returns `{reason:"no-face"}` when no face is visible. |
| `classifyExpression` | `(blendshapes) => Estimate` | Pure scoring, no DOM. Port this as it is. |
| `stopStream` | `(stream) => void` | Stops every track. Safe to repeat. |
| `isEstimatorReady` | `() => boolean` | Whether the model is cached in memory. |
| `formatBytes` | `(bytes) => string` | For the progress line. |

`Estimate`:

```json
{
  "label": "smiling",
  "confidence": 0.72,
  "scores": { "smiling": 0.72, "neutral": 0.08, "surprised": 0.12, "tired": 0.04 },
  "isEstimate": true,
  "reason": null
}
```

`label` is `null` and `reason` is `"no-face"` when the frame shows no face.

## 5. Error codes

Show these codes with the copy in `MOOD_ERROR_COPY` (same file) so the app and the site say
the same thing.

| Code | Cause | Next step shown to the user |
| --- | --- | --- |
| `permission-denied` | User or browser blocked the camera | Allow it in browser settings, then retry; or pick by hand |
| `camera-unavailable` | No `getUserMedia`, or not a secure page | Use https or a phone; or pick by hand |
| `no-device` | No camera reported | Connect a camera; or pick by hand |
| `camera-busy` | Camera used by another app | Close the other app and retry |
| `camera-error` | Any other camera failure | Reload and retry |
| `model-download` | Fetch failed or stopped | Check connection, retry the download |
| `model-init` | Model loaded but could not start | Try again or use a newer browser |
| `frame` | No frame in time | Estimate again |

No code path shows a made-up label when an error or a no-face result occurs.

## 6. Scoring (port as is)

Blendshape values come from MediaPipe. Each value is 0 to 1.

```
smile      = (mouthSmileLeft + mouthSmileRight) / 2
squint     = (eyeSquintLeft + eyeSquintRight) / 2
browRaise  = (browInnerUp + browOuterUpLeft + browOuterUpRight) / 3
jaw        = jawOpen
eyesClosed = (eyeBlinkLeft + eyeBlinkRight) / 2

smiling   = clamp01(smile * 1.15 + squint * 0.15)
surprised = clamp01(browRaise * 0.75 + jaw * 0.5)
tired     = clamp01(eyesClosed * 0.95 - smile * 0.2 + (1 - browRaise) * 0.12)
neutral   = clamp01(0.45 - smile * 0.25 - jaw * 0.15 - eyesClosed * 0.15)

label      = the highest score
confidence = clamp01(top + (top - runnerUp) * 0.5)
```

These thresholds are a first pass, not a trained model. They are chosen so a still face
lands on `neutral`. Revisit after Phase 7 testing.

## 7. Storage rules

- The frame, landmarks, blendshapes, scores and label are **not** written to localStorage,
  sessionStorage, IndexedDB, files or the database.
- The chosen label is React memory only (`MoodContext`). It survives route changes within a
  visit and disappears on reload.
- The camera track stops on success, on error, on cancel and on page leave (React cleanup).
- `cameraOptIn` in the preference contract is a saved preference only. It never starts a
  camera by itself.

## 8. Feed request shape

The mood travels to the backend as part of the feed request built by `lib/plan.js`:

```
GET /api/feed?languages=te,en&categories=comedy&mood=smiling&moodSource=camera
```

`moodSource` is `camera` or `manual`. `mood=none` means no mood was chosen. These are our own
parameters, not YouTube parameters. YouTube `search.list` does not accept a mood filter.

## 9. Not in this contract

- Expression history or trends: not stored, by design.
- Emotion words: never used.
- Multiple faces: the model reads one face (`numFaces: 1`).

# ai-engine/

On-device facial expression estimate. **Not implemented yet — Phase 3.**

## Planned approach

- Model: MediaPipe Face Landmarker (Tasks API). Web: WASM bundle. Android: native task
  through the Flutter plugin.
- Input: one camera frame, downscaled.
- Output: one label from `smiling`, `neutral`, `surprised`, `tired-looking`, plus a
  confidence value and `isEstimate: true`.
- Post-processing: blendshape values (mouth smile, brow raise, eye openness) mapped to the
  four labels with fixed thresholds. Fixes are documented in Phase 3.

## Hard rules

1. The frame is processed in memory and released immediately.
2. No image, video, landmark array or embedding is written to disk or sent over the network.
3. The label is presented as an estimate. Copy never claims to know the user's emotion.
4. The user confirms or changes the label. Skipping the camera must give a complete flow.
5. No background camera use. The camera stream stops after one estimate.

## Folders

- `models/` — model files added in Phase 3 (not committed if large; download at build time).
- `test-assets/` — local test images only. Never commit photos of real people.

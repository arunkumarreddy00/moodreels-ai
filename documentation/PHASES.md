# MOODREELS AI — Phase plan

Phases run in order. A phase starts only after the previous one is checked.

| Phase | Scope | State |
| --- | --- | --- |
| 1 | Architecture, folder structure, 8-page responsive website | Done |
| 2 | Language selection and preferences (storage, change anytime, shared model) | Done |
| 3 | Camera permission flow and on-device expression estimate | Done |
| 4 | YouTube Data API feed + supported Instagram media | Next |
| 5 | Recommendation engine and feedback loop | Planned |
| 6 | Flutter Android app | Planned |
| 7 | Test and fix (low-end device, slow network, edge cases) | Planned |
| 8 | Deploy the website and publish the APK | Planned |

## Phase 1 checklist (done)

- [x] `moodreels-ai/` with `frontend/`, `mobile/`, `backend/`, `ai-engine/`, `documentation/`
- [x] Architecture document and folder map saved under `documentation/`
- [x] Eight pages: Home, How It Works, Features, Explore Videos, Download App, About Us,
      Privacy Policy, Contact (+ 404)
- [x] Dark purple/blue glassmorphism design, gradients, glass panels, animated buttons,
      reveal-on-scroll, brand splash, bottom navigation, mobile-first layout
- [x] Real interactions: planner, copy request, YouTube preview link, backend health check,
      mailto contact form with validation
- [x] Honest empty states on Explore and Download
- [x] `npm run build` passes

## Phase 2 checklist (done)

- [x] Shared preference model as a JSON contract (`documentation/PREFERENCE_CONTRACT.md`)
- [x] Language selection flow: multi-select, native names, Telugu default, change anytime
- [x] Persistence behind one storage module (`src/lib/preferences.js`), localStorage now
- [x] Categories, watch history, likes, dislikes and hidden items are stored state
- [x] Profile and settings surface with edit, reset and delete actions
- [x] Explore and the planner read and write the same preferences
- [x] `npm run build` passes; browser checks for persistence and updates

## Phase 3 checklist (done)

- [x] AI Mood tab: explanation, consent, camera preview, one estimate, honest error states
- [x] Model downloaded on first use, size shown first, progress and retry
- [x] MediaPipe Face Landmarker on device, one frame per estimate
- [x] Four labels with confidence, always shown as an estimate, always changeable
- [x] Mood feeds the planner and the Explore request, including the mood filter
- [x] Camera track stops on result, error, cancel and page leave
- [x] No frame or label stored or sent; mood is memory only
- [x] `documentation/MOOD_CONTRACT.md` written for the Flutter app
- [x] `npm run build` passes; camera and failure states checked in a browser

## Phase 4 checklist (next)

- [ ] Backend `GET /api/feed` with language and category search
- [ ] YouTube Data API v3 `search.list` + `videos.list`, embeddable only
- [ ] Shorts-friendly filtering and language mapping
- [ ] In-memory + database cache with quota guards
- [ ] Instagram: official oEmbed/Graph paths only, link-out when playback is not allowed
- [ ] Feed UI reads real results; empty and quota states stay honest

## Inputs needed from the project owner

| Phase | Needed |
| --- | --- |
| 4 | `YOUTUBE_API_KEY` as a project secret or in `backend/.env`; a CORS origin for the deployed site; the Instagram app id and secret only if Reels are in scope |
| 5 | Ranking defaults: which category is favoured when the user picks none |
| 6 | Android application id and signing keystore plan |
| 8 | Hosting account for the website; Play Console or direct-APK decision |

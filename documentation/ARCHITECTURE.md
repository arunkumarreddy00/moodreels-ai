# MOODREELS AI — Architecture (Phase 1)

**Tagline:** Your Face. Your Language. Your Entertainment.

## 1. Goals that drive the design

1. Language and category are the primary signals. The expression estimate is a weak extra signal.
2. The face never leaves the device. No face image, video, template or embedding is stored.
3. API keys live on the server only. Clients call our backend, not YouTube or Instagram.
4. One visual language for the website and the Android app.
5. Every screen states honestly what is ready and what is not.

## 2. System overview

```
┌──────────────────────┐        ┌──────────────────────┐
│  Website (React)     │        │  Android app (Flutter)│
│  frontend/           │        │  mobile/              │
│  Browser, no keys    │        │  MediaPipe on device  │
└──────────┬───────────┘        └──────────┬───────────┘
           │ HTTPS / JSON                  │ HTTPS / JSON
           └───────────────┬───────────────┘
                           ▼
              ┌────────────────────────────┐
              │  Backend (Python FastAPI)  │
              │  backend/                  │
              │  • feed + search endpoints │
              │  • recommendation ranking  │
              │  • cache (TTL + quota)     │
              │  • holds YOUTUBE_API_KEY   │
              │  • holds Instagram creds   │
              └───────┬────────────┬───────┘
                      │            │
                      ▼            ▼
        ┌──────────────────┐  ┌────────────────────┐
        │ YouTube Data API │  │ Instagram Graph /  │
        │ v3 (official)    │  │ oEmbed (official)  │
        └──────────────────┘  └────────────────────┘
                      │
                      ▼
              ┌────────────────────────────┐
              │  PostgreSQL                │
              │  preferences, feedback,    │
              │  cache index, no face data │
              └────────────────────────────┘

On device only:
  ai-engine/  MediaPipe Face Landmarker + expression classifier
              output = smiling | neutral | surprised | tired-looking
              frame discarded after inference
```

## 3. Request flow (target, Phase 4 + 5)

1. Client sends `GET /api/feed?languages=te,en&categories=comedy,music&expression=smiling&cursor=…`
2. Backend checks its cache for each (language, category) pair.
3. On a miss it calls YouTube `search.list` with `relevanceLanguage`, `videoEmbeddable=true`,
   `videoDuration=short`, `maxResults=25`, then `videos.list` for duration and stats.
4. The ranker merges the candidate pool with feedback weights, hides, watch time and the
   optional expression signal.
5. Backend returns a compact JSON list: id, source, title, channel, thumbnail, duration,
   language, category, embeddable flag.
6. Client renders the vertical feed. YouTube videos play in the official embed.

## 4. Expression estimate design (Phase 3)

- MediaPipe Face Landmarker runs in the browser (WASM) and on Android (native task).
- Only blendshape or landmark-derived features are used. The raw frame is released at once.
- Output: one of four labels plus a confidence value and a `isEstimate: true` flag.
- The user confirms or changes the label. If the user skips the camera, the flow is identical
  with a manual choice.
- The label must never be phrased as an emotion ("you are sad"). UI copy says
  "looks smiling" / "tired-looking".
- No network call carries a frame. The backend has no endpoint that accepts images.

## 5. Recommendation engine (Phase 5)

Planned score for each candidate video:

```
score = 0.40 * languageMatch
      + 0.25 * categoryMatch
      + 0.20 * feedbackAffinity      (likes, saves, hides, watch ratio)
      + 0.15 * expressionAlignment   (0 when camera is skipped)
      - penalty * repeatedShownCount
```

- Weights are a design target and will be tuned with real data. They are not learned yet.
- Expression weight is capped so the feed never becomes only "happy videos".
- Support sources are YouTube first, Instagram only where the official API allows embeds.

## 6. Caching and quota

- In-memory TTL cache (default 15 min) keyed by `language:category:page`.
- A small PostgreSQL table stores longer-lived cache rows so restarts do not burn quota.
- YouTube quota is 10,000 units per day; `search.list` costs 100 units. The cache is not
  optional, it is part of correctness.

## 7. Security

- Server-side keys only. `.env` is git-ignored. No key in the repository or the bundle.
- CORS restricted to the deployed website origin plus `localhost` for development.
- Rate limiting on feed and search endpoints.
- Input validation with Pydantic models; no raw query strings forwarded to third parties.
- The privacy page is the public contract this design must keep.

## 8. Phase 1 deliverables (done)

- Folder structure for all parts.
- Eight-page React website, responsive, dark glass design, real interactions:
  the language/category/expression planner, the request-copy action, the YouTube preview
  link, the backend health check and the mailto contact form.
- Honest empty states where live data is not connected.
- Documentation: this file, `FOLDER_STRUCTURE.md`, `PHASES.md`, `SETUP.md`.

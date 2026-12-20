# Setup and run

## Requirements

- Node.js 18 or newer and npm
- Python 3.11 or newer (backend, Phase 2+)
- Flutter SDK (Phase 6+)

## Website (Phase 1 — works today)

```bash
cd moodreels-ai/frontend
npm install
npm run dev
```

Dev server: `http://localhost:3000`

```bash
npm run build      # production build in frontend/dist
npm run preview    # serve the built files on port 3000
```

## Environment variables

`frontend/.env` (copy `frontend/.env.example`):

| Name | Meaning | Default |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Backend base URL for the health check | `http://localhost:8000` |
| `VITE_CONTACT_EMAIL` | Address that receives contact messages | `arunkumarreddyseelam@gmail.com` |
| `VITE_MOOD_MODEL_URL` | Override the expression model URL | MediaPipe public URL (about 3.6 MB) |

Only `VITE_*` values reach the browser. Never put an API key in this file.

`backend/.env` (Phase 4+):

| Name | Meaning |
| --- | --- |
| `YOUTUBE_API_KEY` | YouTube Data API v3 key from Google Cloud Console |
| `INSTAGRAM_APP_ID` | Instagram (Meta) app id |
| `INSTAGRAM_APP_SECRET` | Instagram (Meta) app secret |
| `DATABASE_URL` | PostgreSQL connection string |
| `ALLOWED_ORIGINS` | Comma-separated website origins for CORS |

## AI Mood model (Phase 3)

The face model is not bundled. The browser downloads it on first use, after the user taps
"Allow camera". Default URL:

```
https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task
```

The WebAssembly runtime comes from the jsDelivr copy of `@mediapipe/tasks-vision@1.5.0`.
Both need network access. If you host the model yourself, set `VITE_MOOD_MODEL_URL` and make
sure the host sends CORS headers.

Camera notes:

- The camera needs a secure page. `localhost` counts as secure; a plain http host does not.
- The track stops when the estimate ends. There is no background camera.

## Backend skeleton

```bash
cd moodreels-ai/backend
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Health check: `GET http://localhost:8000/api/health`

The Explore page calls this endpoint. When the service is down it shows
“Backend not reachable” — that is a real result, not a styling state.

## How to get the credentials (Phase 4)

1. **YouTube Data API v3** — Google Cloud Console → create or select a project →
   *APIs & Services* → *Library* → enable **YouTube Data API v3** → *Credentials* →
   *Create credentials* → **API key**. Restrict the key to that API and to your server IP.
   Quota is 10,000 units per day; one search costs 100 units.
2. **Instagram** — developers.facebook.com → create an app → add the **Instagram Graph API**
   product → request `instagram_basic` and `pages_read_engagement` (or the current equivalent)
   → complete app review. Public professional accounts only. Direct Reels playback is not
   generally available through the API, so the plan is official links and permitted embeds.

## Deployment notes (Phase 8)

- The frontend is a static build (`frontend/dist`). Any static host works. Add a rewrite rule
  from `/*` to `/index.html` so client-side routes do not 404.
- The backend needs a host with environment variables, for example a small container service.
- Set `ALLOWED_ORIGINS` to the deployed website origin.
- Set `VITE_API_BASE_URL` to the deployed backend URL at build time.

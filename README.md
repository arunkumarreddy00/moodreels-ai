# MOODREELS AI

**Your Face. Your Language. Your Entertainment.**

An AI-powered entertainment recommendation platform. It combines language preferences,
content categories, an on-device facial expression estimate, watch history and feedback
to recommend short videos from supported sources.

> Status: **Phase 3 complete** — architecture, website, saved preferences, and the on-device
> AI Mood camera estimate. The video feed and recommendation engine are not connected yet.
> The website says this in the interface and does not show fake results.

---

## Repository layout

```
moodreels-ai/
├── frontend/          React + Vite website (Phase 1 — working)
├── backend/           Python FastAPI service (skeleton, Phase 4+)
├── mobile/            Flutter Android app (Phase 6)
├── ai-engine/         On-device expression model notes and test assets (Phase 3)
├── documentation/     Architecture, folder map, phase plan, setup guide
└── README.md
```

## Run the website

```bash
cd frontend
npm install
npm run dev        # http://localhost:3000
npm run build      # production build into frontend/dist
```

## Pages

Home · Welcome (setup) · How It Works · Features · Explore Videos · AI Mood ·
Profile and settings · Download App · About Us · Privacy Policy · Contact. Plus a 404 page.

Preferences are saved in the browser through one module, `frontend/src/lib/preferences.js`.
The shared shape is in `documentation/PREFERENCE_CONTRACT.md`.

## Honest limits in Phase 1

- **Explore Videos** shows a real filter builder and a live backend health check, but no
  video list. Live results need a YouTube Data API key (Phase 4).
- **Download App** shows build status only. There is no APK until Phase 8.
- **AI Mood** works on this device with MediaPipe Face Landmarker. The model (about 3.6 MB)
  downloads on first use. The chosen label is memory only and is never stored or sent.
  Saving the camera choice in Profile stores the switch only; it never opens the camera.
- The contact form opens your own mail app with a pre-filled message. There is no server
  inbox yet.

## Required configuration

| Name | Where | Needed for |
| --- | --- | --- |
| `YOUTUBE_API_KEY` | backend `.env` (never in frontend) | YouTube search, Phase 4 |
| `INSTAGRAM_APP_ID` / `INSTAGRAM_APP_SECRET` | backend `.env` | Instagram oEmbed / Graph, Phase 4 |
| `VITE_API_BASE_URL` | `frontend/.env` | Website to backend calls |
| `VITE_CONTACT_EMAIL` | `frontend/.env` | Contact form destination |

Credentials stay server-side. No key is committed to this repository.

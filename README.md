# MoodReels AI

[Watch MoodReels](https://arunkumarreddy00.github.io/moodreels-ai/) · [Scan & play](https://arunkumarreddy00.github.io/moodreels-ai/mood/) · [Explore](https://arunkumarreddy00.github.io/moodreels-ai/explore/)

Choose a mood or allow a single camera frame to start a matching playlist. The scan estimates a visible expression. You decide which mix fits you. Playback starts muted and Auto-next can be turned off in the player.

## Website

- Eight original animated memes, 48 curated YouTube videos and three NASA videos. The originals are served with the site. Other videos play from their providers and availability may vary.
- Four mixes, language and category filters, and search by title, topic or creator. Search covers the catalogue only.
- Separate likes, saved favourites and recently played videos. Profile settings and these lists are stored in this browser. Clear them in Profile.
- The camera starts only on request. MediaPipe runs on the device and the camera closes before the player opens. Frames and mood labels are never saved. The estimate resets on reload. Manual picks work without a camera.

## Run locally

Use Node 22.12+ or Node 24 and npm.

```sh
cd frontend
npm ci
npm test
npm run dev
```

Visit [localhost on port 3000](http://localhost:3000/). Camera access requires localhost or HTTPS. The model and WebAssembly runtime load on demand. External playback requires internet access.

## Publish on GitHub Pages

Run `npm run build:pages` from `frontend` to build for the `/moodreels-ai/` base path and generate direct entry points for each route. Publish the contents of `frontend/dist/`, including `.nojekyll`, to the root of the `gh-pages` branch. The source stays on `main`.

## Project folders

| Folder | Purpose |
| --- | --- |
| `frontend/` | React website, player, catalogue, local preferences and tests |
| `backend/` | Optional FastAPI health endpoint. The published site runs independently. |
| `ai-engine/` | Notes about the expression model |
| `mobile/` | Android plans. There is no APK yet. |
| `documentation/` | Original phased design notes and plans, including future features |

No API key is needed for this release. Never put secrets in the frontend. Providers receive requests for their own thumbnails, fonts, models and media. See the [website privacy details](https://arunkumarreddy00.github.io/moodreels-ai/privacy/).

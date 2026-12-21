# MoodReels AI

[Public website](https://arunkumarreddy00.github.io/moodreels-ai/) · [Try a scan](https://arunkumarreddy00.github.io/moodreels-ai/mood/) · [Run locally](#run-locally)

**Navvukoo mawaa** · Each scan plays one Telugu roast with explicit language for adults. The public website uses the built-in collection. The admin panel, owner credentials and any clips you add stay on your computer.

## Owner access

Viewers can watch active clips, scan, like and save without signing in. The local preview hides the admin link. Opening the admin URL only gives access to the editor after owner sign-in.

1. Follow [Run locally](#run-locally) to install the project. In a private terminal in the `frontend` folder, run `node scripts/set-owner.mjs`. Enter a password of 15–256 characters twice. Input stays hidden.
2. With the local preview running, open [Admin](http://127.0.0.1:4176/moodreels-ai/admin/) and sign in. Keep this link for yourself. Signing in again invalidates the previous session. Only the active tab holds the sign-in token.
3. Choose **Sign out** before sharing your device. Leaving the page or reloading clears access. Each session lasts at most 15 minutes. The same password tool lets you change the password by entering the current one.

The website cannot create an owner or reset the password. Editing starts locked. Keep the Windows account and project folder private, especially before first setup. Anyone able to change the project files can change the library directly. The owner tool stores a salted scrypt hash in `.moodreels-local/owner.json`. Do not share that folder.

## Add your own memes

1. Start the [local preview](#run-locally) and keep its terminal open. If the preview is already running, go straight to [Admin](http://127.0.0.1:4176/moodreels-ai/admin/).
2. Paste a public YouTube Short or Instagram Reel link, or choose **Upload video** for an MP4 or WebM file up to 60 seconds and 50 MB.
3. Enter a title and punchline, select an expression, and choose a time window or **Any time**. You can also enter a creator. The optional Telugu voice uses an explicit preset roast on scans. Your own punchline appears above the clip.
4. Select **Add to library**. Click the thumbnail to preview it, or use **Try a scan** and **Try without a camera** to test the matching expression. Instagram entries appear under **Instagram Reels** below the scanner.
5. Use **My memes** to edit, pause, re-enable or remove an addition. **Scan picks** previews the built-in Shorts.

The server checks owner access before showing the complete library, accepting edits or serving paused videos. The viewer feed contains active entries only. The preview writes entries and copies of uploaded videos to `.moodreels-local/` in the project folder. Back up that folder to keep your entries. It is excluded from Git and the website build. Clearing browser preferences leaves it in place.

## Automatic Telugu roast · 18+

Tap **Scan my face** or **Choose a selfie**. One expression estimate automatically starts a Telugu Short with an adult-language punchline. There is no situation picker or additional roast prompt. The scan runs on this device. **Try without a camera** is an optional manual fallback.

Each scan plays one matching meme and stops. Choose **Back to scan** to return to the scanner. A fresh scan picks a different clip when possible. The [48 built-in scan picks](frontend/src/data/scanRoasts.js) include 32 everyday reactions and 16 matching morning, daytime, evening and late-night jokes. The hour comes from the device clock. The app does not infer what you are doing. Unseen matching additions from Admin get priority.

Every built-in scan clip has its own [18+ Telugu voice roast](frontend/src/data/adultRoasts.js). The strong language comes from these original intros. The website labels scans for adults and does not verify age. The [100 synthesized intros](frontend/public/roasts/CREDITS.txt) include 48 new roasts for scans and 52 earlier recordings available when browsing. They were synthesized with [Indic Tiny TTS Telugu](https://huggingface.co/sulabhkatiyar/indic-tiny-tts-telugu), trained on [AI4Bharat Rasa](https://huggingface.co/datasets/ai4bharat/Rasa). The creator's original audio plays with the clip. Tap the sound button if the browser starts muted. **Skip to clip** skips the voice. Auto-next is available only when browsing a playlist.

Choose **Instagram Reels** below the scanner to browse Reels separately. To browse all [12 public Reels](frontend/src/data/instagram.js), use the Instagram Reels category with All moods. Instagram handles playback, sound and sign-in. Tap to play and use the arrows to move on. The original Reel link is available if the embedded player is unavailable. Sources include [Chicha Charles](https://wirally.com/chicha-charles-whose-telugu-reels-on-ig-are-the-best/) and [Hyderabad creators](https://www.siasat.com/5-hyderabadi-instagram-creators-guaranteed-to-make-you-laugh-3481595/).

The separate Telugu cinema category in Explore has an optional 18+ collection with four double-meaning jokes. Enabling this collection requires confirmation and resets on reload. The scanner never estimates age or enables that collection.

Popular in December 2026 is a snapshot of six December comedy uploads ranked by observed public views. See [the selection](frontend/src/data/cinema.js), including the video IDs and rounded counts. The listing does not update live. For example, see [Venkatesh](https://www.youtube.com/watch?v=2_Ruyab_Dyk) and [Brahmanandam](https://www.youtube.com/watch?v=YAQzwDeJ9HA) from SkyVideos Telugu.

## Website

- Sixteen original animated memes, 136 YouTube videos including 20 Telugu cinema clips, 20 creator Shorts and 48 scan reactions, 12 Instagram Reels and three NASA videos. The built-in videos use the original providers’ players or streams, except for the 16 local animations. Availability elsewhere may change.
- Language and category filters and catalogue search by title, topic or creator. No API keys or paid services are required.
- Likes, saved favourites and history are stored in this browser. History records an Instagram Reel when the embed opens, and other videos when playback begins. Clear the lists in Profile.
- The camera starts only on request and closes before the player opens. Choosing a JPG, PNG or WebP image up to 10 MB runs a single scan without opening the camera. MediaPipe processes the image on this device. The scan image stays in memory on your device and is discarded after processing. Reload to clear the expression estimate. The voice file name, video requests and watch history can indicate which reaction was selected.

## Run locally

Use Node 22.12+ or Node 24 and npm.

```sh
cd frontend
npm ci
npm test
npm run build:pages
npm run preview -- --host 127.0.0.1 --port 4176 --strictPort --base /moodreels-ai/
```

Open [MoodReels](http://127.0.0.1:4176/moodreels-ai/). Rebuild after frontend changes. For development without the local editor, use `npm run dev` on [port 3000](http://localhost:3000/). Camera access requires localhost or HTTPS. The model and WebAssembly runtime load on demand. External playback requires internet access.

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

# MOODREELS AI — Project folder structure

```
moodreels-ai/
├── README.md
├── documentation/
│   ├── ARCHITECTURE.md
│   ├── FOLDER_STRUCTURE.md
│   ├── PHASES.md
│   ├── PREFERENCE_CONTRACT.md      Shared preference shape for web and app
│   └── SETUP.md
│
├── frontend/                        React 18 + Vite website (Phase 1 — built)
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── .env.example
│   ├── public/
│   │   └── favicon.svg
│   └── src/
│       ├── main.jsx                 Entry, router, CSS imports
│       ├── App.jsx                  Route table
│       ├── config.js                Runtime config, nav definitions
│       ├── data/
│       │   └── content.js           Languages, categories, features, phases, policy copy
│       ├── context/
│       │   └── PreferencesContext.jsx  App-wide preference state, load + save
│       ├── lib/
│       │   ├── plan.js              Selection -> search request plan + rank weights
│       │   └── preferences.js       Storage module (localStorage now, database later)
│       ├── hooks/
│       │   └── useBackendHealth.js  Real /api/health fetch with timeout and retry
│       ├── styles/
│       │   ├── tokens.css           Colours, spacing, type, motion tokens
│       │   ├── base.css             Reset, layout helpers, aurora, reveal
│       │   ├── components.css       Buttons, glass, nav, footer, forms, splash
│       │   └── pages.css            Page-level layouts
│       ├── components/
│       │   ├── Layout.jsx           Shell: splash, nav, outlet, footer, bottom nav
│       │   ├── Navbar.jsx
│       │   ├── BottomNav.jsx
│       │   ├── Footer.jsx
│       │   ├── Logo.jsx
│       │   ├── Icons.jsx
│       │   ├── Aurora.jsx
│       │   ├── Splash.jsx
│       │   ├── Reveal.jsx           IntersectionObserver reveal wrapper
│       │   ├── SectionHead.jsx
│       │   ├── PhaseTimeline.jsx
│       │   ├── ReelPreview.jsx
│       │   └── MoodPlanner.jsx      Interactive language/category/expression planner
│       └── pages/
│           ├── Home.jsx
│           ├── Welcome.jsx          Three-step setup: welcome, languages, categories
│           ├── Profile.jsx          Preferences, activity lists, data controls
│           ├── HowItWorks.jsx
│           ├── Features.jsx
│           ├── Explore.jsx
│           ├── Download.jsx
│           ├── About.jsx
│           ├── Privacy.jsx
│           ├── Contact.jsx
│           └── NotFound.jsx
│
├── backend/                         Python FastAPI service (skeleton, Phase 2+)
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                  App factory, CORS, /api/health
│   │   └── config.py                Settings from environment
│   ├── requirements.txt
│   ├── .env.example
│   └── README.md
│
├── mobile/                          Flutter Android app (Phase 6)
│   ├── README.md                    Planned structure and shared design rules
│   └── assets/                      (created with the Flutter project)
│
└── ai-engine/                       On-device expression estimate (Phase 3)
    ├── README.md                    Model choice, labels, privacy rules
    ├── models/                      (model files added in Phase 3)
    └── test-assets/                 (local test images, never committed)
```

## Rules for this structure

- `frontend/`, `mobile/` and `backend/` never import from each other. They agree through the
  JSON contract in `documentation/ARCHITECTURE.md`.
- Copy that the app and the site share (languages, categories) lives in
  `frontend/src/data/content.js` now. In Phase 2 it moves to a JSON file in
  `documentation/contracts/` and both clients read it.
- No secret file is committed. Only `.env.example` files are tracked.

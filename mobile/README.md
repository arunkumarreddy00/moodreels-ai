# mobile/

Flutter Android app. **Not built yet — Phase 6.**

The folder exists now so the structure is fixed from the start. The Flutter project is
created in Phase 6 and must follow these rules:

## Planned structure

```
mobile/
├── pubspec.yaml
├── lib/
│   ├── main.dart
│   ├── app.dart                  Theme, router
│   ├── core/
│   │   ├── theme.dart            Same tokens as frontend/src/styles/tokens.css
│   │   ├── api_client.dart       Talks to the FastAPI backend only
│   │   └── storage.dart          shared_preferences for preferences
│   ├── features/
│   │   ├── welcome/
│   │   ├── languages/
│   │   ├── mood/                 Camera opt-in + on-device estimate
│   │   ├── feed/                 Vertical PageView feed, like/save/hide
│   │   ├── favourites/
│   │   └── profile/
│   └── widgets/                  GlassCard, GradientButton, BottomNav
├── assets/
└── test/
```

## Design parity with the website

- Background `#06050e`, glass `rgba(255,255,255,0.045)`, border `rgba(255,255,255,0.1)`.
- Primary gradient `#a855f7 → #6366f1 → #22d3ee`.
- Display font Space Grotesk, body font Inter.
- Five bottom tabs: Home, Explore, AI Mood, Favourites, Profile.

## Performance targets

- Cold start under 2.5 s on a low-end device.
- No background camera. Model loads only after the user taps Allow.
- Cache the last feed in local storage so a dropped connection still shows content.

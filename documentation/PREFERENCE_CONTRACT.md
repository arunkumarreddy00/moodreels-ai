# Preference contract (Phase 2)

One definition of user preferences for the website and the Flutter app. The website stores
it now. PostgreSQL replaces the storage later. The shape must not change between clients.

## 1. Where it lives

| Client | Implementation | Storage key / table |
| --- | --- | --- |
| Website | `frontend/src/lib/preferences.js` | localStorage key `moodreels.preferences.v1` |
| Android | planned `mobile/lib/core/storage.dart` | `shared_preferences`, same JSON, same key |
| Backend | planned `preferences` table (Phase 5) | same JSON columns |

The UI never touches `localStorage`. It calls the storage module through
`PreferencesContext`. A different backend means a different module body only.

## 2. Shape

```json
{
  "version": 1,
  "languages": ["te", "en"],
  "categories": ["comedy", "music"],
  "cameraOptIn": false,
  "onboarded": true,
  "history": [
    {
      "videoId": "abc123",
      "source": "youtube",
      "language": "te",
      "category": "comedy",
      "watchedSeconds": 34,
      "durationSeconds": 58,
      "watchedAt": "2026-12-20T10:12:00.000Z"
    }
  ],
  "likes": ["abc123"],
  "dislikes": [],
  "hidden": [],
  "updatedAt": "2026-12-20T10:13:00.000Z"
}
```

### Fields

| Field | Type | Rules |
| --- | --- | --- |
| `version` | integer | Schema version. Currently `1`. Bump on a breaking change. |
| `languages` | string[] | Codes from §3. At least one. Stored in product order, not click order. |
| `categories` | string[] | Ids from §4. May be empty. Stored in product order. |
| `cameraOptIn` | boolean | The saved choice only. No camera starts because of it. |
| `onboarded` | boolean | `true` after the setup flow is finished. |
| `history` | object[] | Newest first, max 200 entries. Empty until the feed exists. |
| `likes` | string[] | Video ids, max 500. |
| `dislikes` | string[] | Video ids, max 500. |
| `hidden` | string[] | Video ids, max 500. |
| `updatedAt` | string (ISO 8601) or null | Written on every save. |

`history[].source` is `youtube` or `instagram`. Unknown values fall back to `youtube`.
`history[].language` and `history[].category` are `null` when unknown.

## 3. Language codes (product order)

`te` Telugu (default) · `en` English · `hi` Hindi · `ta` Tamil · `kn` Kannada ·
`ml` Malayalam · `mr` Marathi · `bn` Bengali

## 4. Category ids (product order)

`comedy` · `entertainment` · `motivation` · `education` · `facts` · `music` · `movies` ·
`technology` · `gaming` · `relaxing`

## 5. Module interface (website)

All functions are async so a network backend fits the same calls.

| Function | Returns | Purpose |
| --- | --- | --- |
| `readPreferences()` | `Promise<Preferences>` | Read and validate. Corrupt or missing data returns the defaults. |
| `writePreferences(next)` | `Promise<Preferences>` | Replace the whole object, set `updatedAt`. |
| `updatePreferences(patch)` | `Promise<Preferences>` | Merge a partial change. |
| `clearPreferences()` | `Promise<Preferences>` | Remove the stored value, return the defaults. |
| `subscribePreferences(fn)` | `() => void` | Watch changes, including other browser tabs. |
| `getStorageKind()` | `"localStorage"` \| `"memory"` | Honest label for the UI. |
| `normalizePreferences(raw)` | `Preferences` | Shared validation. Use it on the server too. |
| `preferencesToRequestParams(prefs)` | `{languages, categories}` | Build the `GET /api/feed` query. |

Defaults: `languages: ["te"]`, `categories: []`, all lists empty, `onboarded: false`.

## 6. Backend mapping (Phase 5, not built)

| Client call | HTTP | Store |
| --- | --- | --- |
| read | `GET /api/preferences` | `SELECT * FROM preferences WHERE user_id = $1` |
| write | `PUT /api/preferences` | upsert the same JSON |
| clear | `DELETE /api/preferences` | delete the row |
| feedback | `POST /api/feedback` | `{kind, videoId}` -> likes / dislikes / hidden |

Until then the website has no user id and no server copy. Everything is local.

## 7. Merge and validation rules

1. Unknown language codes and category ids are dropped.
2. Duplicate ids are removed. Order follows the product list.
3. An empty language list becomes `["te"]`, because a feed needs one language.
4. History entries without a `videoId` are dropped.
5. A parse error returns the defaults. It is never thrown at the UI.
6. `version` newer than the client: keep known fields, drop the rest, keep running.

## 8. Not in this contract yet

- `expressionLastKnown` — added in Phase 3, after the label set is confirmed.
- Ranking weights and learned signals — server-side only, Phase 5.
- Any account, email or profile identity — no auth in this phase.

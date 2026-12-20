# backend/

Python FastAPI service for MOODREELS AI.

**Phase 1 state:** skeleton only — `GET /api/health` is implemented. Feed search,
recommendation ranking and caching arrive in Phase 4 and 5.

```bash
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env      # fill in values later
uvicorn app.main:app --reload --port 8000
```

Endpoints:

| Method | Path | State |
| --- | --- | --- |
| GET | `/api/health` | implemented |
| GET | `/api/feed` | Phase 4 |
| GET | `/api/search` | Phase 4 |
| POST | `/api/feedback` | Phase 5 |

Rules: no endpoint accepts images or video. Keys stay in `.env` on the server.

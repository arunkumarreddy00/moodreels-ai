"""MOODREELS AI backend — Phase 1 skeleton.

Only the health endpoint exists today. Feed, search and ranking endpoints arrive in
Phase 4 and 5. The frontend Explore page calls /api/health to show a real status.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import get_settings

app = FastAPI(
    title="MOODREELS AI API",
    version="0.1.0",
    description="Your Face. Your Language. Your Entertainment.",
)

settings = get_settings()

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health() -> dict:
    """Liveness plus which integrations are configured. No secret values returned."""
    return {
        "status": "ok",
        "phase": 1,
        "version": app.version,
        "integrations": {
            "youtube": settings.youtube_ready,
            "instagram": settings.instagram_ready,
            "database": bool(settings.database_url),
        },
    }

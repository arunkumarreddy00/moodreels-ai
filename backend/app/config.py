"""Application settings loaded from the environment.

Keys never reach a client. Only the boolean flags below are exposed.
"""

from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    youtube_api_key: str = ""
    instagram_app_id: str = ""
    instagram_app_secret: str = ""
    database_url: str = ""
    allowed_origins: str = "http://localhost:3000"

    @property
    def origins(self) -> list[str]:
        return [origin.strip() for origin in self.allowed_origins.split(",") if origin.strip()]

    @property
    def youtube_ready(self) -> bool:
        """True when the YouTube key is present. Exposed as a flag, not as a value."""
        return bool(self.youtube_api_key)

    @property
    def instagram_ready(self) -> bool:
        return bool(self.instagram_app_id and self.instagram_app_secret)


@lru_cache
def get_settings() -> Settings:
    return Settings()

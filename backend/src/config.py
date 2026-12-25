import os
import re
from pathlib import Path

from dotenv import load_dotenv

ROOT = Path(__file__).resolve().parents[1]
load_dotenv(ROOT / ".env", interpolate=False)

production = os.getenv("NODE_ENV") == "production"
origins = {url.strip() for url in os.getenv("CLIENT_URL", "").split(",") if url.strip()}
if not production:
    origins.update(["http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173"])


def jwt_lifetime() -> int:
    duration = os.getenv("JWT_EXPIRES_IN") or "7d"
    match = re.fullmatch(r"(\d+)\s*([smhdwy]?)", duration.strip().lower())
    if not match:
        raise ValueError("JWT_EXPIRES_IN must be a duration like 30m, 12h or 7d")
    amount, unit = match.groups()
    return int(amount) * {"": 1, "s": 1, "m": 60, "h": 3600, "d": 86400,
                          "w": 604800, "y": 31557600}[unit]


def database_options():
    if production:
        required = ("DB_HOST", "DB_PORT", "DB_USER", "DB_PASSWORD", "DB_NAME", "DB_SSL_CA")
        missing = [key for key in required if not os.getenv(key)]
        if missing:
            raise RuntimeError("Missing PostgreSQL settings: " + ", ".join(missing))
    return dict(host=os.getenv("DB_HOST") or "127.0.0.1",
                port=int(os.getenv("DB_PORT") or 5432),
                user=os.getenv("DB_USER") or "postgres",
                password=os.getenv("DB_PASSWORD", ""),
                dbname=os.getenv("DB_NAME") or "beatex_db",
                connect_timeout=10)

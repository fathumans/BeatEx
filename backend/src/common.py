from datetime import datetime, timezone
from decimal import Decimal
from threading import Lock
from time import monotonic
from typing import Annotated

from fastapi import Depends, Request
from psycopg_pool import ConnectionPool

from . import config


class ApiError(Exception):
    def __init__(self, status, message, **extra):
        self.status = status
        self.body = {"success": False, "message": message, **extra}


def get_pool(request: Request):
    return request.app.state.pool


Pool = Annotated[ConnectionPool, Depends(get_pool)]


def timestamp(value):
    return value.astimezone(timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z")


def serialize(row):
    # node-postgres returned BIGINT and NUMERIC as strings.
    result = {}
    for key, value in row.items():
        if isinstance(value, datetime):
            value = timestamp(value)
        elif isinstance(value, Decimal) or key in {"id", "sender_id", "recipient_id"}:
            value = str(value)
        result[key] = value
    return result


def rate_limit(limit, seconds, message):
    lock = Lock()
    buckets = {}
    cleanup_at = monotonic() + seconds

    def check(request: Request):
        nonlocal cleanup_at
        ip = request.client.host if request.client else "unknown"
        if config.production:
            # Only the final proxy hop is trusted.
            ip = request.headers.get("x-forwarded-for", "").rsplit(",", 1)[-1].strip() or ip
        now = monotonic()
        with lock:
            if now >= cleanup_at:
                for key in [k for k, (_, until) in buckets.items() if until <= now]:
                    del buckets[key]
                cleanup_at = now + seconds
            count, until = buckets.get(ip, (0, now + seconds))
            if now >= until:
                count, until = 0, now + seconds
            buckets[ip] = (count + 1, until)
        request.state.rate_headers = {
            "RateLimit-Limit": str(limit),
            "RateLimit-Remaining": str(max(limit - count - 1, 0)),
            "RateLimit-Reset": str(int(until - now) + 1),
        }
        if count >= limit:
            request.state.rate_headers["Retry-After"] = request.state.rate_headers["RateLimit-Reset"]
            raise ApiError(429, message)

    return check

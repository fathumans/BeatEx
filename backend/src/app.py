import json
import logging
import os
from contextlib import asynccontextmanager
from datetime import datetime, timezone
from urllib.parse import parse_qsl

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from psycopg import Error
from starlette.exceptions import HTTPException

from . import auth, config, users
from .common import ApiError, Pool, timestamp
from .db import database, one

SERVICE = "beatex-backend"
MAX_BODY = 4 * 1024 * 1024


@asynccontextmanager
async def lifespan(app: FastAPI):
    if not os.getenv("JWT_SECRET"):
        raise RuntimeError("Set JWT_SECRET in backend/.env")
    config.jwt_lifetime()
    with database() as pool:
        app.state.pool = pool
        yield


app = FastAPI(title="BeatEx API", version="1.0.0", lifespan=lifespan)
app.include_router(auth.router)
app.include_router(users.router)


def error(status, message):
    return JSONResponse({"success": False, "message": message}, status_code=status)


@app.exception_handler(ApiError)
async def api_error(request, exc):
    return JSONResponse(exc.body, status_code=exc.status)


@app.exception_handler(HTTPException)
async def http_error(request, exc):
    if exc.status_code == 404:
        return error(404, f"Маршрут {request.method} {request.url.path} не найден.")
    return error(exc.status_code, exc.detail)


@app.exception_handler(Exception)
async def internal_error(request, exc):
    logging.exception("Request failed: %s", request.url.path)
    return error(500, "Внутренняя ошибка сервера")


@app.exception_handler(RequestValidationError)
async def validation_error(request, exc):
    labels = {
        "username": "Имя пользователя должно содержать от 3 до 30 символов (латинские буквы, цифры и знак подчеркивания).",
        "email": "Укажите корректный адрес электронной почты.",
        "password": "Пароль должен содержать не менее 6 символов.",
        "newPassword": "Новый пароль должен содержать минимум 6 символов.",
        "currentPassword": "Введите текущий пароль.",
        "token": "Токен сброса пароля обязателен.",
        "displayName": "Имя должно содержать от 1 до 100 символов.",
        "bio": "Описание не должно превышать 1600 символов.",
        "recipientId": "Не удалось определить автора.",
        "message": "Сообщение должно содержать от 1 до 2000 символов.",
    }
    if request.url.path.endswith("/forgot-password"):
        labels["email"] = "Укажите корректный email для сброса пароля."
    if request.url.path.endswith("/login"):
        labels["password"] = "Введите пароль."
    errors = [labels.get(e["loc"][-1], "Некорректные данные запроса.") for e in exc.errors()]
    body = dict(success=False, message=errors[0])
    if request.url.path.endswith("/register"):
        body["errors"] = errors
    return JSONResponse(body, status_code=400)


class BodyLimit:
    """Bound streamed bodies before parsing and accept legacy URL-encoded forms."""
    def __init__(self, app):
        self.app = app

    async def __call__(self, scope, receive, send):
        if scope["type"] != "http" or scope["method"] not in {"POST", "PUT", "PATCH"}:
            return await self.app(scope, receive, send)
        request = Request(scope, receive)
        body = bytearray()
        async for chunk in request.stream():
            if len(body) + len(chunk) > MAX_BODY:
                return await error(413, "Слишком большой запрос.")(scope, receive, send)
            body.extend(chunk)
        if request.headers.get("content-type", "").startswith("application/x-www-form-urlencoded"):
            try:
                body = json.dumps(dict(parse_qsl(body.decode(), max_num_fields=1000))).encode()
            except ValueError:
                return await error(400, "Некорректная форма.")(scope, receive, send)
            headers = [(k, v) for k, v in scope["headers"] if k not in (b"content-type", b"content-length")]
            scope = dict(scope, headers=headers + [(b"content-type", b"application/json")])

        delivered = False

        async def replay():
            nonlocal delivered
            if delivered:
                return await receive()
            delivered = True
            return {"type": "http.request", "body": bytes(body), "more_body": False}

        await self.app(scope, replay, send)


app.add_middleware(BodyLimit)
app.add_middleware(CORSMiddleware, allow_origins=sorted(config.origins), allow_credentials=True,
                   allow_methods=["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
                   allow_headers=["Content-Type", "Authorization"])


@app.middleware("http")
async def security_headers(request: Request, call_next):
    origin = request.headers.get("origin")
    # Local Swagger UI sends Origin on same-origin POST requests.
    same_origin = origin == str(request.base_url).rstrip("/")
    if origin and not same_origin and origin not in config.origins:
        return error(403, "Origin is not allowed by CORS")
    response = await call_next(request)
    response.headers.update(getattr(request.state, "rate_headers", {}))
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "SAMEORIGIN"
    response.headers["Referrer-Policy"] = "no-referrer"
    if config.production:
        response.headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains"
    if request.url.path.startswith("/api/"):
        response.headers["Content-Security-Policy"] = "default-src 'none'; frame-ancestors 'none'"
        response.headers["Cache-Control"] = "no-store"
    return response


@app.get("/")
def root():
    return dict(name=app.title, version=app.version, documentation="/api/health")


@app.get("/api/ping")
def ping():
    return dict(status="ok", service=SERVICE)


@app.get("/api/health")
def health(pool: Pool):
    try:
        one(pool, "SELECT 1 AS ok")
        connected = True
    except Error:
        connected = False
    return JSONResponse(dict(status="healthy" if connected else "degraded", service=SERVICE,
                             database="connected" if connected else "disconnected",
                             timestamp=timestamp(datetime.now(timezone.utc))),
                        status_code=200 if connected else 503)

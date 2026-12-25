"""Integration tests in a temporary schema on a local PostgreSQL server."""
from datetime import datetime, timedelta, timezone
from uuid import uuid4

import jwt
import psycopg
import pytest
from fastapi.testclient import TestClient
from psycopg import sql

from src import config, db
from src.app import app

SECRET = "test-only-0123456789-0123456789-0123456789"


@pytest.fixture(scope="module")
def client():
    options = config.database_options()
    if config.production or options["host"] not in {"localhost", "127.0.0.1", "::1"}:
        pytest.fail("Tests require a local development database")
    schema = "beatex_test_" + uuid4().hex
    name = sql.Identifier(schema)
    with psycopg.connect(**options, autocommit=True) as conn, pytest.MonkeyPatch.context() as patch:
        conn.execute(sql.SQL("CREATE SCHEMA {}").format(name))
        try:
            patch.setenv("JWT_SECRET", SECRET)
            patch.setenv("JWT_EXPIRES_IN", "7d")
            patch.setattr(db, "database_options", lambda: dict(options, options=f"-csearch_path={schema}"))
            with TestClient(app) as api:
                assert db.one(app.state.pool, "SELECT current_schema() AS name")["name"] == schema
                yield api
        finally:
            conn.execute(sql.SQL("DROP SCHEMA {} CASCADE").format(name))


def bearer(token):
    return {"Authorization": "Bearer " + token}


def register(client, name, role="user"):
    origin = "http://localhost:5173"
    response = client.post("/api/auth/register", headers={"Origin": origin}, json={
        "username": name, "email": name + "@example.org", "password": "password", "role": role,
    })
    assert response.status_code == 201, response.text
    assert response.headers["access-control-allow-origin"] == origin
    result = response.json()
    assert result["user"]["balance"] == "0.00"
    assert isinstance(result["user"]["id"], str)
    return result["user"]["id"], bearer(result["token"])


def test_probes(client):
    assert client.get("/").json()["name"] == "BeatEx API"
    assert client.get("/api/ping").json()["status"] == "ok"
    assert client.get("/api/health").json()["database"] == "connected"
    assert client.get("/docs").is_success
    assert client.get("/api/missing").json()["success"] is False
    assert client.get("/api/ping", headers={"Origin": "https://example.invalid"}).status_code == 403
    assert client.options("/api/users/profile", headers={
        "Origin": "http://localhost:5173", "Access-Control-Request-Method": "PUT"
    }).is_success
    assert client.post("/api/auth/login", content=b"x" * (4 * 1024**2 + 1)).status_code == 413


def test_legacy_account(client):
    # Generated using the previous bcryptjs and jsonwebtoken implementation.
    hashed = "$2a$10$G58O//xWqz.cPX8/H94FYejYs9P3AXeFi6zPEjyWCxR.qObj7LdNC"
    token = ("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjkwMDAwMCIsInVzZXJuYW1lIjoibGVnYWN5IiwiZW1haWwi"
             "OiJvbGRAZXhhbXBsZS5vcmciLCJyb2xlIjoidXNlciIsImV4cCI6NDEwMjQ0NDgwMH0."
             "2vRMXNH4cCr07fqb-xTuzh0YLHB-cnfs3B0A-onQ6fI")
    db.one(app.state.pool, """INSERT INTO users (id, username, email, password_hash)
           OVERRIDING SYSTEM VALUE VALUES (900000, 'legacy', 'old@example.org', %s) RETURNING id""", (hashed,))
    assert client.get("/api/auth/me", headers=bearer(token)).json()["user"]["username"] == "legacy"
    assert client.post("/api/auth/login", data={"username": "Legacy", "password": "test-старый"}).is_success
    db.one(app.state.pool, "DELETE FROM users WHERE username='legacy' RETURNING id")


def test_passwords(client):
    user_id, headers = register(client, "Kirill", "admin")
    assert client.get("/api/auth/me", headers=headers).json()["user"]["role"] == "user"
    assert client.post("/api/auth/register", json={
        "username": "kirill", "email": "x@example.org", "password": "password"}).status_code == 409
    assert len(client.post("/api/auth/register", json={}).json()["errors"]) == 3
    assert client.get("/api/auth/me").status_code == 401
    assert client.get("/api/auth/me", headers=bearer("bad")).json()["code"] == "TOKEN_INVALID"
    expired = jwt.encode({"id": user_id, "exp": 1}, SECRET, algorithm="HS256")
    assert client.get("/api/auth/me", headers=bearer(expired)).json()["code"] == "TOKEN_EXPIRED"
    assert client.post("/api/auth/change-password", headers=headers, json={
        "currentPassword": "password", "newPassword": "changed"}).is_success
    email = "kirill@example.org"
    assert client.post("/api/auth/login", json={"email": email, "password": "password"}).status_code == 401
    assert client.post("/api/auth/login", json={"identifier": email, "password": "changed"}).is_success
    assert client.post("/api/auth/forgot-password", json={"email": email}).status_code == 503
    db.set_reset_token(app.state.pool, email, "once", datetime.now(timezone.utc) + timedelta(minutes=5))
    for expected in (200, 400):
        assert client.post("/api/auth/reset-password", json={
            "token": "once", "newPassword": "reset-pass"}).status_code == expected
    assert client.post("/api/auth/login", json={"username": "kirill", "password": "reset-pass"}).is_success
    assert client.post("/api/auth/logout", headers=headers).is_success
    assert db.update_balance(app.state.pool, user_id, 10)
    assert not db.update_balance(app.state.pool, user_id, -11)


def test_profiles_and_messages(client):
    first, a = register(client, "Singer", "artist")
    second, b = register(client, "Listener")
    _, c = register(client, "Other")
    assert client.get("/api/users/artists").json()["artists"][0]["id"] == first
    image = "data:image/webp;base64,YWJj"
    profile = {"displayName": " Артист ", "bio": "Биты", "avatarUrl": image, "bannerUrl": image}
    assert client.put("/api/users/profile", headers=a, json=profile).json()["user"]["display_name"] == "Артист"
    assert client.put("/api/users/profile", headers=a, json={"avatarUrl": "bad"}).status_code == 400
    public = client.get("/api/users/" + first).json()["user"]
    assert public["banner_url"] == image and not {"email", "password_hash", "balance"}.intersection(public)
    assert client.get("/api/users", params={"search": "sing"}).json()["users"][0]["id"] == first
    assert client.get("/api/users/99999").status_code == 404
    url = "/api/users/messages"
    assert client.get(url).status_code == 401
    for recipient, status in [(first, 400), ("99999", 404), (second, 201)]:
        result = client.post(url, headers=a, json={"recipientId": recipient, "message": " Привет! "})
        assert result.status_code == status
    for headers in (a, b):
        message = client.get(url, headers=headers).json()["messages"][0]
        assert message["sender_display_name"] == "Артист" and message["message"] == "Привет!"
        assert message["recipient_id"] == second
    assert client.get(url, headers=c).json()["messages"] == []
    for _ in range(11):
        result = client.post(url, headers=a, json={"recipientId": first, "message": "test"})
    assert result.status_code == 429

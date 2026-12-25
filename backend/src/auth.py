from typing import Annotated

from fastapi import APIRouter, Depends
from psycopg.errors import UniqueViolation
from pydantic import BaseModel, Field, StringConstraints

from .common import ApiError, Pool, rate_limit, serialize
from .db import one
from .security import User, hash_password, issue_token, matches

router = APIRouter(prefix="/api/auth", tags=["Авторизация"])
limited = [Depends(rate_limit(30, 900, "Слишком много попыток входа с этого IP-адреса. Пожалуйста, повторите позже"))]
Email = Annotated[str, StringConstraints(strip_whitespace=True, max_length=100, pattern=r"^[^\s@]+@[^\s@]+\.[^\s@]+$")]
Password = Annotated[str, Field(min_length=6)]


class Register(BaseModel):
    username: Annotated[str, StringConstraints(strip_whitespace=True, pattern=r"^[a-zA-Z0-9_]{3,30}$")]
    email: Email
    password: Password
    displayName: str | None = Field(None, max_length=100)
    role: str = "user"


class Login(BaseModel):
    identifier: str | None = None
    username: str | None = None
    email: str | None = None
    password: str = ""


class Forgot(BaseModel):
    email: Email


class Reset(BaseModel):
    token: str = Field(min_length=1)
    newPassword: Password


class Change(BaseModel):
    currentPassword: str
    newPassword: Password


def account(row, *, bio=False, full=False):
    user = serialize(row)
    data = {key: user[key] for key in ("id", "username", "email", "role", "balance")}
    data.update(displayName=user["display_name"], avatarUrl=user["avatar_url"])
    if bio or full:
        data["bio"] = user["bio"]
    if full:
        data.update(bannerUrl=user["banner_url"], createdAt=user["created_at"])
    return data


@router.post("/register", status_code=201, dependencies=limited)
def register(data: Register, pool: Pool):
    username, email = data.username.lower(), data.email.lower()
    try:
        user = one(pool, """
            INSERT INTO users (username, email, password_hash, display_name, role)
            VALUES (%s, %s, %s, %s, %s)
            RETURNING id, username, email, display_name, role, balance, avatar_url
        """, (username, email, hash_password(data.password), data.displayName or data.username,
              "artist" if data.role == "artist" else "user"))
    except UniqueViolation:
        if one(pool, "SELECT id FROM users WHERE email = %s", (email,)):
            raise ApiError(409, "Пользователь с таким email уже зарегистрирован.")
        raise ApiError(409, "Пользователь с таким именем уже существует. Выберите другое.")
    return dict(success=True, message="Регистрация прошла успешно!", token=issue_token(user), user=account(user))


@router.post("/login", dependencies=limited)
def login(data: Login, pool: Pool):
    identifier = (data.identifier or data.email or data.username or "").strip().lower()
    if not identifier:
        raise ApiError(400, "Укажите email или имя пользователя для входа.")
    if not data.password.strip():
        raise ApiError(400, "Введите пароль.")
    user = one(pool, """SELECT id, username, email, password_hash, display_name, role, balance, avatar_url, bio
                        FROM users WHERE email = %s OR username = %s LIMIT 1""", (identifier, identifier))
    if not user or not matches(data.password, user["password_hash"]):
        raise ApiError(401, "Неверный логин (email) или пароль.")
    return dict(success=True, message="Успешная авторизация!", token=issue_token(user), user=account(user, bio=True))


@router.get("/me")
def me(user: User):
    return dict(success=True, user=account(user, full=True))


@router.post("/logout")
def logout():
    return dict(success=True, message="Вы успешно вышли из системы.")


@router.post("/forgot-password", dependencies=limited)
def forgot_password(data: Forgot):
    raise ApiError(503, "Восстановление пароля по email пока не настроено. Обратитесь в поддержку.")


@router.post("/reset-password", dependencies=limited)
def reset_password(data: Reset, pool: Pool):
    updated = one(pool, """
        UPDATE users SET password_hash = %s, reset_token = NULL, reset_token_expires = NULL
        WHERE id = (SELECT id FROM users WHERE reset_token = %s LIMIT 1)
          AND reset_token = %s AND reset_token_expires > CURRENT_TIMESTAMP RETURNING id
    """, (hash_password(data.newPassword), data.token, data.token))
    if not updated:
        raise ApiError(400, "Ссылка для сброса пароля недействительна или срок её действия истек.")
    return dict(success=True, message="Пароль успешно изменен! Теперь вы можете войти с новым паролем.")


@router.post("/change-password")
def change_password(data: Change, user: User, pool: Pool):
    old = one(pool, "SELECT password_hash FROM users WHERE id = %s", (user["id"],))
    if not old or not matches(data.currentPassword, old["password_hash"]):
        raise ApiError(400, "Неверный текущий пароль.")
    updated = one(pool, """UPDATE users SET password_hash = %s, reset_token = NULL, reset_token_expires = NULL
                           WHERE id = %s AND password_hash = %s RETURNING id""",
                  (hash_password(data.newPassword), user["id"], old["password_hash"]))
    if not updated:
        raise ApiError(400, "Неверный текущий пароль.")
    return dict(success=True, message="Пароль успешно обновлен.")

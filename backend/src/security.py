import os
import time
from typing import Annotated

import bcrypt
import jwt
from fastapi import Depends, Request
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from .common import ApiError, Pool
from .config import jwt_lifetime
from .db import one


def hash_password(password):
    # Preserve bcryptjs semantics for existing passwords, including UTF-8.
    return bcrypt.hashpw(password.encode()[:72], bcrypt.gensalt(rounds=10)).decode()


def matches(password, hashed):
    return bcrypt.checkpw(password.encode()[:72], hashed.encode())


def issue_token(user):
    now = int(time.time())
    claims = {key: user[key] for key in ("username", "email", "role")}
    claims.update(id=str(user["id"]), iat=now, exp=now + jwt_lifetime())
    return jwt.encode(claims, os.environ["JWT_SECRET"], algorithm="HS256")


def current_user(request: Request, pool: Pool,
                 auth: Annotated[HTTPAuthorizationCredentials | None, Depends(HTTPBearer(auto_error=False))]):
    token = auth.credentials if auth else request.cookies.get("token")
    if not token:
        raise ApiError(401, "Требуется авторизация (отсутствует токен).")
    try:
        claims = jwt.decode(token, os.environ["JWT_SECRET"], algorithms=["HS256"],
                            options={"require": ["exp", "id"]})
        user_id = int(claims["id"])
        if not 0 < user_id < 2**63:
            raise ValueError
    except jwt.ExpiredSignatureError:
        raise ApiError(401, "Срок действия сессии истек. Пожалуйста, выполните вход повторно.",
                       code="TOKEN_EXPIRED")
    except (jwt.InvalidTokenError, ValueError, TypeError):
        raise ApiError(401, "Недействительный токен авторизации.", code="TOKEN_INVALID")
    user = one(pool, """SELECT id, username, email, display_name, bio, avatar_url, banner_url,
                        role, balance, created_at FROM users WHERE id = %s""", (user_id,))
    if not user:
        raise ApiError(401, "Пользователь не найден или был удален.")
    return user


User = Annotated[dict, Depends(current_user)]


def require_role(*roles):
    def check(user: User):
        if roles and user["role"] not in roles:
            raise ApiError(403, "Недостаточно прав для выполнения этого действия.")
        return user
    return check

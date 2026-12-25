import re
from typing import Annotated

from fastapi import APIRouter, Depends
from pydantic import BaseModel, Field, StringConstraints

from .common import ApiError, Pool, rate_limit, serialize
from .db import many, one
from .security import User

router = APIRouter(prefix="/api/users", tags=["Пользователи и сообщения"])
message_limit = rate_limit(10, 600, "Слишком много сообщений. Попробуйте ещё раз через несколько минут.")
image_pattern = re.compile(r"data:image/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}")


class Profile(BaseModel):
    displayName: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=100)] = Field(default="")
    bio: str = Field(default="", max_length=1600)
    avatarUrl: str | None = None
    bannerUrl: str | None = None


class Message(BaseModel):
    recipientId: int = Field(gt=0, le=2**53 - 1)
    message: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=2000)]


@router.get("/artists")
def artists(pool: Pool, limit: int = 12):
    rows = many(pool, """SELECT id, username, display_name, avatar_url, bio, role, created_at
                         FROM users WHERE role IN ('artist', 'admin') ORDER BY created_at DESC LIMIT %s""",
                (max(0, limit),))
    return dict(success=True, count=len(rows), artists=[serialize(row) for row in rows])


@router.get("")
@router.get("/", include_in_schema=False)
def directory(pool: Pool, search: str = "", limit: int = 24):
    term = f"%{search.strip()[:80]}%"
    rows = many(pool, """SELECT id, username, display_name, avatar_url, bio, role, created_at
                         FROM users WHERE username ILIKE %s OR display_name ILIKE %s
                         ORDER BY created_at DESC LIMIT %s""",
                (term, term, min(50, max(1, limit or 24))))
    return dict(success=True, count=len(rows), users=[serialize(row) for row in rows])


@router.get("/messages")
def messages(user: User, pool: Pool):
    rows = many(pool, """
        SELECT m.id, m.sender_id, m.recipient_id, m.message, m.created_at,
               s.username AS sender_username, COALESCE(s.display_name, s.username) AS sender_display_name,
               s.avatar_url AS sender_avatar_url, r.username AS recipient_username,
               COALESCE(r.display_name, r.username) AS recipient_display_name
        FROM contact_messages m
        JOIN users s ON s.id = m.sender_id
        JOIN users r ON r.id = m.recipient_id
        WHERE m.sender_id = %s OR m.recipient_id = %s ORDER BY m.created_at DESC LIMIT 100
    """, (user["id"], user["id"]))
    return dict(success=True, messages=[serialize(row) for row in rows])


@router.post("/messages", status_code=201)
def send_message(data: Message, user: User, pool: Pool, limited=Depends(message_limit)):
    if data.recipientId == user["id"]:
        raise ApiError(400, "Нельзя отправить сообщение самому себе.")
    row = one(pool, """INSERT INTO contact_messages (sender_id, recipient_id, message)
                       SELECT %s, id, %s FROM users WHERE id = %s
                       RETURNING id, sender_id, recipient_id, message, created_at""",
              (user["id"], data.message, data.recipientId))
    if not row:
        raise ApiError(404, "Автор не найден.")
    return dict(success=True, message="Сообщение отправлено автору.", contactMessage=serialize(row))


@router.put("/profile")
def update_profile(data: Profile, user: User, pool: Pool):
    for image, label in [(data.avatarUrl, "Аватар"), (data.bannerUrl, "Баннер")]:
        if image and len(image) > 2_000_000:
            raise ApiError(400, f"{label}: изображение слишком большое.")
        if image and not image_pattern.fullmatch(image):
            raise ApiError(400, f"{label}: загрузите изображение JPG, PNG или WebP.")
    fields = data.model_dump(exclude_unset=True)
    row = one(pool, """
        UPDATE users SET display_name = COALESCE(%s, display_name), bio = COALESCE(%s, bio),
            avatar_url = CASE WHEN %s THEN %s ELSE avatar_url END,
            banner_url = CASE WHEN %s THEN %s ELSE banner_url END, updated_at = CURRENT_TIMESTAMP
        WHERE id = %s
        RETURNING id, username, email, display_name, bio, avatar_url, banner_url, role, balance, created_at, updated_at
    """, (fields.get("displayName"), fields.get("bio"), "avatarUrl" in fields, data.avatarUrl or None,
          "bannerUrl" in fields, data.bannerUrl or None, user["id"]))
    return dict(success=True, message="Профиль успешно обновлен!", user=serialize(row))


@router.get("/{id}")
def profile(id: int, pool: Pool):
    row = one(pool, """SELECT id, username, display_name, bio, avatar_url, banner_url, role, created_at
                       FROM users WHERE id = %s""", (id,))
    if not row:
        raise ApiError(404, "Пользователь не найден.")
    return dict(success=True, user=serialize(row))

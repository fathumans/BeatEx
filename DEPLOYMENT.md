# Публикация BeatEx

Сайт публикуется отдельно от API. Файл `render.yaml` задаёт запуск FastAPI в Python на Render. База PostgreSQL создаётся отдельно. Секреты не добавляются в репозиторий и не передаются во фронтенд.

## Backend

1. Создайте в Aiven бесплатный PostgreSQL сервис (`beatex-postgres`, план **Free**) и дождитесь статуса Running. План Free предоставляет 1 GB RAM и 1 GB storage, не требует карты и может выключаться после простоя.
2. В Render создайте Blueprint из репозитория BeatEx. Render прочитает `render.yaml` и создаст API `beatex-api`.
3. В Environment сервиса задайте `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` и `DB_SSL_CA` из Aiven. Для Aiven database name обычно `defaultdb`; вставьте CA certificate полностью в `DB_SSL_CA`. `JWT_SECRET` Render сгенерирует самостоятельно.
4. Backend создаёт таблицы при запуске, если база доступна. Проверьте `https://<адрес-api>/api/health`: ответ должен содержать `"status":"healthy"` и `"database":"connected"`.

Render использует бесплатный тариф API, который засыпает после бездействия; первый запрос после сна может ждать запуска. Клиент передаёт пароль по HTTPS и хранит JWT в localStorage. Сервер хранит хеш пароля в PostgreSQL. При замене существующего API перенесите прежний JWT_SECRET, чтобы сохранить активные сессии.

## Frontend

После создания API возьмите его публичный HTTPS адрес и задайте `VITE_API_URL` перед production-сборкой. Это только адрес API, не ключ и не пароль. База, пароль БД и `JWT_SECRET` должны оставаться в переменных окружения backend.

```sh
VITE_API_URL=https://<адрес-api> npm run build
```

Загрузите содержимое `dist/` в Cloudflare Pages. У Render задайте `CLIENT_URL=https://beatex.pages.dev`; в продакшене API разрешает браузерные запросы только с этого origin.

Не помещайте секреты в `VITE_*`, исходники фронтенда, `dist/` или GitHub.

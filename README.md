# BeatEx

Музыкальная платформа на React, FastAPI и PostgreSQL. Пользователи могут регистрироваться, редактировать профили, искать участников и обмениваться сообщениями.

## Локальный запуск на macOS

Нужны Node.js с npm для фронтенда, Python 3.11+ и запущенный PostgreSQL. Проверено с Node.js 22, Python 3.14 и PostgreSQL 17. Все команды выполняются из корня репозитория.

### Установка на новом компьютере

```bash
npm ci
python3 -m venv backend/.venv
backend/.venv/bin/python -m pip install -r backend/requirements.txt
cp -n backend/.env.example backend/.env
```

При первом запуске создайте базу командой `createdb beatex_db`, если её ещё нет. В `backend/.env` укажите пользователя и пароль PostgreSQL. Для стандартной установки Homebrew имя пользователя можно узнать командой `whoami`. Сгенерируйте значение `JWT_SECRET` командой `openssl rand -hex 64`.

При переходе со старого API сохраните существующие базу и `backend/.env`, включая `JWT_SECRET`. Повторная регистрация не нужна. Команда `npm run db:init` создаёт недостающие таблицы, при запуске API это также происходит автоматически.

### Ежедневный запуск

В первой вкладке терминала запустите FastAPI с автоперезагрузкой.

```bash
npm run server
```

Во второй запустите React.

```bash
npm run dev
```

- [Сайт](http://localhost:5173)
- [Swagger UI](http://127.0.0.1:5001/docs)
- [Проверка подключения через Vite](http://localhost:5173/api/health)

Остановить процессы можно через Control+C в каждой вкладке. Vite отправляет запросы `/api` на порт 5001. Если порт 5173 или 5001 уже занят, проверьте [состояние BeatEx](http://localhost:5173/api/health). Если получен ответ `healthy`, откройте [сайт](http://localhost:5173). Повторно запускать серверы не нужно.

Подробнее в [руководстве по FastAPI](backend/README.md) и [инструкции по публикации](DEPLOYMENT.md).

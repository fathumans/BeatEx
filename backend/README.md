# BeatEx API

FastAPI обрабатывает HTTP-запросы от React. Uvicorn запускает сервер, Pydantic проверяет входные данные, Psycopg выполняет параметризованные SQL-запросы к PostgreSQL. Данные хранятся в существующих таблицах `users`, `tracks` и `contact_messages`.

## Запуск без npm

После [установки зависимостей](../README.md) выполните из корня проекта:

```bash
cd backend
.venv/bin/python run.py --reload
```

Без `--reload` сервер запускается без перезагрузки при правках. Для отдельной инициализации таблиц выполните `.venv/bin/python -m src.db` из папки backend. Файл `.env` читается из этой же папки. Настройки окружения процесса имеют приоритет.

## Что показать на защите

| Файл | Назначение |
| --- | --- |
| [run.py](run.py) | Запуск Uvicorn на порту из PORT |
| [src/app.py](src/app.py) | Приложение FastAPI, подключение маршрутов, CORS, обработка ошибок, проверка БД |
| [src/config.py](src/config.py) | Чтение настроек окружения и срока действия токенов |
| [src/auth.py](src/auth.py) | Регистрация, вход, сессия и смена пароля |
| [src/security.py](src/security.py) | Хеширование bcrypt, создание и проверка JWT, определение текущего пользователя |
| [src/users.py](src/users.py) | Профили, поиск участников, список артистов, переписка |
| [src/common.py](src/common.py) | Общая обработка данных и ограничение частоты запросов |
| [src/db/__init__.py](src/db/__init__.py) | Пул соединений, запуск схемы, получение строк из БД |
| [src/db/schema.sql](src/db/schema.sql) | Определения таблиц, связей и индексов |
| [tests/test_api.py](tests/test_api.py) | Интеграционные тесты с локальной PostgreSQL |

Пример прохождения запроса при отправке сообщения

1. В React компонент `ContactDialog.tsx` вызывает `authService.sendContactMessage()`.
2. В `POST /api/users/messages` приходят `recipientId`, `message` и заголовок `Authorization: Bearer <JWT>`.
3. FastAPI проверяет тело запроса по модели `Message`. Зависимость `current_user` проверяет токен и загружает отправителя из базы.
4. Обработчик `send_message` проверяет получателя и сохраняет строку в `contact_messages`. Ответ имеет код 201.
5. Страница `messages.tsx` запрашивает `GET /api/users/messages`. Запрос к базе выбирает до 100 последних сообщений, где текущий пользователь является отправителем или получателем.

## Маршруты

[Swagger UI](http://127.0.0.1:5001/docs) показывает все операции. Для проверки защищённых маршрутов получите поле `token` при входе и вставьте его в **Authorize** без префикса Bearer. Используйте тестовый аккаунт. Запросы из Swagger изменяют текущую базу.

| Метод и путь | Действие |
| --- | --- |
| GET / | Информация об API |
| GET /api/ping | Проверка процесса |
| GET /api/health | Проверка соединения с PostgreSQL |
| POST /api/auth/register | Регистрация по username, email и password. Поддерживаются роли user и artist |
| POST /api/auth/login | Вход по identifier, username или email и паролю |
| GET /api/auth/me | Текущий профиль |
| POST /api/auth/logout | Подтверждение выхода. Клиент удаляет локальную сессию |
| POST /api/auth/change-password | Смена пароля с указанием текущего |
| POST /api/auth/forgot-password | Возвращает 503, отправка писем не подключена |
| POST /api/auth/reset-password | Смена пароля по действующему одноразовому токену |
| GET /api/users | Поиск по имени с параметрами search и limit |
| GET /api/users/artists | Список артистов и администраторов |
| GET /api/users/{id} | Публичный профиль |
| PUT /api/users/profile | Изменение имени, описания, аватара и баннера |
| POST /api/users/messages | Отправка сообщения |
| GET /api/users/messages | Входящие и исходящие сообщения |

API принимает JSON. Лимит тела запроса составляет 4 МиБ. Аватар и баннер передаются как data URL для JPEG, PNG или WebP до 2 млн символов каждый. Счётчики запросов хранятся в памяти процесса. Для регистрации, входа и восстановления действует общий лимит 30 запросов за 15 минут на IP, для отправки сообщений 10 за 10 минут.

## Проверка

Из папки backend при запущенной локальной PostgreSQL:

```bash
.venv/bin/python -m pip install -r requirements-dev.txt
.venv/bin/python -m pytest -q
```

Тесты создают и удаляют собственную временную схему. Пользователю PostgreSQL нужно право CREATE на базу. В production запуск тестов заблокирован.

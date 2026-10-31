# 🎵 BeatEx Backend API

Серверная часть для музыкальной платформы **BeatEx** с полноценной аутентификацией и базой данных **MySQL**.

---

## 🛠 Технологический стек

- **Среда выполнения:** Node.js (ES Modules)
- **Фреймворк:** Express.js
- **База данных:** MySQL 8.x (`mysql2` пул соединений с поддержкой Promises и Prepared Statements)
- **Безопасность:**
  - Пароли: `bcryptjs` (хеширование с солью)
  - Авторизация: `jsonwebtoken` (JWT Bearer tokens)
  - Защита заголовков: `helmet`
  - Защита от брутфорса: `express-rate-limit`
  - Междоменные запросы: `cors`

---

## 📁 Структура проекта

```
backend/
├── .env                  # Локальные переменные окружения
├── .env.example          # Шаблон переменных окружения
├── package.json          # Зависимости и npm-скрипты
├── README.md             # Документация backend
└── src/
    ├── app.js            # Настройка Express, CORS, Helmet, Rate Limiter
    ├── index.js          # Точка входа, запуск HTTP-сервера
    ├── config/
    │   └── db.js         # Пул соединений MySQL2
    ├── controllers/
    │   ├── authController.js  # Регистрация, вход, me, logout, сброс пароля
    │   └── userController.js  # Профиль пользователя, список артистов
    ├── middlewares/
    │   ├── authMiddleware.js       # Проверка JWT токена и ролей
    │   ├── validationMiddleware.js # Валидация входных данных
    │   └── errorHandler.js        # Централизованная обработка ошибок
    ├── models/
    │   └── userModel.js      # Запросы к MySQL (CRUD для пользователей)
    ├── routes/
    │   ├── authRoutes.js     # Маршруты /api/auth/*
    │   └── userRoutes.js     # Маршруты /api/users/*
    └── db/
        ├── schema.sql        # DDL структура БД (users, tracks, tokens)
        └── initDb.js         # Автоматическая инициализация БД и таблиц
```

---

## ⚙️ Установка и запуск

### 1. Установка зависимостей
Перейдите в папку `backend` и выполните установку:
```bash
cd backend
npm install
```

### 2. Настройка подключения к MySQL (.env)
Скопируйте файл конфигурации:
```bash
cp .env.example .env
```
Откройте файл `.env` и настройте параметры вашей MySQL базы данных:
```env
PORT=5001
NODE_ENV=development

# Настройки MySQL
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=ваш_пароль_mysql
DB_NAME=beatex_db

# Секрет для генерации JWT токенов
JWT_SECRET=super_secret_beatex_jwt_key_change_in_production_123456
JWT_EXPIRES_IN=7d

# URL клиентского приложения (Vite)
CLIENT_URL=http://localhost:5173
```

### 3. Автоматическая инициализация базы данных
Скрипт автоматически создаст базу данных `beatex_db`, все таблицы, индексы и тестового пользователя-продюсера:
```bash
npm run db:init
```

Тестовый аккаунт, созданный по умолчанию:
- **Email:** `producer@beatex.com`
- **Username:** `demo_producer`
- **Пароль:** `password123`

### 4. Запуск сервера разработки
```bash
npm run dev
```
Сервер будет доступен по адресу: `http://localhost:5001`

---

## 📡 Спецификация API

### 1. Аутентификация (`/api/auth`)

#### 📝 Регистрация (`POST /api/auth/register`)
Создает нового пользователя в MySQL. Поддерживает роли `user` и `artist`.
```json
// Запрос:
POST /api/auth/register
Content-Type: application/json

{
  "username": "soundmaster",
  "email": "master@sound.com",
  "password": "secretpassword",
  "role": "artist" // опционально: "user" или "artist"
}

// Ответ (201 Created):
{
  "success": true,
  "message": "Регистрация прошла успешно!",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 2,
    "username": "soundmaster",
    "email": "master@sound.com",
    "displayName": "soundmaster",
    "role": "artist",
    "balance": "0.00",
    "avatarUrl": "/src/assets/AritistAvatar.png"
  }
}
```

---

#### 🔑 Вход в систему (`POST /api/auth/login`)
Поддерживает вход как по **email**, так и по **username** (в поле `identifier` либо `email` / `username`).
```json
// Запрос:
POST /api/auth/login
Content-Type: application/json

{
  "identifier": "soundmaster", // или master@sound.com
  "password": "secretpassword"
}

// Ответ (200 OK):
{
  "success": true,
  "message": "Успешная авторизация!",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 2,
    "username": "soundmaster",
    "email": "master@sound.com",
    "displayName": "soundmaster",
    "role": "artist",
    "balance": "0.00",
    "avatarUrl": "/src/assets/AritistAvatar.png"
  }
}
```

---

#### 👤 Текущий пользователь (`GET /api/auth/me`)
Возвращает профиль авторизованного пользователя. Требует передачи JWT в заголовке `Authorization`.
```http
GET /api/auth/me
Authorization: Bearer <ваш_jwt_токен>
```
```json
// Ответ (200 OK):
{
  "success": true,
  "user": {
    "id": 2,
    "username": "soundmaster",
    "email": "master@sound.com",
    "displayName": "soundmaster",
    "role": "artist",
    "balance": "0.00",
    "avatarUrl": "/src/assets/AritistAvatar.png",
    "bio": null,
    "createdAt": "2026-10-31T00:00:00.000Z"
  }
}
```

---

#### 🔒 Сброс пароля (`POST /api/auth/forgot-password`)
Генерирует временный токен восстановления (действует 1 час).
```json
POST /api/auth/forgot-password
Content-Type: application/json

{
  "email": "master@sound.com"
}
```

---

#### 🔄 Подтверждение сброса пароля (`POST /api/auth/reset-password`)
```json
POST /api/auth/reset-password
Content-Type: application/json

{
  "token": "токен_из_письма_или_ответа",
  "newPassword": "newSecretPassword123"
}
```

---

#### 🚪 Выход (`POST /api/auth/logout`)
```json
POST /api/auth/logout
```

---

### 2. Пользователи и артисты (`/api/users`)

- `GET /api/users/artists` — Получить список активных артистов платформы BeatEx.
- `GET /api/users/:id` — Получить публичный профиль артиста/пользователя по ID.
- `PUT /api/users/profile` *(требует Bearer токен)* — Обновить имя, биографию (`bio`), аватарку (`avatarUrl`).

---

## 🧪 Примеры cURL для проверки

```bash
# 1. Проверка работоспособности
curl http://localhost:5001/api/health

# 2. Регистрация нового пользователя
curl -X POST http://localhost:5001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"beatmaker99","email":"beat@music.com","password":"mypassword123"}'

# 3. Вход в систему
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"identifier":"beatmaker99","password":"mypassword123"}'
```

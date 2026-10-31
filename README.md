# 🎵 BeatEx Platform

Музыкальная платформа для покупки, продажи и прослушивания битов, лупов и сэмплов.

---

## 🚀 Инструкция по запуску для разработчиков

### 1. Клонирование репозитория
```bash
git clone https://github.com/fathumans/BeatEx.git
cd BeatEx
```

### 2. Установка зависимостей
Установите зависимости для фронтенда и бэкенда:
```bash
# 1. Зависимости фронтенда:
npm install

# 2. Зависимости бэкенда:
cd backend
npm install
cd ..
```

### 3. Настройка базы данных (MySQL)
1. Убедитесь, что у вас установлен и запущен MySQL сервер (`brew services start mysql` на Mac).
2. Скопируйте шаблон переменных окружения:
   ```bash
   cp backend/.env.example backend/.env
   ```
3. Откройте `backend/.env` и при необходимости укажите ваш пароль от MySQL (`DB_PASSWORD=...`).
4. Запустите автоматическую инициализацию базы данных:
   ```bash
   npm run db:init
   ```
   *Скрипт сам создаст базу данных `beatex_db`, таблицы и тестового пользователя (`demo_producer` / `password123`).*

---

## 💻 Запуск проекта в режиме разработки

Откройте 2 вкладки терминала (или используйте вкладку **npm** в WebStorm):

```bash
# Вкладка 1 (Backend API - порт 5001):
npm run server

# Вкладка 2 (Frontend Vite - порт 5173):
npm run dev
```

* 🌐 **Фронтенд:** [http://localhost:5173](http://localhost:5173)
* 📡 **Бэкенд:** [http://localhost:5001](http://localhost:5001)

Подробная документация по эндпоинтам API находится в файле [`backend/README.md`](backend/README.md).

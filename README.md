# GameNews Nexus

Киберпанк-каталог игр и игровых новостей на NuxtJS. Проект включает публичный рекламный сайт и SPA-админку с имитацией авторизации, CRUD, Pinia, Vuex и PrimeVue.

## Стек

- Nuxt 3 / Vue 3 / TypeScript
- Pinia для основных данных
- Vuex для UI-событий и демонстрации второго store
- PrimeVue + PrimeIcons
- RAWG API для игр и GNews API для новостей
- localStorage для mock CRUD-данных админки

## Возможности

- Публичные страницы: главная, каталог, новости, о сервисе, контакты
- Админка: dashboard, игры, новости, категории, пользователи, настройки
- CRUD для игр, новостей, категорий и пользователей
- Realtime-поиск, фильтры, таблицы, карточки, формы
- Skeleton loading, empty states, custom 404, toasts
- Cyberpunk UI: glassmorphism, gradients, hover effects, анимации
- Адаптивная верстка

## Запуск

```bash
npm install
npm run dev
```

Приложение откроется на `http://localhost:3000`.

## Доступ в админку

- URL: `/admin`
- Email: `admin@nexus.local`
- Пароль: `1234`

Авторизация имитируется: подойдет любой email и пароль от 4 символов.

## API-ключи

Ключи уже прописаны в `nuxt.config.ts`, но для продакшена лучше вынести их в `.env`:

```bash
NUXT_PUBLIC_RAWG_API_KEY=your_rawg_key
NUXT_PUBLIC_NEWS_API_KEY=your_gnews_key
```

## Репозиторий

После проверки проект можно опубликовать:

```bash
git init
git add .
git commit -m "Initial Nuxt cyberpunk game news service"
git branch -M main
git remote add origin <your-repository-url>
git push -u origin main
```

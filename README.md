# ZELVO™ — Портфолио графического и UI/UX дизайнера

Сайт-портфолио независимой дизайн-практики **ZELVO™**: айдентика, брендинг, инфографика и проектирование цифровых интерфейсов.

- **Демо (GitHub Pages):** https://github.io
- **Telegram для связи:** [@Dimkar22](https://t.me)
- **Telegram-канал:** [@zelvo22](https://t.me)

## Технологический стек

- **Core:** React 19, TypeScript, Vite
- **Стили и анимации:** Tailwind CSS v4, Framer Motion, Lucide React
- **Роутинг:** `react-router-dom` (`BrowserRouter` с SPA-редиректом через `public/404.html` для корректной работы чистых URL на GitHub Pages)

## Структура проекта

```text
├── public/               # Статические ассеты (favicon.svg, og-image.jpg, обложки кейсов, 404.html)
├── src/
│   ├── components/       # UI-компоненты (Navbar, ProjectCard, OrderModal, ZLogo и др.)
│   ├── data/
│   │   ├── contacts.ts   # Единый конфиг контактов и мессенджеров
│   │   └── projects.ts   # Кейсы портфолио, описания и галереи
│   ├── pages/            # Страницы (Home, Works, About, Pricing, Contact, NotFound)
│   ├── App.tsx           # Маршрутизация и общий каркас
│   └── main.tsx          # Точка входа
├── index.html            # SEO-метатеги, Open Graph и скрипт восстановления пути SPA
└── vite.config.ts        # Конфигурация сборки с base: '/zelvo-portfolio/'
```
## Локальный запуск

1. Установите зависимости:
   ```bash
   npm install
   ```

2. Запустите сервер разработки:
   ```bash
   npm run dev
   ```

3. Соберите продакшн-версию для проверки:
   ```bash
   npm run build
   ```

## Деплой на GitHub Pages

Деплой настроен через **GitHub Actions** (`.github/workflows/main.yml`):
- Базовый путь в `vite.config.ts` должен оставаться `base: '/zelvo-portfolio/'`.
- При обновлении обложки `public/og-image.jpg` сбросить кэш превью в Telegram можно через бот [@WebpageBot](https://t.me) кнопкой **Update with content**.

# Турбо Полоса — Telegram Mini App

Готовый каркас для запуска в **Telegram Mini Apps (TMA)**:
- Подключён `telegram-web-app.js` и адаптер `tg-adapter.js` (`expand()`, `disableVerticalSwipes()`, `requestFullscreen()`, `HapticFeedback`, `CloudStorage` + `localStorage`).
- Удалены зависимости от GamePix и мок-рекламы; ежедневный бонус вынесен в кнопку `БОНУС +150 🪙`.
- Добавлен шаринг результата через `openTelegramLink` / `navigator.share`.

## Как подключить в BotFather
1. Залейте содержимое архива на HTTPS-хостинг (GitHub Pages, Cloudflare Pages, Vercel и т.д.).
2. Откройте `@BotFather` -> `/newapp` (или `/myapps`) -> укажите URL `index.html`.

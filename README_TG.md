# Turbo Lane — Telegram Mini App Build

## 1. Подключение рекламы
Откройте `tg-ads.js` и укажите ваши Block ID из рекламной сети для Telegram Mini Apps (например, Adsgram):
- `adsgramRewardedBlockId` — за награду (+150 монет)
- `adsgramInterstitialBlockId` — межстраничная после заезда

## 2. Хостинг (обязательно HTTPS)
Залейте содержимое папки `tg_build/` на любой HTTPS-хостинг (Cloudflare Pages, Vercel, Netlify, GitHub Pages или свой VPS с Nginx).

## 3. Подключение в @BotFather
1. Откройте `@BotFather` -> `/newapp` (или `/mybots` -> Bot Settings -> Menu Button / Configure Mini App).
2. Укажите ваш `https://...` URL.

## 4. Минимальный бот (Node.js / Telegraf пример)
```js
const { Telegraf, Markup } = require('telegraf');
const bot = new Telegraf(process.env.BOT_TOKEN);

bot.start((ctx) =>
  ctx.reply(
    'Запускай Turbo Lane!',
    Markup.inlineKeyboard([
      Markup.button.webApp('🏎️ Играть', 'https://YOUR-DOMAIN.example/')
    ])
  )
);

bot.launch();
```

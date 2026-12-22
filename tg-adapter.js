(() => {
  'use strict';

  const tg = (window.Telegram && window.Telegram.WebApp) ? window.Telegram.WebApp : null;

  function applySafeArea() {
    if (!tg) return;
    const top = (tg.contentSafeAreaInset && tg.contentSafeAreaInset.top) || (tg.safeAreaInset && tg.safeAreaInset.top) || 0;
    const bottom = (tg.contentSafeAreaInset && tg.contentSafeAreaInset.bottom) || (tg.safeAreaInset && tg.safeAreaInset.bottom) || 0;
    document.documentElement.style.setProperty('--tg-safe-top', top + 'px');
    document.documentElement.style.setProperty('--tg-safe-bottom', bottom + 'px');
  }

  function init() {
    if (!tg) return;
    try {
      tg.ready();
      tg.expand();
      if (typeof tg.disableVerticalSwipes === 'function') tg.disableVerticalSwipes();
      if (typeof tg.requestFullscreen === 'function' && tg.platform !== 'tdesktop' && tg.platform !== 'macos') {
        tg.requestFullscreen();
      }
      tg.setHeaderColor?.('#090d1a');
      tg.setBackgroundColor?.('#070b16');
      applySafeArea();
      tg.onEvent?.('viewportChanged', applySafeArea);
      tg.onEvent?.('safeAreaChanged', applySafeArea);
    } catch (_) {}
  }

  function getUser() {
    return (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) ? tg.initDataUnsafe.user : null;
  }

  function haptic(type = 'light') {
    if (!tg || !tg.HapticFeedback) return;
    try {
      if (type === 'error' || type === 'success') {
        tg.HapticFeedback.notificationOccurred(type);
      } else {
        tg.HapticFeedback.impactOccurred(type);
      }
    } catch (_) {}
  }

  function saveState(key, value) {
    const raw = JSON.stringify(value);
    try { localStorage.setItem(key, raw); } catch (_) {}
    if (tg && tg.CloudStorage && typeof tg.CloudStorage.setItem === 'function') {
      try { tg.CloudStorage.setItem(key, raw.slice(0, 4096)); } catch (_) {}
    }
  }

  function loadState(key, fallback, cb) {
    let localVal = fallback;
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) localVal = JSON.parse(raw);
    } catch (_) {}

    if (tg && tg.CloudStorage && typeof tg.CloudStorage.getItem === 'function') {
      try {
        tg.CloudStorage.getItem(key, (err, cloudRaw) => {
          if (!err && cloudRaw) {
            try {
              const parsed = JSON.parse(cloudRaw);
              cb(parsed);
              return;
            } catch (_) {}
          }
          cb(localVal);
        });
        return;
      } catch (_) {}
    }
    cb(localVal);
  }

  function shareScore(score, coins) {
    const text = `Я набрал ${score} очков и собрал ${coins} монет в «Турбо Полосе»!`;
    if (tg && typeof tg.shareMessage === 'function') {
      // Требует prepared message с бэкенда бота; фолбэк ниже
    }
    if (tg && typeof tg.openTelegramLink === 'function') {
      const url = 'https://t.me/share/url?url=' + encodeURIComponent(location.href) + '&text=' + encodeURIComponent(text);
      tg.openTelegramLink(url);
      return;
    }
    if (navigator.share) {
      navigator.share({ title: 'Турбо Полоса', text }).catch(() => {});
    }
  }

  window.TurboTG = { init, getUser, haptic, saveState, loadState, shareScore, raw: tg };
})();

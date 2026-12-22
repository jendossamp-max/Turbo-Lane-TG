(() => {
  'use strict';

  const TG_ADS_CONFIG = {
    rewardCoins: 150,
    interstitialCooldownMs: 45000,
    // Замените на реальные Block ID вашей рекламной сети для Telegram Mini Apps (например, Adsgram)
    adsgramRewardedBlockId: '',
    adsgramInterstitialBlockId: ''
  };

  let lastInterstitialAt = 0;

  function initTelegramWebApp() {
    const tg = window.Telegram && window.Telegram.WebApp;
    if (!tg) return null;
    try {
      tg.ready();
      tg.expand();
      if (typeof tg.disableVerticalSwipes === 'function') {
        tg.disableVerticalSwipes();
      }
      if (tg.setHeaderColor) tg.setHeaderColor('#0b1020');
      if (tg.setBackgroundColor) tg.setBackgroundColor('#0b1020');
    } catch (_e) {}
    return tg;
  }

  function setAudioPaused(paused) {
    if (window.__turboAudio && typeof window.__turboAudio.setAdPaused === 'function') {
      window.__turboAudio.setAdPaused(Boolean(paused));
    }
  }

  function showAdsgramRewarded(blockId) {
    return new Promise((resolve) => {
      if (!blockId || !window.Adsgram || typeof window.Adsgram.init !== 'function') {
        resolve({ shown: false, rewarded: false });
        return;
      }
      try {
        const controller = window.Adsgram.init({ blockId });
        controller.show()
          .then(() => resolve({ shown: true, rewarded: true }))
          .catch(() => resolve({ shown: true, rewarded: false }));
      } catch (_e) {
        resolve({ shown: false, rewarded: false });
      }
    });
  }

  window.TURBO_ADS_CONFIG = Object.assign({}, window.TURBO_ADS_CONFIG || {}, {
    provider: 'custom',
    rewardCoins: TG_ADS_CONFIG.rewardCoins,
    interstitialCooldownMs: TG_ADS_CONFIG.interstitialCooldownMs,
    async customRewarded(ctx) {
      setAudioPaused(true);
      try {
        const res = await showAdsgramRewarded(TG_ADS_CONFIG.adsgramRewardedBlockId);
        if (res.shown) {
          return { rewarded: Boolean(res.rewarded), coins: (ctx && ctx.rewardCoins) || TG_ADS_CONFIG.rewardCoins };
        }
        // Fallback таймер-модал для теста в браузере / до подключения Block ID
        if (typeof window.__turboOpenMockAdModal === 'function') {
          return await new Promise((resolve) => {
            window.__turboOpenMockAdModal({
              mode: 'rewarded',
              durationSec: 3,
              rewardCoins: (ctx && ctx.rewardCoins) || TG_ADS_CONFIG.rewardCoins,
              onComplete: (rewarded) => resolve({ rewarded: Boolean(rewarded), coins: TG_ADS_CONFIG.rewardCoins })
            });
          });
        }
        return { rewarded: true, coins: TG_ADS_CONFIG.rewardCoins };
      } finally {
        setAudioPaused(false);
      }
    },
    async customInterstitial() {
      const now = Date.now();
      if (now - lastInterstitialAt < TG_ADS_CONFIG.interstitialCooldownMs) {
        return { shown: false };
      }
      lastInterstitialAt = now;
      setAudioPaused(true);
      try {
        const res = await showAdsgramRewarded(TG_ADS_CONFIG.adsgramInterstitialBlockId);
        return { shown: Boolean(res.shown) };
      } finally {
        setAudioPaused(false);
      }
    }
  });

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', initTelegramWebApp);
  } else {
    initTelegramWebApp();
  }
})();

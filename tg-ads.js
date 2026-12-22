(() => {
  'use strict';

  const CONFIG = {
    platformId: 62556,
    rewardBlockId: '67172',
    interstitialBlockId: 'int-67173',
    enabled: true
  };

  let rewardController = null;
  let interstitialController = null;
  let lastInterstitialAt = 0;
  const INTERSTITIAL_COOLDOWN_MS = 25000;

  function ensureControllers() {
    if (!CONFIG.enabled) return false;
    const Adsgram = window.Adsgram;
    if (!Adsgram || typeof Adsgram.init !== 'function') {
      return false;
    }
    try {
      if (!rewardController && CONFIG.rewardBlockId) {
        rewardController = Adsgram.init({ blockId: String(CONFIG.rewardBlockId) });
      }
      if (!interstitialController && CONFIG.interstitialBlockId) {
        interstitialController = Adsgram.init({ blockId: String(CONFIG.interstitialBlockId) });
      }
      return true;
    } catch (err) {
      console.warn('[tg-ads] Adsgram init error:', err);
      return false;
    }
  }

  function setAudioPaused(paused) {
    const aud = window.__turboAudio;
    if (aud && typeof aud.setAdPaused === 'function') {
      aud.setAdPaused(Boolean(paused));
    }
  }

  async function showRewarded(options = {}) {
    const rewardCoins = Number(options.rewardCoins || 150);
    const ready = ensureControllers();
    if (!ready || !rewardController) {
      return { ok: false, rewarded: false, reason: 'sdk_not_ready' };
    }

    setAudioPaused(true);
    try {
      const res = await rewardController.show();
      const rewarded = Boolean(res && (res.done === true || res.success === true || res.rewarded === true));
      return { ok: true, rewarded, coins: rewarded ? rewardCoins : 0, raw: res };
    } catch (err) {
      console.warn('[tg-ads] Rewarded ad failed/closed:', err);
      return { ok: false, rewarded: false, error: err };
    } finally {
      setAudioPaused(false);
    }
  }

  async function showInterstitial(options = {}) {
    const force = Boolean(options && options.force);
    const now = Date.now();
    if (!force && now - lastInterstitialAt < INTERSTITIAL_COOLDOWN_MS) {
      return { ok: true, skipped: true, reason: 'cooldown' };
    }

    const ready = ensureControllers();
    if (!ready || !interstitialController) {
      return { ok: false, skipped: true, reason: 'sdk_not_ready' };
    }

    lastInterstitialAt = now;
    setAudioPaused(true);
    try {
      const res = await interstitialController.show();
      return { ok: true, raw: res };
    } catch (err) {
      console.warn('[tg-ads] Interstitial ad failed/closed:', err);
      return { ok: false, error: err };
    } finally {
      setAudioPaused(false);
    }
  }

  function getProvider() {
    if (!CONFIG.enabled) return 'disabled';
    if (window.Adsgram && typeof window.Adsgram.init === 'function') return 'adsgram';
    return 'none';
  }

  window.TurboLaneAds = {
    config: CONFIG,
    init: ensureControllers,
    showRewarded,
    showInterstitial,
    getProvider
  };

  window.TurboAds = Object.assign({}, window.TurboAds || {}, {
    getProvider,
    showRewarded,
    showInterstitial,
    notifyGameplayState() {}
  });
})();

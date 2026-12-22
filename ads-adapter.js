(() => {
  'use strict';

  function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async function showRewarded(placement = 'reward') {
    // Replace with Adsgram / Telegram ad provider in production
    await wait(600);
    return { ok: true, provider: 'tma_stub', placement };
  }

  async function showInterstitial(placement = 'interstitial') {
    await wait(300);
    return { ok: true, provider: 'tma_stub', placement };
  }

  window.TurboAds = {
    showRewarded,
    showInterstitial
  };
})();

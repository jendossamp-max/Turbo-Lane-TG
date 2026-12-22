(() => {
  'use strict';

  function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async function showRewarded(opts = {}) {
    const placement = typeof opts === 'string' ? opts : (opts.placement || 'reward');
    const rewardCoins = (typeof opts === 'object' && opts.rewardCoins) ? opts.rewardCoins : 150;

    if (window.TurboLaneAds && typeof window.TurboLaneAds.showRewarded === 'function') {
      const provider = window.TurboLaneAds.getProvider ? window.TurboLaneAds.getProvider() : 'none';
      if (provider === 'adsgram') {
        const res = await window.TurboLaneAds.showRewarded({ placement, rewardCoins });
        if (res && res.ok) {
          return { ok: true, rewarded: Boolean(res.rewarded), coins: res.rewarded ? rewardCoins : 0, provider: 'adsgram' };
        }
      }
    }

    await wait(250);
    return { ok: false, rewarded: false, coins: 0, provider: 'fallback' };
  }

  async function showInterstitial(opts = {}) {
    const placement = typeof opts === 'string' ? opts : (opts.placement || 'interstitial');

    if (window.TurboLaneAds && typeof window.TurboLaneAds.showInterstitial === 'function') {
      const provider = window.TurboLaneAds.getProvider ? window.TurboLaneAds.getProvider() : 'none';
      if (provider === 'adsgram') {
        return await window.TurboLaneAds.showInterstitial({ placement });
      }
    }

    await wait(150);
    return { ok: true, skipped: true, provider: 'fallback' };
  }

  function getProvider() {
    if (window.TurboLaneAds && typeof window.TurboLaneAds.getProvider === 'function') {
      return window.TurboLaneAds.getProvider();
    }
    return 'none';
  }

  window.TurboAds = {
    showRewarded,
    showInterstitial,
    getProvider,
    notifyGameplayState() {}
  };
})();

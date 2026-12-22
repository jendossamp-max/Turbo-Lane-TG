// AdsGram SDK integration for Turbo Lane 2D (Telegram Mini App)
// PlatformID: 62556 | Bot: @TurboLane_bot | App: https://t.me/TurboLane_bot/game

const ADSGRAM_CONFIG = {
  platformId: 62556,
  rewardBlockId: "67172",
  interstitialBlockId: "int-67173",
  enabled: true,
};

let rewardedController = null;
let interstitialController = null;

function initAdsgram() {
  if (!ADSGRAM_CONFIG.enabled) return null;
  if (typeof window.Adsgram === "undefined") {
    console.warn("[tg-ads] Adsgram SDK not loaded yet");
    return null;
  }

  if (ADSGRAM_CONFIG.rewardBlockId && !rewardedController) {
    rewardedController = window.Adsgram.init({
      blockId: String(ADSGRAM_CONFIG.rewardBlockId),
    });
  }

  if (ADSGRAM_CONFIG.interstitialBlockId && !interstitialController) {
    interstitialController = window.Adsgram.init({
      blockId: String(ADSGRAM_CONFIG.interstitialBlockId),
    });
  }

  return { rewardedController, interstitialController };
}

export async function showRewardedAd(onReward, onAudioPause, onAudioResume) {
  initAdsgram();
  if (!rewardedController) {
    console.warn("[tg-ads] rewardBlockId is not configured");
    return { ok: false, reason: "missing_block_id" };
  }

  if (typeof onAudioPause === "function") onAudioPause();
  try {
    const result = await rewardedController.show();
    if (result && result.done && typeof onReward === "function") {
      onReward(result);
    }
    return { ok: true, result };
  } catch (err) {
    console.warn("[tg-ads] Rewarded ad error/dismissed:", err);
    return { ok: false, error: err };
  } finally {
    if (typeof onAudioResume === "function") onAudioResume();
  }
}

export async function showInterstitialAd(onAudioPause, onAudioResume) {
  initAdsgram();
  if (!interstitialController) {
    console.warn("[tg-ads] interstitialBlockId is not configured");
    return { ok: false, reason: "missing_block_id" };
  }

  if (typeof onAudioPause === "function") onAudioPause();
  try {
    const result = await interstitialController.show();
    return { ok: true, result };
  } catch (err) {
    console.warn("[tg-ads] Interstitial ad error/dismissed:", err);
    return { ok: false, error: err };
  } finally {
    if (typeof onAudioResume === "function") onAudioResume();
  }
}

window.TurboLaneAds = {
  config: ADSGRAM_CONFIG,
  init: initAdsgram,
  showRewardedAd,
  showInterstitialAd,
};

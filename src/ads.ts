// Rewarded-ad revive (Android only; the web build has no ads).
//
// Flow: UMP consent first (GDPR form shown to EEA/UK users when needed), then the Mobile Ads SDK
// starts only if consent allows ad requests. One rewarded ad is kept preloaded.
//
// Reward validation: the revive is granted only when the SDK fires its "user earned reward"
// callback (onRewardedVideoAdReward), and only once the ad has been closed. Closing the ad early,
// a failed show or a load error never revives. The game is fully offline, so there is no server
// to run AdMob's server-side verification (SSV) against; SSV would only matter if the reward had
// value outside this device.
import { Capacitor } from '@capacitor/core';

// Real ids come from the build env (see .env.example). Without them, Google's public test ids
// are used, so a dev build can never request a real ad.
const TEST_REWARDED = 'ca-app-pub-3940256099942544/5224354917';
const REWARDED_ID: string = import.meta.env.VITE_ADMOB_REWARDED_ID || TEST_REWARDED;
const TESTING = import.meta.env.DEV || REWARDED_ID === TEST_REWARDED || import.meta.env.VITE_ADS_TEST === '1';

/** Revives allowed per run. */
export const REVIVES_PER_RUN = 1;

type AdMobMod = typeof import('@capacitor-community/admob');

let mod: AdMobMod | null = null;
let ready = false;
let loaded = false;
let loading = false;
let retryMs = 4000;
let privacyRequired = false;

export const adsAvailable = () => Capacitor.isNativePlatform();
export const adReady = () => ready && loaded;
export const adPrivacyRequired = () => privacyRequired;

export async function initAds() {
  if (!adsAvailable() || mod) return;
  try {
    mod = await import('@capacitor-community/admob');
    const { AdMob, AdmobConsentStatus } = mod;
    let info = await AdMob.requestConsentInfo();
    if (info.isConsentFormAvailable && info.status === AdmobConsentStatus.REQUIRED) info = await AdMob.showConsentForm();
    privacyRequired = String(info.privacyOptionsRequirementStatus) === 'REQUIRED';
    if (!info.canRequestAds) return;
    await AdMob.initialize({ initializeForTesting: TESTING, tagForChildDirectedTreatment: false, tagForUnderAgeOfConsent: false, maxAdContentRating: mod.MaxAdContentRating.Teen });
    ready = true;
    void preload();
  } catch (err) {
    console.warn('ads: init failed', err);
  }
}

async function preload() {
  if (!mod || !ready || loaded || loading) return;
  loading = true;
  try {
    await mod.AdMob.prepareRewardVideoAd({ adId: REWARDED_ID, isTesting: TESTING });
    loaded = true;
    retryMs = 4000;
  } catch (err) {
    console.warn('ads: rewarded failed to load', err);
    setTimeout(() => void preload(), retryMs);
    retryMs = Math.min(retryMs * 2, 120000);
  } finally {
    loading = false;
  }
}

/** Shows the rewarded ad. Resolves true only if the reward was earned and the ad has closed. */
export async function showRewarded(onOpen?: () => void, onClose?: () => void): Promise<boolean> {
  if (!mod || !adReady()) {
    void preload();
    return false;
  }
  const { AdMob, RewardAdPluginEvents } = mod;
  loaded = false;
  let earned = false;
  let resolve!: (v: boolean) => void;
  const done = new Promise<boolean>((r) => (resolve = r));
  const handles = await Promise.all([
    AdMob.addListener(RewardAdPluginEvents.Rewarded, () => (earned = true)),
    // the reward callback can land just after the close callback: give it a moment
    AdMob.addListener(RewardAdPluginEvents.Dismissed, () => setTimeout(() => resolve(earned), 400)),
    AdMob.addListener(RewardAdPluginEvents.FailedToShow, () => resolve(false)),
  ]);
  onOpen?.();
  try {
    await AdMob.showRewardVideoAd().catch(() => resolve(false));
    return await done;
  } finally {
    for (const h of handles) void h.remove();
    onClose?.();
    void preload();
  }
}

/** Opens the consent form again (Settings > Ad privacy), for users in regions that require it. */
export async function showAdPrivacyOptions() {
  if (mod) await mod.AdMob.showPrivacyOptionsForm().catch(() => undefined);
}

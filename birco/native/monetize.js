// BIRCO store-app monetization, shared by every BIRCO game's Capacitor app (bundle it with esbuild).
//   1. Full Game: one non-consumable purchase that unlocks everything and removes all ads and promos.
//   2. Rewarded ads (Google AdMob): only when the player taps to watch for a reward. No banners.
//   3. Ads between levels, only for a game whose ids name an `interstitial` unit (Edgar, 2026-12-27). The game decides when; it must be
//      after a level has ended, never as one begins (Google Play's ad rules).
// The game talks to window.BircoStore; the web version has no BircoStore, so it stays free with no ads.
//
// const cfg = { productId: 'mygame_full_game',
//   admob: { android: { rewarded: 'ca-app-pub-…/…' }, ios: { rewarded: 'ca-app-pub-…/…' } },
//   childDirected: false, maxAdContentRating: 'General' };
// installBircoStore(cfg)
import { Capacitor } from '@capacitor/core';
import { NativePurchases, PURCHASE_TYPE } from '@capgo/native-purchases';
import { AdMob, InterstitialAdPluginEvents, RewardAdPluginEvents, AdmobConsentStatus, MaxAdContentRating } from '@capacitor-community/admob';

const TEST_PUB = 'ca-app-pub-3940256099942544/'; // Google's official test ad units
const RETRY = [5000, 20000, 60000, 300000]; // ms until a failed ad start is tried again; the last one repeats

export function installBircoStore(cfg) {
  const platform = Capacitor.getPlatform();
  const store = platform === 'ios' ? 'App Store' : 'Google Play';
  const T = PURCHASE_TYPE.INAPP;
  const ID = cfg.productId;
  const good = (p) => p.productIdentifier === ID && (platform !== 'android' || p.purchaseState === '1' || p.purchaseState == null);
  const unit = (cfg.admob && cfg.admob[platform] && cfg.admob[platform].rewarded) || '';
  const betweenUnit = (cfg.admob && cfg.admob[platform] && cfg.admob[platform].interstitial) || '';
  const testing = unit.startsWith(TEST_PUB);

  let adsState = 'off'; // off -> starting -> ready | none (Google says no ads) | retry (the check failed and is asked again)
  let privacyRequired = false;
  let loaded = null;
  let between = false; // an ad between levels is loaded
  let tries = 0, retryTimer = 0;

  // One line per step in the phone's log. ci/check-ads.sh reads these, so keep the words the same in both.
  const log = (m) => console.log('BircoAds: ' + m);
  const why = (e) => String((e && (e.message || e.errorMessage)) || e || 'no reason given');

  // A failed check is not a "no": it is asked again, soon at first and then every 5 minutes. No ad is requested until Google says canRequestAds.
  function retryLater(e) {
    adsState = 'retry';
    const wait = RETRY[Math.min(tries++, RETRY.length - 1)];
    log('start failed, next try in ' + wait / 1000 + ' s: ' + why(e));
    retryTimer = setTimeout(() => begin(false), wait);
  }
  // The game calls this as it opens; calling it again asks at once if an earlier try failed.
  const startAds = () => begin(true);

  // opening: the game is opening, so a form or prompt may cover the screen. A later try never puts one over a game being played.
  async function begin(opening) {
    if (!unit || (adsState !== 'off' && adsState !== 'retry')) return;
    clearTimeout(retryTimer);
    adsState = 'starting';
    try {
      // Google's consent form first (shows only where the law needs it, such as the EEA and UK) ...
      let info = await AdMob.requestConsentInfo({ tagForUnderAgeOfConsent: !!cfg.childDirected });
      if (opening && info.isConsentFormAvailable && info.status === AdmobConsentStatus.REQUIRED) info = await AdMob.showConsentForm();
      privacyRequired = info.privacyOptionsRequirementStatus === 'REQUIRED';
      if (!info.canRequestAds) { adsState = 'none'; log('consent ' + info.status + ', no ads allowed'); return; }
      log('consent ' + info.status + ', ads allowed');
      // ... then Apple's App Tracking Transparency prompt (iPhone only, asked once).
      if (opening && platform === 'ios' && !cfg.childDirected && !cfg.noTracking) {
        const t = await AdMob.trackingAuthorizationStatus().catch(() => null);
        if (t && t.status === 'notDetermined') await AdMob.requestTrackingAuthorization().catch(() => {});
      }
      await AdMob.initialize({
        tagForChildDirectedTreatment: !!cfg.childDirected,
        tagForUnderAgeOfConsent: !!cfg.childDirected,
        maxAdContentRating: MaxAdContentRating[cfg.maxAdContentRating || 'General'] || MaxAdContentRating.General,
      });
      adsState = 'ready';
      tries = 0;
      preload();
      preloadBetween();
    } catch (e) {
      retryLater(e);
    }
  }
  function preload() {
    if (adsState !== 'ready' || loaded) return;
    loaded = AdMob.prepareRewardVideoAd({ adId: unit, isTesting: testing, npa: !!cfg.childDirected || !!cfg.noTracking })
      .then(() => { log('rewarded ad loaded'); return true; }, (e) => { log('rewarded ad failed to load: ' + why(e)); loaded = null; return false; });
  }
  function preloadBetween() {
    if (adsState !== 'ready' || between || !betweenUnit) return;
    AdMob.prepareInterstitial({ adId: betweenUnit, isTesting: betweenUnit.startsWith(TEST_PUB), npa: !!cfg.childDirected || !!cfg.noTracking })
      .then(() => { between = true; log('between-levels ad loaded'); }, (e) => { log('between-levels ad failed to load: ' + why(e)); setTimeout(preloadBetween, 60000); });
  }

  window.BircoStore = {
    native: true,
    platform,
    store,
    full: {
      async price() {
        const { products } = await NativePurchases.getProducts({ productIdentifiers: [ID], productType: T });
        return products && products[0] ? products[0].priceString : null;
      },
      async buy() {
        const t = await NativePurchases.purchaseProduct({ productIdentifier: ID, productType: T, quantity: 1 });
        return !!t && good({ ...t, productIdentifier: t.productIdentifier || ID });
      },
      async owned() {
        const { purchases } = await NativePurchases.getPurchases({ productType: T });
        return (purchases || []).some(good);
      },
      async restore() {
        await NativePurchases.restorePurchases();
        return this.owned();
      },
    },
    ads: {
      start: startAds,
      // true when a rewarded ad can be offered right now
      available: () => adsState === 'ready',
      // Shows one rewarded ad. Resolves true only if the player watched to the reward.
      async show() {
        if (adsState !== 'ready') return false;
        try {
          if (!loaded) preload();
          if (!(await loaded)) { loaded = null; preload(); return false; }
          let rewarded = false;
          const h = await AdMob.addListener(RewardAdPluginEvents.Rewarded, () => { rewarded = true; });
          try { const r = await AdMob.showRewardVideoAd(); if (r && r.amount != null) rewarded = true; }
          finally { h.remove(); loaded = null; setTimeout(preload, 500); }
          return rewarded;
        } catch (e) { loaded = null; setTimeout(preload, 2000); return false; }
      },
      // Shows one ad between levels if one has loaded; never keeps the player waiting for it. Resolves true once it has been closed.
      async between() {
        if (adsState !== 'ready' || !between) return false;
        between = false;
        const hooks = [];
        try {
          const closed = new Promise((done) => { hooks.push(AdMob.addListener(InterstitialAdPluginEvents.Dismissed, () => done(true)), AdMob.addListener(InterstitialAdPluginEvents.FailedToShow, () => done(false))); });
          await Promise.all(hooks);
          await AdMob.showInterstitial();
          return await Promise.race([closed, new Promise((done) => { setTimeout(() => done(true), 120000); })]); // never leaves the player stuck if the phone does not say it closed
        } catch (e) { return false; }
        finally { hooks.forEach((h) => h.then((x) => x.remove(), () => {})); setTimeout(preloadBetween, 500); }
      },
      privacyRequired: () => privacyRequired,
      privacyOptions: () => AdMob.showPrivacyOptionsForm(),
    },
  };
  return window.BircoStore;
}

// BIRCO store-app monetization, shared by every BIRCO game's Capacitor app (bundle it with esbuild).
//   1. Full Game: one non-consumable purchase that unlocks everything and removes all ads and promos.
//   2. Rewarded ads (Google AdMob): only when the player taps to watch for a reward.
//   4. A banner, only for a game whose ids name a `banner` unit (Edgar, 2026-12-31). The game says when: menus and results, never
//      during play or on a payment screen, and it keeps a 320 x 50 slot free for it at the foot of the screen.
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
import { AdMob, BannerAdPluginEvents, BannerAdPosition, BannerAdSize, InterstitialAdPluginEvents, RewardAdPluginEvents, AdmobConsentStatus, MaxAdContentRating } from '@capacitor-community/admob';

const TEST_PUB = 'ca-app-pub-3940256099942544/'; // Google's official test ad units

export function installBircoStore(cfg) {
  const platform = Capacitor.getPlatform();
  const store = platform === 'ios' ? 'App Store' : 'Google Play';
  const T = PURCHASE_TYPE.INAPP;
  const ID = cfg.productId;
  const good = (p) => p.productIdentifier === ID && (platform !== 'android' || p.purchaseState === '1' || p.purchaseState == null);
  const unit = (cfg.admob && cfg.admob[platform] && cfg.admob[platform].rewarded) || '';
  const betweenUnit = (cfg.admob && cfg.admob[platform] && cfg.admob[platform].interstitial) || '';
  const testing = unit.startsWith(TEST_PUB);
  const bannerUnit = (cfg.admob && cfg.admob[platform] && cfg.admob[platform].banner) || '';

  let adsState = 'off'; // off -> starting -> ready | none (no consent / no fill)
  let privacyRequired = false;
  let loaded = null;
  let between = false; // an ad between levels is loaded
  const bar = { wanted: false, made: false, loaded: false }; // the banner: asked for, on the phone, and with an ad in it
  let barTurn = Promise.resolve(); // one banner call at a time, in order

  /** Puts the banner where the game last asked. One still loading is removed, not hidden: an iPhone would show it when it arrives. */
  async function placeBanner() {
    if (adsState !== 'ready' || !bannerUnit) return;
    if (bar.wanted && !bar.made) {
      bar.made = true;
      await AdMob.showBanner({ adId: bannerUnit, adSize: BannerAdSize.BANNER, position: BannerAdPosition.BOTTOM_CENTER, margin: 0, isTesting: bannerUnit.startsWith(TEST_PUB), npa: !!cfg.childDirected || !!cfg.noTracking });
    } else if (bar.wanted) await AdMob.resumeBanner();
    else if (bar.made && bar.loaded) await AdMob.hideBanner();
    else if (bar.made) { bar.made = false; await AdMob.removeBanner(); }
  }
  function banner(on) {
    if (on === bar.wanted && (bar.made || !on)) return; // nothing new (a banner that did not load is asked for again)
    bar.wanted = on; barTurn = barTurn.then(placeBanner).catch(() => {});
  }
  function watchBanner() {
    if (!bannerUnit) return;
    AdMob.addListener(BannerAdPluginEvents.Loaded, () => { bar.loaded = true; if (!bar.wanted) AdMob.hideBanner().catch(() => {}); });
    AdMob.addListener(BannerAdPluginEvents.FailedToLoad, () => { bar.made = bar.loaded = false; AdMob.removeBanner().catch(() => {}); }); // asked for again the next time a menu opens
    // The banner is placed for the screen's width when it is made: after the phone is turned it is made anew.
    let turned = null;
    addEventListener('orientationchange', () => { clearTimeout(turned); turned = setTimeout(() => { barTurn = barTurn.then(async () => { if (!bar.made) return; bar.made = bar.loaded = false; await AdMob.removeBanner(); await placeBanner(); }).catch(() => {}); }, 400); });
  }

  async function startAds() {
    if (!unit || adsState !== 'off') return;
    adsState = 'starting';
    try {
      // Google's consent form first (shows only where the law needs it, such as the EEA and UK) ...
      let info = await AdMob.requestConsentInfo({ tagForUnderAgeOfConsent: !!cfg.childDirected });
      if (info.isConsentFormAvailable && info.status === AdmobConsentStatus.REQUIRED) info = await AdMob.showConsentForm();
      privacyRequired = info.privacyOptionsRequirementStatus === 'REQUIRED';
      if (!info.canRequestAds) { adsState = 'none'; return; }
      // ... then Apple's App Tracking Transparency prompt (iPhone only, asked once).
      if (platform === 'ios' && !cfg.childDirected && !cfg.noTracking) {
        const t = await AdMob.trackingAuthorizationStatus().catch(() => null);
        if (t && t.status === 'notDetermined') await AdMob.requestTrackingAuthorization().catch(() => {});
      }
      await AdMob.initialize({
        tagForChildDirectedTreatment: !!cfg.childDirected,
        tagForUnderAgeOfConsent: !!cfg.childDirected,
        maxAdContentRating: MaxAdContentRating[cfg.maxAdContentRating || 'General'] || MaxAdContentRating.General,
      });
      adsState = 'ready';
      watchBanner();
      preload();
      preloadBetween();
    } catch (e) {
      adsState = 'none';
    }
  }
  function preload() {
    if (adsState !== 'ready' || loaded) return;
    loaded = AdMob.prepareRewardVideoAd({ adId: unit, isTesting: testing, npa: !!cfg.childDirected || !!cfg.noTracking }).then(() => true, () => { loaded = null; return false; });
  }
  function preloadBetween() {
    if (adsState !== 'ready' || between || !betweenUnit) return;
    AdMob.prepareInterstitial({ adId: betweenUnit, isTesting: betweenUnit.startsWith(TEST_PUB), npa: !!cfg.childDirected || !!cfg.noTracking })
      .then(() => { between = true; }, () => { setTimeout(preloadBetween, 60000); });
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
      // true when this game has a banner and ads may be asked for: the game then keeps the slot free
      hasBanner: () => adsState === 'ready' && !!bannerUnit,
      banner,
      privacyRequired: () => privacyRequired,
      privacyOptions: () => AdMob.showPrivacyOptionsForm(),
    },
  };
  return window.BircoStore;
}

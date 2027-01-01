// The phone's side of ads in Shred World: Google AdMob. The game decides when (src/ads.js in birco-board-game) and talks to window.BircoStore.
// Children play this game, so every request is child-directed, under the age of consent, not personalized and rated G, and iPhones are never
// asked about tracking. There is no purchase in this app; the other BIRCO games use birco/native/monetize.js, which has one.
import { AdMob, AdmobConsentStatus, BannerAdPosition, InterstitialAdPluginEvents, MaxAdContentRating, RewardAdPluginEvents } from '@capacitor-community/admob';

const TEST = 'ca-app-pub-3940256099942544/'; // Google's official test ad units
const LOAD = 10000, OPEN = 180000; // ms: longest wait for an ad the player asked for, and longest an ad may stay open before the game goes on

/** units: { banner, interstitial, rewarded }. cards: BIRCO's own cards between rides (birco/cards/between.js). admob is only given by the test. */
export function createStore(units, cards = null, admob = AdMob) {
  let ours = false, state = 'off', privacy = false, reward = null, between = false, want = null, turn = Promise.resolve();
  const ask = (adId) => ({ adId, isTesting: adId.startsWith(TEST), npa: true });
  const later = (f, ms) => setTimeout(f, ms);

  function loadReward() {
    if (reward) return reward;
    const job = reward = admob.prepareRewardVideoAd(ask(units.rewarded)).then(() => true, () => { if (reward === job) reward = null; return false; });
    return job;
  }
  function loadBetween() {
    if (between) return;
    admob.prepareInterstitial(ask(units.interstitial)).then(() => { between = true; }, () => { later(loadBetween, 60000); });
  }
  /** Shows a full-screen ad and comes back once it is closed. `gone` and `failed` are the plugin's events for that. */
  async function open(show, gone, failed, more = []) {
    const hooks = []; let end;
    try {
      const closed = new Promise((done) => { end = done; });
      hooks.push(await admob.addListener(gone, () => end(true)), await admob.addListener(failed, () => end(false)));
      for (const [name, f] of more) hooks.push(await admob.addListener(name, f));
      Promise.resolve(show()).catch(() => end(false));
      const slow = later(() => end(true), OPEN), seen = await closed; clearTimeout(slow);
      return seen;
    } finally { hooks.forEach((h) => h.remove()); }
  }

  return { ads: {
    async start() {
      if (state !== 'off') return;
      state = 'starting';
      try {
        // Google's consent form first; it shows only where the law needs it.
        let info = await admob.requestConsentInfo({ tagForUnderAgeOfConsent: true });
        if (info.isConsentFormAvailable && info.status === AdmobConsentStatus.REQUIRED) info = await admob.showConsentForm();
        privacy = info.privacyOptionsRequirementStatus === 'REQUIRED';
        if (!info.canRequestAds) { state = 'none'; return; }
        await admob.initialize({ tagForChildDirectedTreatment: true, tagForUnderAgeOfConsent: true, maxAdContentRating: MaxAdContentRating.General });
        state = 'ready'; loadReward(); loadBetween();
      } catch { state = 'off'; } // no connection: asked again at the next start
    },
    available: () => state === 'ready',
    /** size: BANNER or LEADERBOARD puts one at the bottom, null takes it away. Calls run one after the other; only the last wish counts. */
    banner(size) {
      want = size;
      turn = turn.then(async () => {
        if (want !== size) return;
        try { await admob.removeBanner(); if (size) await admob.showBanner({ ...ask(units.banner), adSize: size, position: BannerAdPosition.BOTTOM_CENTER, margin: 0 }); } catch { /* the strip stays empty */ }
      });
      return turn;
    },
    /** One ad between levels: AdMob and a BIRCO card in turn, AdMob first, and the card when AdMob has none. Never keeps the player waiting. */
    async between() {
      const card = Boolean(cards?.ready());
      if (!(ours && card) && await this.google()) { ours = true; return true; }
      ours = false; return card ? cards.show() : false;
    },
    async google() {
      if (state !== 'ready' || !between) return false;
      between = false;
      try { return await open(() => admob.showInterstitial(), InterstitialAdPluginEvents.Dismissed, InterstitialAdPluginEvents.FailedToShow); }
      catch { return false; } finally { later(loadBetween, 500); }
    },
    /** One ad the player asked for. True only on Google's word that it was watched to the reward. */
    async show() {
      if (state !== 'ready') return false;
      let slow; const wait = new Promise((done) => { slow = later(() => done(false), LOAD); });
      const there = await Promise.race([loadReward(), wait]); clearTimeout(slow);
      if (!there) return false; // too slow: it is kept for the next tap and never opens by itself
      let won = false;
      try { await open(() => admob.showRewardVideoAd(), RewardAdPluginEvents.Dismissed, RewardAdPluginEvents.FailedToShow, [[RewardAdPluginEvents.Rewarded, () => { won = true; }]]); }
      catch { /* nothing won */ } finally { reward = null; later(loadReward, 500); }
      return won;
    },
    privacyRequired: () => privacy,
    privacyOptions: () => admob.showPrivacyOptionsForm(),
  } };
}

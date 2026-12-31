// node test-ads.mjs (needs npm ci): the phone's side of ads against a pretend AdMob.
import assert from 'node:assert/strict';
import { createStore } from './src/ads.js';

const units = { banner: 'b', interstitial: 'i', rewarded: 'r' }, settle = () => new Promise((r) => setTimeout(r, 5));
function phone({ consent = {}, reward = true, load = true, opens = true } = {}) {
  const did = [], on = {}, say = (n, x) => [...(on[n] ?? [])].forEach((f) => f(x));
  const admob = {
    did, requestConsentInfo: async (o) => { did.push(['consent', o]); return { canRequestAds: true, status: 'NOT_REQUIRED', ...consent }; }, showConsentForm: async () => { did.push(['form']); return { canRequestAds: false }; },
    initialize: async (o) => { did.push(['init', o]); }, prepareRewardVideoAd: async (o) => { did.push(['load', o]); if (!load) throw new Error(); }, prepareInterstitial: async (o) => { did.push(['load', o]); if (!load) throw new Error(); },
    addListener: async (n, f) => { (on[n] ??= new Set()).add(f); return { remove: () => on[n].delete(f) }; },
    showInterstitial: async () => { setTimeout(() => say(opens ? 'interstitialAdDismissed' : 'interstitialAdFailedToShow')); },
    showRewardVideoAd: async () => { setTimeout(() => { if (reward) say('onRewardedVideoAdReward', { amount: 1 }); say('onRewardedVideoAdDismissed'); }); },
    removeBanner: async () => { did.push(['remove']); }, showBanner: async (o) => { await settle(); did.push(['banner', o.adSize]); },
  };
  return { admob, did, left: () => Object.values(on).reduce((n, s) => n + s.size, 0) };
}
{ // children's settings on every request, and nothing asked of the player where no form is needed
  const p = phone(), { ads } = createStore(units, p.admob); assert.equal(ads.available(), false); await ads.start(); await settle(); assert.equal(ads.available(), true);
  assert.deepEqual(p.did.find((d) => d[0] === 'init')[1], { tagForChildDirectedTreatment: true, tagForUnderAgeOfConsent: true, maxAdContentRating: 'General' });
  assert.deepEqual(p.did.find((d) => d[0] === 'consent')[1], { tagForUnderAgeOfConsent: true }); assert.ok(p.did.filter((d) => d[0] === 'load').every((d) => d[1].npa === true));
  assert.equal(await ads.between(), true); assert.equal(await ads.between(), false); assert.equal(await ads.show(), true); assert.equal(p.left(), 0);
}
{ const p = phone({ reward: false }), { ads } = createStore(units, p.admob); await ads.start(); assert.equal(await ads.show(), false); } // closed early: nothing won
{ const p = phone({ opens: false }), { ads } = createStore(units, p.admob); await ads.start(); await settle(); assert.equal(await ads.between(), false); }
{ const p = phone({ load: false }), { ads } = createStore(units, p.admob); await ads.start(); await settle(); assert.equal(await ads.show(), false); assert.equal(await ads.between(), false); }
{ const p = phone({ consent: { status: 'REQUIRED', isConsentFormAvailable: true } }), { ads } = createStore(units, p.admob); await ads.start(); assert.equal(ads.available(), false); assert.ok(!p.did.some((d) => d[0] === 'init')); } // said no
{ // quick changes of screen: the last wish wins, one at a time
  const p = phone(), { ads } = createStore(units, p.admob); ads.banner('BANNER'); ads.banner(null); ads.banner('BANNER'); await ads.banner(null); assert.equal(p.did.at(-1)[0], 'remove'); assert.ok(!p.did.some((d) => d[0] === 'banner'));
  await ads.banner('LEADERBOARD'); assert.deepEqual(p.did.at(-1), ['banner', 'LEADERBOARD']);
}
console.log('ads ok'); process.exit(0); // timers for the next load are still waiting

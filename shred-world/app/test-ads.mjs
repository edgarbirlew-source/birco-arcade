// node test-ads.mjs (needs npm ci): the phone's side of ads against a pretend AdMob.
import assert from 'node:assert/strict';
import { choose, link, sum } from '../../birco/cards/between.js';
import { createStore } from './src/ads.js';
import list from '../../birco/cards/house-ads.json' with { type: 'json' };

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
  const p = phone(), { ads } = createStore(units, null, p.admob); assert.equal(ads.available(), false); await ads.start(); await settle(); assert.equal(ads.available(), true);
  assert.deepEqual(p.did.find((d) => d[0] === 'init')[1], { tagForChildDirectedTreatment: true, tagForUnderAgeOfConsent: true, maxAdContentRating: 'General' });
  assert.deepEqual(p.did.find((d) => d[0] === 'consent')[1], { tagForUnderAgeOfConsent: true }); assert.ok(p.did.filter((d) => d[0] === 'load').every((d) => d[1].npa === true));
  assert.equal(await ads.between(), true); assert.equal(await ads.between(), false); assert.equal(await ads.show(), true); assert.equal(p.left(), 0);
}
{ const p = phone({ reward: false }), { ads } = createStore(units, null, p.admob); await ads.start(); assert.equal(await ads.show(), false); } // closed early: nothing won
{ const p = phone({ opens: false }), { ads } = createStore(units, null, p.admob); await ads.start(); await settle(); assert.equal(await ads.between(), false); }
{ const p = phone({ load: false }), { ads } = createStore(units, null, p.admob); await ads.start(); await settle(); assert.equal(await ads.show(), false); assert.equal(await ads.between(), false); }
{ const p = phone({ consent: { status: 'REQUIRED', isConsentFormAvailable: true } }), { ads } = createStore(units, null, p.admob); await ads.start(); assert.equal(ads.available(), false); assert.ok(!p.did.some((d) => d[0] === 'init')); } // said no
{ // quick changes of screen: the last wish wins, one at a time
  const p = phone(), { ads } = createStore(units, null, p.admob); ads.banner('BANNER'); ads.banner(null); ads.banner('BANNER'); await ads.banner(null); assert.equal(p.did.at(-1)[0], 'remove'); assert.ok(!p.did.some((d) => d[0] === 'banner'));
  await ads.banner('LEADERBOARD'); assert.deepEqual(p.did.at(-1), ['banner', 'LEADERBOARD']);
}
{ // AdMob always comes first; a BIRCO card steps in only when AdMob has none, and nothing shows without either
  const p = phone(), seen = [], cards = { ready: () => true, show: async () => { seen.push('card'); return true; } }, { ads } = createStore(units, cards, p.admob);
  await ads.start(); await settle(); for (let i = 0; i < 3; i++) { assert.equal(await ads.between(), true); assert.equal(seen.length, 0); await new Promise((r) => setTimeout(r, 600)); } // a new one has loaded each time
  await ads.between(); await ads.between(); assert.equal(seen.length, 1); // the next one has not loaded yet
  const q = phone({ load: false }), b = createStore(units, cards, q.admob).ads; await b.start(); await settle(); assert.equal(await b.between(), true); assert.equal(seen.length, 2);
  assert.equal(await createStore(units, { ready: () => false }, q.admob).ads.between(), false);
}
{ // which cards, and where they lead
  const has = (o) => choose(list, { game: 'shred-world', kids: true, age: '9+', ...o }).map((c) => c.id), play = has({ shop: 'play' });
  assert.ok(play.length > 4 && !play.includes('shred-world') && !play.includes('knockout-zoo') && !play.includes('chains-and-treads'));
  assert.ok(has({ shop: 'appStore' }).every((id) => parseInt(list.cards.find((c) => c.id === id).appleAge, 10) <= 9)); assert.deepEqual(has({ shop: 'appStore', age: '4+' }), ['cash-diamond']);
  assert.equal(link('https://play.google.com/store/apps/details?id=x', 'shred-world'), 'https://play.google.com/store/apps/details?id=x&referrer=utm_source%3Dshred-world%26utm_medium%3Dapp%26utm_campaign%3Dcrosspromo');
  for (let i = 0; i < 300; i++) { const s = sum(); assert.equal(new Set(s.answers).size, 3); assert.ok(s.answers.includes(s.right)); }
}
console.log('ads ok'); process.exit(0); // timers for the next load are still waiting

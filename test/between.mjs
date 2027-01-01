// node test/between.mjs — the AdMob between-rounds ad (interstitial), the ads.json banner and the module's sheets:
// never while playing, never for Full Game owners, false when no ad is ready (the game then shows BIRCO's card),
// banner hidden while a full-screen ad plays, child-directed non-personalized requests only.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const SRC = readFileSync(new URL('../birco-growth.js', import.meta.url), 'utf8');
const ADS = JSON.parse(readFileSync(new URL('../ads.json', import.meta.url), 'utf8'));
const tick = () => new Promise(r => setTimeout(r, 0));
function fakeDoc() {
  const ids = {}, made = [];
  const el = () => { const e = { style: {}, children: [], className: '', set id(v) { ids[v] = e; }, setAttribute() {}, appendChild(c) { e.children.push(c); return c; },
    remove() {}, querySelector: () => el(), querySelectorAll: () => [], focus() {}, classList: { toggle() {} } }; made.push(e); return e; };
  const body = el(); return { head: el(), body, createElement: el, getElementById: id => ids[id] || null, _made: made };
}
function fresh({ platform = 'android', owned = false, test = false, fill = true, banner = { network: 'admob', mode: 'ads', screens: ['menu', 'results'] } } = {}) {
  const calls = [], doc = fakeDoc();
  const ctx = { console, setTimeout, Promise, JSON, Math, String, Object, Array, document: doc }; ctx.globalThis = ctx;
  vm.createContext(ctx); vm.runInContext(SRC, ctx);
  const BG = ctx.BircoGrowth;
  const rec = (name, ok = true) => (o) => { calls.push({ name, o, banner: BG.banner.status().visible }); return ok ? Promise.resolve() : Promise.reject(new Error('no fill')); };
  const admob = { initialize: rec('initialize'), requestConsentInfo: () => Promise.resolve({ status: 'NOT_REQUIRED', canRequestAds: true }),
    prepareRewardVideoAd: rec('prepareReward'), prepareInterstitial: rec('prepareInterstitial', fill), showInterstitial: rec('showInterstitial'),
    showBanner: rec('showBanner'), resumeBanner: rec('resumeBanner'), hideBanner: rec('hideBanner'), addListener: () => Promise.resolve({ remove() {} }) };
  const ads = JSON.parse(JSON.stringify(ADS)); ads.games['knockout-zoo'].test = test;
  BG.init({ game: 'knockout-zoo', platform, native: true, isFullGame: () => owned, admob, ads, promo: { items: [] }, offline: true, banner });
  return { BG, calls, doc, own: v => { owned = v; } };
}
const settle = async () => { for (let i = 0; i < 6; i++) await tick(); };
let n = 0; const t = async (name, f) => { await f(); n++; console.log('ok', name); };

await t('init: child-directed, under age of consent, G rating', async () => {
  const x = fresh(); await settle();
  const i = x.calls.find(c => c.name === 'initialize').o;
  assert.equal(i.tagForChildDirectedTreatment, true); assert.equal(i.tagForUnderAgeOfConsent, true); assert.equal(i.maxAdContentRating, 'General');
  assert.equal(i.initializeForTesting, false);
});
await t('interstitial: real unit, non-personalized, preloaded', async () => {
  for (const [platform, id] of [['android', '/6153728111'], ['ios', '/3503514048']]) {
    const x = fresh({ platform }); await settle();
    const p = x.calls.find(c => c.name === 'prepareInterstitial').o;
    assert(p.adId.endsWith(id)); assert.equal(p.npa, true); assert.equal(p.isTesting, false);
    assert.equal(x.BG.ads.betweenReady(), true);
  }
});
await t('between(): shows the ad, banner hidden meanwhile, next one preloaded', async () => {
  const x = fresh(); await settle();
  x.BG.banner.screen('results'); await settle();
  assert.equal(x.BG.banner.status().visible, true);
  assert.equal(await x.BG.ads.between(), true);
  const s = x.calls.find(c => c.name === 'showInterstitial'); assert(s); assert.equal(s.banner, false, 'banner must be hidden under the interstitial');
  await settle(); assert.equal(x.BG.banner.status().visible, true);
  assert.equal(x.calls.filter(c => c.name === 'prepareInterstitial').length, 2);
});
await t('between(): never while playing, never for owners', async () => {
  const x = fresh(); await settle();
  x.BG.setPlaying(true); assert.equal(await x.BG.ads.between(), false); x.BG.setPlaying(false);
  x.own(true); assert.equal(await x.BG.ads.between(), false);
  assert.equal(x.calls.filter(c => c.name === 'showInterstitial').length, 0);
  const y = fresh({ owned: true }); await settle();
  assert.equal(y.calls.filter(c => c.name === 'prepareInterstitial').length, 0, 'owners: nothing even loads');
});
await t('between(): no fill -> false (the game shows the BIRCO card)', async () => {
  const x = fresh({ fill: false }); await settle();
  assert.equal(x.BG.ads.betweenReady(), false);
  assert.equal(await x.BG.ads.between(), false);
  assert.equal(x.calls.filter(c => c.name === 'showInterstitial').length, 0);
});
await t('banner mode ads: real unit from ads.json, test unit while in test, none without a unit', async () => {
  const x = fresh(); await settle(); x.BG.banner.screen('menu'); await settle();
  const b = x.calls.find(c => c.name === 'showBanner').o; assert(b.adId.endsWith('/6161466976')); assert.equal(b.npa, true); assert.equal(b.isTesting, false);
  const y = fresh({ platform: 'ios', test: true }); await settle(); y.BG.banner.screen('menu'); await settle();
  assert.equal(y.calls.find(c => c.name === 'showBanner').o.adId, 'ca-app-pub-3940256099942544/2934735716');
  const z = fresh({ banner: { network: 'admob', mode: 'off', screens: ['menu'] } }); await settle(); z.BG.banner.screen('menu'); await settle();
  assert.equal(z.calls.filter(c => c.name === 'showBanner').length, 0);
});
await t('banner: one load per session, then hide / resume only (no extra requests)', async () => {
  const x = fresh(); await settle();
  for (const s of ['menu', 'fight', 'results', 'fight', 'menu', 'shop', 'results']) { x.BG.banner.screen(s); await settle(); }
  assert.equal(x.calls.filter(c => c.name === 'showBanner').length, 1);
});
await t('sheets keep their class (More from BIRCO renders)', async () => {
  const x = fresh(); await settle(); x.BG.openMore();
  assert(x.doc._made.some(e => e.className === 'bgw'));
});
console.log(n + ' between tests passed');

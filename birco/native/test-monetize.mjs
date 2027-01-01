// Test for the ad start in birco/native/monetize.js. Run: node birco/native/test-monetize.mjs   (the Capacitor plugins are mocked)
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { test, mock } from 'node:test';
import assert from 'node:assert/strict';

const src = readFileSync(new URL('./monetize.js', import.meta.url), 'utf8').replace(/^import .*$/gm, '');
const names = 'Capacitor, NativePurchases, PURCHASE_TYPE, AdMob, InterstitialAdPluginEvents, RewardAdPluginEvents, AdmobConsentStatus, MaxAdContentRating';
const file = join(mkdtempSync(join(tmpdir(), 'birco-monetize-')), 'monetize.mjs');
writeFileSync(file, `const { ${names} } = globalThis.__mocks;\n${src}`);

const OK = { canRequestAds: true, status: 'NOT_REQUIRED', isConsentFormAvailable: false };
const FORM = { canRequestAds: false, status: 'REQUIRED', isConsentFormAvailable: true };
const flush = async () => { for (let i = 0; i < 20; i++) await Promise.resolve(); };
let n = 0;

/** answers: what each consent check gives, in order; the last one repeats. An Error is a failed check. */
async function app(t, answers, { platform = 'android', cfg = {} } = {}) {
  mock.timers.enable({ apis: ['setTimeout'] });
  const logs = mock.method(console, 'log', () => {});
  t.after(() => { mock.timers.reset(); logs.mock.restore(); });
  const calls = { consent: 0, form: 0, tracking: 0, init: 0, rewarded: 0, between: 0 };
  globalThis.window = {};
  globalThis.__mocks = {
    Capacitor: { getPlatform: () => platform }, PURCHASE_TYPE: { INAPP: 'inapp' }, NativePurchases: {},
    AdMob: {
      requestConsentInfo: async () => { const a = answers[Math.min(calls.consent++, answers.length - 1)]; if (a instanceof Error) throw a; return a; },
      showConsentForm: async () => { calls.form++; return { ...OK, status: 'OBTAINED' }; },
      trackingAuthorizationStatus: async () => ({ status: 'notDetermined' }),
      requestTrackingAuthorization: async () => { calls.tracking++; },
      initialize: async () => { calls.init++; },
      prepareRewardVideoAd: async () => { calls.rewarded++; },
      prepareInterstitial: async () => { calls.between++; },
    },
    InterstitialAdPluginEvents: {}, RewardAdPluginEvents: {}, AdmobConsentStatus: { REQUIRED: 'REQUIRED' }, MaxAdContentRating: { General: 'G' },
  };
  const { installBircoStore } = await import(pathToFileURL(file) + '?v=' + n++);
  const units = { rewarded: 'ca-app-pub-1/1', interstitial: 'ca-app-pub-1/2' };
  const { ads } = installBircoStore({ productId: 'x', admob: { android: units, ios: units }, childDirected: true, ...cfg });
  return { ads, calls, log: () => logs.mock.calls.map((c) => c.arguments[0]).join('\n'), wait: async (ms) => { mock.timers.tick(ms); await flush(); } };
}

test('ads load when Google allows them', async (t) => {
  const { ads, calls, log } = await app(t, [OK]);
  await ads.start(); await flush();
  assert.equal(ads.available(), true);
  assert.deepEqual([calls.rewarded, calls.between], [1, 1]);
  assert.match(log(), /rewarded ad loaded/);
});

test('a failed check is logged and asked again, and ads then load', async (t) => {
  const { ads, calls, log, wait } = await app(t, [new Error('no form configured'), new Error('offline'), OK]);
  await ads.start();
  assert.equal(ads.available(), false);
  assert.match(log(), /start failed, next try in 5 s: no form configured/);
  await wait(5000); assert.equal(calls.consent, 2); assert.equal(ads.available(), false);
  await wait(20000); assert.equal(ads.available(), true);
  assert.deepEqual([calls.init, calls.rewarded, calls.between], [1, 1, 1]);
  await wait(900000); assert.equal(calls.consent, 3); // no more checks once it worked
});

test('while every check fails no ad is ever requested', async (t) => {
  const { ads, calls, wait } = await app(t, [new Error('x')]);
  await ads.start();
  for (const ms of [5000, 20000, 60000, 300000, 300000]) await wait(ms);
  assert.equal(calls.consent, 6);
  assert.deepEqual([calls.init, calls.rewarded, calls.between], [0, 0, 0]);
});

test('canRequestAds false is a no: nothing is requested or asked again', async (t) => {
  const { ads, calls, wait } = await app(t, [{ ...OK, canRequestAds: false }]);
  await ads.start(); await wait(900000); await ads.start();
  assert.deepEqual([calls.consent, calls.init, calls.rewarded], [1, 0, 0]);
});

test('the form and the tracking prompt show as the game opens, never on a later try', async (t) => {
  const grown = { platform: 'ios', cfg: { childDirected: false } };
  const a = await app(t, [FORM], grown);
  await a.ads.start(); assert.deepEqual([a.calls.form, a.calls.tracking, a.ads.available()], [1, 1, true]);
  mock.timers.reset();
  const b = await app(t, [new Error('offline'), FORM], grown);
  await b.ads.start(); await b.wait(5000);
  assert.deepEqual([b.calls.consent, b.calls.form, b.calls.tracking, b.calls.init], [2, 0, 0, 0]);
});

test('calling start again asks at once and leaves one timer', async (t) => {
  const { ads, calls, wait } = await app(t, [new Error('x'), OK]);
  await ads.start(); await ads.start();
  assert.equal(ads.available(), true);
  await wait(900000); assert.equal(calls.consent, 2);
});

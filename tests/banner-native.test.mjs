// Unit tests for the store-app banner bridge (birco/native/kidoz-banner.js), no phone needed.
// Proves: OFF unless switched on (and Android only); no keys = nothing loads; a hide during a slow load ends hidden,
// including an ad that reports itself shown after a round started.
// Run: node --test tests/banner-native.test.mjs
import { register } from 'node:module';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const mock = new URL('./mocks/capacitor-mocks.mjs', import.meta.url).href;
register('data:text/javascript,' + encodeURIComponent(`
  const M = ${JSON.stringify(mock)};
  export async function resolve(s, c, next) { return s === '@capacitor/core' ? { url: M, shortCircuit: true } : next(s, c); }`));
const { calls, ctl } = await import(mock);
const { installKidozBanner } = await import('../birco/native/kidoz-banner.js');
const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));
const fresh = (opts) => { calls.length = 0; ctl.keys = true; ctl.loadDelay = 0; ctl.listener = null; const store = {}; installKidozBanner(store, opts); return store.banner; };

test('switch off, missing, or iPhone: no plugin, no calls', async () => {
  for (const opts of [undefined, {}, { on: false, platform: 'android' }, { on: 'on', platform: 'android' }, { on: true, platform: 'ios' }, { on: true, platform: 'web' }]) {
    const b = fresh(opts);
    assert.equal(b.enabled(), false);
    await b.show(); b.hide();
    assert.deepEqual(calls, [], JSON.stringify(opts));
  }
});

test('switch on (Android): init once, banner shows, hide closes it', async () => {
  const b = fresh({ on: true, platform: 'android' });
  assert.equal(b.enabled(), true);
  await b.show();
  assert.equal(b.visible(), true);
  b.hide();
  await b.show();
  assert.deepEqual(calls, ['register:Kidoz', 'init', 'showBanner', 'hideBanner', 'showBanner']);
});

test('no Kidoz keys in the build: nothing loads', async () => {
  const b = fresh({ on: true, platform: 'android' });
  ctl.keys = false;
  await b.show();
  assert.ok(!calls.includes('showBanner'));
  assert.equal(b.visible(), false);
});

test('a round starts while the ad is still loading: it ends hidden', async () => {
  const b = fresh({ on: true, platform: 'android' });
  ctl.loadDelay = 40;
  const p = b.show();
  await tick(5);
  b.hide();            // the page hides it: a round started
  await p;
  await tick(50);
  assert.equal(b.visible(), false);
  assert.equal(calls.at(-1), 'hideBanner', 'closed again after the late load');
});

test('hide before init finishes: the banner is never asked to load', async () => {
  const b = fresh({ on: true, platform: 'android' });
  const p = b.show();
  b.hide();
  await p;
  assert.ok(!calls.includes('showBanner'));
});

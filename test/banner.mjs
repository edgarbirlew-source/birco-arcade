// node test/banner.mjs — proves the bottom banner never loads or shows outside the screens a game allows
// (menus + results), never while playing, never under a sheet, and never when the switch is off.
// Each case runs a fresh copy of birco-growth.js against a fake ad plugin that records every call.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const SRC = readFileSync(new URL('../birco-growth.js', import.meta.url), 'utf8');
const ADS = JSON.parse(readFileSync(new URL('../ads.json', import.meta.url), 'utf8'));
const MENU = ['title', 'pick', 'map', 'results'];
const GAME = ['fight', 'shop', 'settings', 'pay', 'signin', 'lobby', 'lesson', 'question'];
// just enough DOM for the module's sheets and the reserved slot
function fakeDoc() {
  const ids = {}, cls = new Set();
  const el = () => { const e = { style: {}, children: [], set id(v) { ids[v] = e; }, setAttribute() {}, appendChild(c) { e.children.push(c); return c; },
    remove() {}, querySelector: () => el(), querySelectorAll: () => [], focus() {}, classList: { toggle() {} } }; return e; };
  const body = el(); body.classList = { toggle: (c, on) => (on ? cls.add(c) : cls.delete(c)) };
  return { head: el(), body, createElement: el, getElementById: id => ids[id] || null, _cls: cls };
}
const tick = () => new Promise(r => setTimeout(r, 0));

function fresh({ network = 'kidoz', mode = 'on', platform = 'android', native = true, kids = false, owned = false, forOwners = false, keys = true, adId } = {}) {
  const calls = [];
  const ctx = { console, setTimeout, Promise, JSON, Math, String, Object, Array, document: fakeDoc() };
  ctx.globalThis = ctx;
  vm.createContext(ctx); vm.runInContext(SRC, ctx);
  const BG = ctx.BircoGrowth;
  const rec = (name, ret) => () => { calls.push({ name, ...BG.banner.status(), allowed: BG.banner.allowed() }); return Promise.resolve(ret); };
  const kidoz = { init: rec('k.init', { enabled: keys }), showBanner: rec('k.showBanner'), hideBanner: rec('k.hideBanner') };
  const admob = { initialize: rec('a.initialize'), requestConsentInfo: () => Promise.resolve({ status: 'NOT_REQUIRED', canRequestAds: true }),
    showBanner: rec('a.showBanner'), resumeBanner: rec('a.resumeBanner'), hideBanner: rec('a.hideBanner'), removeBanner: rec('a.removeBanner'),
    prepareRewardVideoAd: () => Promise.resolve(), addListener: () => Promise.resolve({ remove() {} }) };
  const ads = JSON.parse(JSON.stringify(ADS)); ads.games['knockout-zoo'].enabled = false; // banner only, no rewarded noise
  BG.init({ game: 'knockout-zoo', platform, native, kids, isFullGame: () => owned, admob, kidoz, ads, promo: { items: [] }, offline: true,
    banner: { network, mode, android: adId, ios: adId, screens: MENU, forOwners } });
  const loads = () => calls.filter(c => /showBanner|resumeBanner/.test(c.name));
  return { BG, calls, loads, setOwned: v => { owned = v; } };
}
// every show/resume must happen while the state allows a banner
const clean = t => { for (const c of t.loads()) assert(c.allowed && MENU.includes(c.screen) && !c.overlays, 'ad call outside a menu screen: ' + JSON.stringify(c)); };

let n = 0; const t = async (name, f) => { await f(); n++; console.log('ok', name); };

await t('switch off: no ad calls on any screen (kidoz + admob)', async () => {
  for (const cfg of [{ network: 'kidoz', mode: 'off' }, { network: 'admob', mode: 'off' }, { network: 'admob', mode: 'on', adId: '' }, { network: 'none', mode: 'on' }]) {
    const x = fresh(cfg); await tick();
    for (const s of [...MENU, ...GAME, ...MENU]) { x.BG.banner.screen(s); await tick(); }
    assert.equal(x.calls.filter(c => c.name !== 'a.initialize').length, 0, JSON.stringify(cfg));
    assert.equal(x.BG.banner.status().slot, false);
  }
});
await t('kidoz without keys (native says enabled:false): nothing loads', async () => {
  const x = fresh({ keys: false }); await tick();
  for (const s of [...MENU, ...GAME]) { x.BG.banner.screen(s); await tick(); }
  assert.equal(x.loads().length, 0);
});
await t('web build: no banner', async () => {
  const x = fresh({ platform: 'web', native: false }); for (const s of MENU) { x.BG.banner.screen(s); await tick(); } assert.equal(x.calls.length, 0);
});
for (const network of ['kidoz', 'admob']) {
  await t(network + ': shows on menu/results, hidden on every game screen', async () => {
    const x = fresh({ network, mode: network === 'admob' ? 'test' : 'on' }); await tick();
    x.BG.banner.screen('title'); await tick();
    assert(x.BG.banner.status().visible && x.BG.banner.status().slot);
    for (const g of GAME) {
      x.BG.banner.screen(g); await tick();
      assert.equal(x.BG.banner.status().visible, false, g); assert.equal(x.BG.banner.status().slot, false, g);
      x.BG.banner.screen('map'); await tick(); assert(x.BG.banner.status().visible);
    }
    clean(x);
    assert.equal(x.calls.filter(c => /showBanner/.test(c.name) && c.name.startsWith(network === 'admob' ? 'a.' : 'k.')).length, network === 'admob' ? 1 : 1 + GAME.length);
  });
  await t(network + ': setPlaying(true) hides it even on an allowed screen, before play starts', async () => {
    const x = fresh({ network, mode: network === 'admob' ? 'test' : 'on' }); await tick();
    x.BG.banner.screen('map'); await tick();
    x.BG.setPlaying(true); assert.equal(x.BG.banner.status().visible, false);
    x.BG.banner.screen('results'); await tick(); assert.equal(x.BG.banner.status().visible, false, 'results while still playing');
    x.BG.setPlaying(false); await tick(); assert(x.BG.banner.status().visible); clean(x);
  });
  await t(network + ': any sheet (purchase, settings, grown-up check) hides it', async () => {
    const x = fresh({ network, mode: network === 'admob' ? 'test' : 'on' }); await tick();
    x.BG.banner.screen('map'); await tick();
    x.BG.banner.overlay(true); await tick(); assert.equal(x.BG.banner.status().visible, false);
    x.BG.banner.overlay(true); x.BG.banner.overlay(false); await tick(); assert.equal(x.BG.banner.status().visible, false, 'nested sheet');
    x.BG.banner.overlay(false); await tick(); assert(x.BG.banner.status().visible);
    x.BG.openMore(); assert.equal(x.BG.banner.status().visible, false, 'More from BIRCO sheet'); // module's own sheet
    const before = x.loads().length; x.BG.openMore(); x.BG.maybePromo('menu', 0); x.BG.openMore(); await tick();
    assert.equal(x.loads().length, before, 'swapping one sheet for another never flashes the banner');
    x.BG.close(); await tick(); assert(x.BG.banner.status().visible, 'back after the last sheet closes');
    clean(x);
  });
}
await t('admob: loaded once, then only hidden/resumed (no reload per screen)', async () => {
  const x = fresh({ network: 'admob', mode: 'test' }); await tick();
  for (let i = 0; i < 5; i++) { x.BG.banner.screen('title'); await tick(); x.BG.banner.screen('fight'); await tick(); }
  assert.equal(x.calls.filter(c => c.name === 'a.showBanner').length, 1);
});
await t('admob: real unit only with a well-formed ID from the build env; test mode uses Google test unit', async () => {
  const { bannerUnit, BANNER_TEST } = fresh().BG._t;
  assert.equal(bannerUnit({ network: 'admob', mode: 'test' }, 'android').adId, BANNER_TEST.android);
  assert.equal(bannerUnit({ network: 'admob', mode: 'on', android: 'ca-app-pub-123/456' }, 'android').adId, 'ca-app-pub-123/456');
  assert.equal(bannerUnit({ network: 'admob', mode: 'on', android: 'oops' }, 'android'), null);
  assert.equal(bannerUnit({ network: 'kidoz', mode: 'on' }, 'web'), null);
});
await t('Full Game owners: no banner unless the game sets forOwners', async () => {
  const x = fresh({ owned: true }); await tick(); x.BG.banner.screen('title'); await tick(); assert.equal(x.loads().length, 0);
  const y = fresh({ owned: true, forOwners: true }); await tick(); y.BG.banner.screen('title'); await tick(); assert.equal(y.loads().length, 1);
  const z = fresh(); await tick(); z.BG.banner.screen('title'); await tick(); z.setOwned(true); z.BG.banner.refresh(); await tick();
  assert.equal(z.BG.banner.status().visible, false, 'hidden right after purchase');
});
await t('kids games: kids-only network (kidoz) or nothing', async () => {
  const x = fresh({ kids: true, network: 'admob', mode: 'test' }); await tick(); x.BG.banner.screen('title'); await tick(); assert.equal(x.loads().length, 0);
  const y = fresh({ kids: true }); await tick(); y.BG.banner.screen('title'); await tick(); assert.equal(y.loads().length, 1);
});
await t('fuzz: 300 random walks, the banner is visible exactly when allowed and never loads elsewhere', async () => {
  let seed = 7; const rnd = k => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % k; };
  for (let run = 0; run < 300; run++) {
    const net = run % 2 ? 'kidoz' : 'admob', x = fresh({ network: net, mode: net === 'admob' ? 'test' : 'on' }); await tick();
    let open = 0;
    for (let step = 0; step < 25; step++) {
      const r = rnd(10);
      if (r < 6) x.BG.banner.screen([...MENU, ...GAME][rnd(MENU.length + GAME.length)]);
      else if (r < 8) x.BG.setPlaying(!!rnd(2));
      else if (r === 8) { x.BG.banner.overlay(true); open++; }
      else if (open) { x.BG.banner.overlay(false); open--; }
      await tick();
      assert.equal(x.BG.banner.status().visible, x.BG.banner.allowed(), 'run ' + run + ' step ' + step);
    }
    clean(x);
  }
});
console.log(n + ' banner tests passed');

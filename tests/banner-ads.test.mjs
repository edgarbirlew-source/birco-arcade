// End-to-end proof (real game page in Chromium) that the bottom banner never shows or loads on a game screen.
// Covers: street run, VS Arena, Online VS, Full Game / grown-up check sheets, More from BIRCO, Full Game owners,
// and the web AdSense path (no ad request ever leaves the page during play). Also proves OFF means no ads at all.
// Each "ON" run watches every animation frame: if the banner is up while a round is running, it fails.
// Run: node tests/banner-ads.test.mjs   (needs Playwright + Chromium; CI installs them)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = new URL('..', import.meta.url).pathname;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml' };
const AD_HOST = /googlesyndication\.com|doubleclick\.net|googleadservices\.com|adservice\.google|googletagservices/;

let server, base, browser;
before(async () => {
  server = createServer(async (req, res) => {
    const p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
    try { const b = await readFile(join(ROOT, p.endsWith('/') ? p + 'index.html' : p)); res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' }); res.end(b); }
    catch { res.writeHead(404); res.end(); }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch();
});
after(async () => { await browser?.close(); server?.close(); });

// A fake store-app bridge (what app/src/native.js installs in the phone apps), with a banner that records itself.
const fakeStore = ({ banner, owned = false }) => `
  window.__vis = false; window.__shows = 0; window.__violations = [];
  window.BircoStore = { native: true, platform: 'android', store: 'Google Play',
    full: { price: async () => '$3.99', owned: async () => ${owned}, buy: async () => false, restore: async () => false },
    ads: { start: async () => {}, available: () => false, show: async () => false, privacyRequired: () => false, privacyOptions: () => {} },
    banner: { enabled: () => ${banner}, show() { window.__shows++; window.__vis = true; }, hide() { window.__vis = false; }, visible: () => window.__vis } };`;

// Runs in the page: every frame, a banner (native or AdSense) that is up on a screen where it must not be is a violation.
const watcher = `
  (function () {
    const bad = () => {
      const $ = (id) => document.getElementById(id);
      if (!$('ov')) return null;
      if ($('ov').hidden) return 'game round';
      if (!$('netCard').hidden) return 'online room';
      if (typeof SAVE !== 'undefined' && SAVE.mode === 'online') return 'online mode';
      if (document.querySelector('.sheet')) return 'payment sheet';
      if (document.querySelector('.bp-ov')) return 'promo screen';
      return null;
    };
    const up = () => window.__vis || !!document.querySelector('ins.adsbygoogle');
    function f() { const b = bad(); if (b && up()) window.__violations.push(b); requestAnimationFrame(f); }
    addEventListener('DOMContentLoaded', () => requestAnimationFrame(f));
  })();`;

async function open({ store, web, saveFull = false }) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
  const page = await ctx.newPage();
  const adRequests = [];
  await page.route('**/*', (route) => {
    const u = route.request().url();
    if (AD_HOST.test(u)) { adRequests.push(u); return route.fulfill({ status: 200, contentType: 'text/javascript', body: 'window.adsbygoogle=window.adsbygoogle||[];' }); }
    if (u.startsWith(base)) return route.continue();
    return route.abort(); // no other network (PeerJS cloud, live promo.json)
  });
  await page.addInitScript(`window.__vis=false;window.__shows=0;window.__violations=[];` + (store || '') + (web ? `window.BIRCO_ADS=${JSON.stringify(web)};` : '') +
    (saveFull ? `try{const k=Object.keys(localStorage);}catch(e){}` : '') + watcher);
  await page.goto(base + 'index.html');
  await page.waitForFunction(() => typeof SAVE !== 'undefined' && !document.getElementById('ov').hidden);
  // The once-per-session full-screen promo fires on a timer after results; the walk opens it on purpose instead.
  await page.evaluate(() => { if (window.BircoPromo) BircoPromo.maybeInterstitial = () => {}; });
  if (saveFull) { await page.evaluate(() => { SAVE.full = true; save(); renderMenus(); FG.refresh(); BircoBanner.sync(); }); }
  await page.waitForTimeout(200);
  return { ctx, page, adRequests };
}

const state = (page) => page.evaluate(() => ({ vis: window.__vis, ins: document.querySelectorAll('ins.adsbygoogle').length,
  slot: !!document.getElementById('birco-ad-slot') && !document.getElementById('birco-ad-slot').hidden,
  playing: document.getElementById('ov').hidden, violations: window.__violations.slice(0, 5), shows: window.__shows }));

// Samples the banner through a running round: it must stay down the whole time.
async function duringPlay(page, ms = 1500) {
  for (let t = 0; t < ms; t += 100) {
    const s = await state(page);
    if (s.playing) assert.ok(!s.vis && !s.ins && !s.slot, 'banner up during a round');
    await page.waitForTimeout(100);
  }
}

async function startRound(page, mode, arena) {
  await page.evaluate(({ mode, arena }) => { SAVE.mode = mode; if (arena) SAVE.arena = arena; save(); renderMenus(); }, { mode, arena });
  await page.click('#go');
  await page.waitForFunction(() => document.getElementById('ov').hidden);
}
async function wreck(page) {
  await page.evaluate(() => { S.shield = 0; if (S.p) S.p.inv = 0; hurt(1e6); });
  await page.waitForFunction(() => !document.getElementById('ov').hidden, null, { timeout: 8000 });
  await page.waitForTimeout(100);
}

// The full walk through every screen. `expectUp` = banner should be up on menus/results in this setup.
async function walk(page, expectUp) {
  const menu = await state(page);
  assert.equal(menu.vis || menu.ins > 0, expectUp, 'main menu');

  await startRound(page, 'street');               // street run
  await duringPlay(page);
  await wreck(page);                               // results
  const res = await state(page);
  assert.equal(res.vis || res.ins > 0, expectUp, 'results screen');

  await startRound(page, 'arena', 'city');         // VS Arena
  await duringPlay(page);
  await wreck(page);
  assert.equal((await state(page)).vis || (await state(page)).ins > 0, expectUp, 'arena results');

  await page.evaluate(() => { SAVE.mode = 'online'; save(); renderMenus(); }); // Online VS mode + room screen
  await page.waitForTimeout(50);
  assert.ok(!(await state(page)).vis && !(await state(page)).ins, 'online mode menu');
  await page.click('#go');
  await page.waitForTimeout(300);
  assert.ok(!(await state(page)).vis && !(await state(page)).ins, 'online room');
  await page.evaluate(() => { try { netLeave(); } catch (e) {} SAVE.mode = 'street'; save(); showOverlay('title'); });
  await page.waitForTimeout(100);

  if (await page.evaluate(() => !document.getElementById('fullBtn').hidden)) { // Full Game sheet (payment)
    await page.click('#fullBtn');
    await page.waitForSelector('.sheet');
    await page.waitForTimeout(50);
    assert.ok(!(await state(page)).vis, 'full game sheet');
    await page.evaluate(() => FG.close());
  }
  await page.evaluate(() => { if (window.BircoPromo) BircoPromo.open(); }); // More from BIRCO
  await page.waitForTimeout(100);
  if (await page.$('.bp-ov')) {
    assert.ok(!(await state(page)).vis && !(await state(page)).ins, 'promo screen');
    await page.evaluate(() => document.querySelectorAll('.bp-ov').forEach((e) => e.remove()));
  }
  await page.waitForTimeout(100);
  const v = await state(page);
  assert.deepEqual(v.violations, [], 'banner was up on a game, online, payment or promo screen');
}

test('OFF (web, no config): no slot, no banner, no ad request anywhere', async () => {
  const { ctx, page, adRequests } = await open({});
  assert.equal(await page.evaluate(() => BircoBanner.mode()), null);
  await walk(page, false);
  assert.equal(await page.$('#birco-ad-slot'), null);
  assert.deepEqual(adRequests, []);
  await ctx.close();
});

test('OFF (store app build with banner off): banner never asked to show', async () => {
  const { ctx, page, adRequests } = await open({ store: fakeStore({ banner: false }) });
  await walk(page, false);
  assert.equal(await page.evaluate(() => window.__shows), 0);
  assert.deepEqual(adRequests, [], 'store apps never load AdSense');
  await ctx.close();
});

test('OFF (web config present but on:false or malformed): no ads', async () => {
  for (const web of [{ on: false, client: 'ca-pub-1234567890123456', slot: '1234567890' }, { on: true, client: 'pub-x', slot: '1' }]) {
    const { ctx, page, adRequests } = await open({ web });
    await walk(page, false);
    assert.deepEqual(adRequests, []);
    await ctx.close();
  }
});

test('ON (store app): banner on menus and results only, never during any round', async () => {
  const { ctx, page, adRequests } = await open({ store: fakeStore({ banner: true }) });
  await walk(page, true);
  assert.ok(await page.evaluate(() => document.body.classList.contains('birco-ad-slot')), 'slot reserved');
  assert.deepEqual(adRequests, [], 'store apps never load AdSense');
  await ctx.close();
});

test('ON (store app) + Full Game owner: no banner at all', async () => {
  const { ctx, page } = await open({ store: fakeStore({ banner: true, owned: true }), saveFull: true });
  await walk(page, false);
  await ctx.close();
});

test('ON (web AdSense): kid-tagged ad on menus only; no ad request during any round', async () => {
  const { ctx, page, adRequests } = await open({ web: { on: true, client: 'ca-pub-1234567890123456', slot: '1234567890' } });
  const ins = await page.$eval('ins.adsbygoogle', (e) => ({ age: e.dataset.tagForAgeTreatment, w: e.style.width, h: e.style.height }));
  assert.deepEqual(ins, { age: '1', w: '320px', h: '50px' });
  assert.equal(await page.evaluate(() => window.adsbygoogle.requestNonPersonalizedAds), 1);
  // record ad requests made while a round is running
  const playReqs = [];
  page.on('request', async (r) => { if (AD_HOST.test(r.url())) { const playing = await page.evaluate(() => document.getElementById('ov').hidden).catch(() => false); if (playing) playReqs.push(r.url()); } });
  await walk(page, true);
  assert.deepEqual(playReqs, [], 'ad request during a round');
  assert.ok(adRequests.length >= 1, 'AdSense loaded on a menu');
  await ctx.close();
});

test('slot is reserved: no button or control ever sits under the ad (phone, short phone, unfolded, landscape)', async () => {
  for (const viewport of [{ width: 390, height: 844 }, { width: 360, height: 640 }, { width: 884, height: 1000 }, { width: 844, height: 390 }]) {
    const { ctx, page } = await open({ store: fakeStore({ banner: true }) });
    await page.setViewportSize(viewport);
    await page.waitForTimeout(150);
    const check = () => page.evaluate(() => {
      const slot = document.getElementById('birco-ad-slot').getBoundingClientRect();
      const hit = [...document.querySelectorAll('button,.pad,.joy,input,canvas,.stage')].filter((e) => e.offsetParent || e.tagName === 'CANVAS')
        .map((e) => { // clip to the scrolling menu: a button scrolled out of the menu's box is not on screen
          const r = e.getBoundingClientRect(), ov = document.getElementById('ov');
          const c = ov.contains(e) && e !== ov ? ov.getBoundingClientRect() : null;
          return [e.id || e.className, c ? { top: Math.max(r.top, c.top), bottom: Math.min(r.bottom, c.bottom), height: Math.min(r.bottom, c.bottom) - Math.max(r.top, c.top) } : r];
        }).filter(([, r]) => r.height > 0 && r.bottom > slot.top + 0.5 && r.top < slot.bottom);
      return { slotTop: slot.top, hit: hit.map(([n, r]) => n + '@' + Math.round(r.bottom)) };
    });
    const menu = await check();
    assert.deepEqual(menu.hit, [], `${viewport.width}x${viewport.height} menu: under the ad slot`);
    await startRound(page, 'street');            // during play the slot stays reserved (empty), so nothing moved
    const play = await check();
    assert.deepEqual(play.hit, [], `${viewport.width}x${viewport.height} play`);
    await ctx.close();
  }
});

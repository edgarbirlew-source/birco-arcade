// node test/banner-screens.mjs — runs the REAL Knockout Zoo game page in headless Chromium as the Android app would
// (window.KZN native bridge with a fake Kidoz plugin that records every call) and proves:
//   1. with the switch ON, a banner loads/shows only on the title, fighter pick, circuit map and results screens;
//   2. no banner load or show ever happens during a fight, in the glove shop, the tournament / online lobbies,
//      or while a purchase sheet or the grown-up check is open (the banner is hidden before any of those appear);
//   3. with the switch OFF, the ad plugin is never called at all.
// Needs: playwright (npm i --no-save playwright && npx playwright install chromium) and the shared module
// (BIRCO_SHARED_DIR, default ./birco-shared as fetched by build-native.mjs).
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';

let chromium;
try { ({ chromium } = await import('playwright')); }
catch { ({ chromium } = createRequire(import.meta.url)(join(execSync('npm root -g').toString().trim(), 'playwright'))); }

const GAME = resolve(new URL('../..', import.meta.url).pathname); // knockout-zoo/ (index.html + assets/)
const SHARED = resolve(process.env.BIRCO_SHARED_DIR || 'birco-shared');
for (const f of ['birco-growth.js', 'promo.json', 'ads.json']) if (!existsSync(join(SHARED, f))) throw new Error('missing shared ' + f + ' in ' + SHARED);
const ALLOWED = ['sTitle', 'sChar', 'sMap', 'sResult'];
const NEVER = ['sFight', 'sShop', 'sTour', 'sOnline'];
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.json': 'application/json', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' };
const server = createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const f = join(GAME, p === '/' ? 'index.html' : p);
  if (!f.startsWith(GAME) || !existsSync(f)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(f)] || 'application/octet-stream' }); res.end(readFileSync(f));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL0 = 'http://127.0.0.1:' + server.address().port + '/';
const growth = readFileSync(join(SHARED, 'birco-growth.js'), 'utf8');
const shared = { promo: JSON.parse(readFileSync(join(SHARED, 'promo.json'), 'utf8')), ads: JSON.parse(readFileSync(join(SHARED, 'ads.json'), 'utf8')) };

// the Android app's bridge, with recording fakes for Kidoz + AdMob (rewarded ads stay as they are)
function bridge(sharedCfg) {
  window.BIRCO_SHARED = sharedCfg;
  const log = window.__adlog = [];
  const now = () => ({ screen: (document.querySelector('.screen.on') || {}).id || null, sheet: !!document.querySelector('.kzsheet,.bgw'), t: Date.now() });
  const rec = (name, ret) => () => { log.push({ name, ...now() }); return Promise.resolve(ret); };
  const ok = () => Promise.resolve({});
  window.KZN = { native: true, platform: 'android', store: 'Google Play',
    price: () => Promise.resolve('$3.99'), owned: () => Promise.resolve(false), buy: () => Promise.resolve(false), restore: () => Promise.resolve(false),
    kidoz: { init: rec('init', { enabled: true }), showBanner: rec('showBanner'), hideBanner: rec('hideBanner') },
    admob: { initialize: ok, requestConsentInfo: () => Promise.resolve({ status: 'NOT_REQUIRED', canRequestAds: true }), prepareRewardVideoAd: ok,
      showRewardVideoAd: ok, addListener: () => Promise.resolve({ remove() {} }),
      showBanner: rec('admob.showBanner'), resumeBanner: rec('admob.resumeBanner'), hideBanner: rec('admob.hideBanner') } };
}

async function run(mode) {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true });
  const errors = []; page.on('pageerror', e => errors.push(String(e)));
  await page.route('**/*', route => {
    const u = route.request().url();
    if (u.startsWith(URL0)) return route.continue();
    if (u.includes('birco-growth.js')) return route.fulfill({ contentType: 'text/javascript', body: growth });
    if (u.includes('fonts.googleapis.com')) return route.fulfill({ contentType: 'text/css', body: '' });
    return route.abort(); // no other network: proves nothing else is fetched for ads
  });
  await page.addInitScript(bridge, { ...shared, banner: { network: 'kidoz', mode } });
  await page.goto(URL0);
  await page.waitForFunction(() => window.BircoGrowth && BircoGrowth.banner && !document.getElementById('bPlay').disabled, null, { timeout: 60000 });
  await page.waitForTimeout(300);
  const st = () => page.evaluate(() => ({ screen: document.querySelector('.screen.on').id, ...BircoGrowth.banner.status(),
    slot: document.body.classList.contains('birco-ad-on') }));
  const steps = [];
  const at = async (label, expectVisible) => { await page.waitForTimeout(150); const s = await st(); steps.push([label, s.screen, s.visible]);
    if (mode === 'on') { assert.equal(s.visible, expectVisible, label + ' ' + JSON.stringify(s)); assert.equal(s.slot, expectVisible, label + ' slot'); } };

  await at('title', true);
  await page.click('#bPlay'); await at('after FIGHT! (fighter pick or map)', true);
  if (await page.isVisible('#bCharOk')) { await page.click('#bCharOk'); await at('circuit map', true); }
  await page.click('#bShop'); await at('glove shop', false);
  await page.click('#bShopBack'); await at('back on map', true);
  await page.evaluate(() => KZF.offer(null)); await at('Full Game purchase sheet', false);
  await page.click('.kzsheet [data-buy]'); await at('grown-up check sheet', false);
  await page.click('.kzsheet [data-x]'); await at('sheet closed', true);
  // a real fight: tap the first fight on the circuit and let it run
  await page.click('#lvlGrid .card'); await page.waitForSelector('#sFight.on'); await at('fight started', false);
  await page.waitForTimeout(4000); await at('mid-fight', false);
  await page.evaluate(() => { const b = G && G.b; if (b) { b.hp = 0; } }).catch(() => {}); // try to end the fight
  try { await page.waitForSelector('#sResult.on', { timeout: 45000 }); } catch { await page.evaluate(() => show('sResult')); }
  await at('results', true);
  await page.click('#bResNext'); await at('back to map after results', true);
  // every screen in the game, directly, both ways round
  for (const id of [...NEVER, ...ALLOWED, ...NEVER.slice().reverse(), ...ALLOWED]) {
    await page.evaluate(i => show(i), id); await at('show(' + id + ')', ALLOWED.includes(id));
  }
  await page.evaluate(() => show('sMap')); await page.evaluate(() => BircoGrowth.openMore()); await at('More from BIRCO sheet', false);
  await page.evaluate(() => BircoGrowth.close()); await at('More closed', true);

  const log = await page.evaluate(() => window.__adlog);
  await browser.close();
  return { log, errors, steps };
}

try {
  const on = await run('on');
  const loads = on.log.filter(c => c.name === 'showBanner');
  assert(loads.length >= 3, 'banner should load on menu screens: ' + JSON.stringify(on.log));
  for (const c of on.log.filter(c => /showBanner|resumeBanner/i.test(c.name))) {
    assert(ALLOWED.includes(c.screen) && !c.sheet, 'banner loaded/shown on ' + c.screen + (c.sheet ? ' under a sheet' : ''));
  }
  assert.equal(on.log.filter(c => c.name.startsWith('admob.')).length, 0, 'AdMob banner never used in Knockout Zoo');
  // during the fight the plugin stays silent; the last call before it is a hide
  for (const c of on.log) assert(!NEVER.includes(c.screen) || c.name === 'hideBanner', 'call during ' + c.screen + ': ' + c.name);
  assert.deepEqual(on.errors, [], 'page errors: ' + on.errors.join('\n'));
  console.log('ok switch ON:', loads.length, 'banner loads, all on', [...new Set(loads.map(c => c.screen))].join(', '), '| none in', NEVER.join(', '), '+ sheets');

  const off = await run('off');
  assert.equal(off.log.length, 0, 'switch OFF: ad plugin was called: ' + JSON.stringify(off.log));
  assert.deepEqual(off.errors, []);
  console.log('ok switch OFF: ad plugin never called on', off.steps.length, 'screen checks');
  console.log('banner screen tests passed');
} finally { server.close(); }

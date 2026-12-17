// Gameucate IQ store screenshots, taken from the app's own bundled game (www) served locally, as the store app sees it:
// the native-app flag is on (so website-only features stay hidden) and Gameucate Plus is unlocked through a fake store.
// Run by .github/workflows/gameucate-shots.yml. Output: out/<device>/*.png, out/review/paywall.png, out/play/feature.png
import { chromium } from 'playwright';
import fs from 'node:fs';
const URL = process.env.GQ_URL || 'http://127.0.0.1:8080/';
const DEV = {
  iphone: { viewport: { width: 440, height: 956 }, deviceScaleFactor: 3 },   // 1320x2868 (6.9")
  ipad: { viewport: { width: 1032, height: 1376 }, deviceScaleFactor: 2 },   // 2064x2752 (13")
  'play-phone': { viewport: { width: 540, height: 960 }, deviceScaleFactor: 2 }, // 1080x1920
  'play-tab7': { viewport: { width: 600, height: 960 }, deviceScaleFactor: 2 },  // 1200x1920
  'play-tab10': { viewport: { width: 800, height: 1280 }, deviceScaleFactor: 2 }, // 1600x2560
};
const only = process.env.GQ_DEVICES ? process.env.GQ_DEVICES.split(',') : Object.keys(DEV);
const fakeStore = (plus) => {
  const noop = () => Promise.resolve({ remove() {} });
  const NP = {
    getPurchases: async () => ({ purchases: plus ? [{ productIdentifier: 'gameucate_plus_yearly', isActive: true }] : [] }),
    getProducts: async () => ({ products: [
      { identifier: 'gameucate_plus_yearly', priceString: '$39.99', introductoryPrice: 0, introEligibility: 0 },
      { identifier: 'gameucate_plus_monthly', priceString: '$4.99', introductoryPrice: 0, introEligibility: 0 }] }),
  };
  const plug = (n) => (n === 'NativePurchases' ? NP : new Proxy({}, { get: (t, k) => (k === 'then' ? undefined : noop) }));
  window.Capacitor = { isNativePlatform: () => true, getPlatform: () => 'ios', isPluginAvailable: () => true,
    Plugins: new Proxy({}, { get: (t, k) => plug(String(k)) }), registerPlugin: plug, convertFileSrc: (s) => s };
  try { localStorage.setItem('gq-plus', JSON.stringify(plus ? { active: true } : { active: false })); } catch {}
};
const b = await chromium.launch();
const log = (...a) => console.log(...a);
async function session(name, opt, plus) {
  const c = await b.newContext({ ...opt, isMobile: true, hasTouch: true });
  await c.addInitScript(fakeStore, plus);
  const p = await c.newPage(); p.setDefaultTimeout(8000);
  p.on('pageerror', (e) => log(name, 'page error:', e.message.slice(0, 200)));
  return { c, p };
}
const wait = (p, ms) => p.waitForTimeout(ms);
const tap = async (p, sel) => { const l = p.locator(sel).first(); if (await l.count()) { await l.click(); await wait(p, 700); return true; } return false; };
const skipExtras = async (p) => { for (const s of ['[data-act="wq-skip"]', '[data-act="wq-done"]']) await tap(p, s); };
async function setGrade(p, grade) { // change the active player's grade, then open their subjects
  await p.evaluate((g) => { const s = JSON.parse(localStorage.getItem('gameucate.v1')); const a = s.profiles.find((x) => x.id === s.activeId); a.grade = g; a.subject = null; localStorage.setItem('gameucate.v1', JSON.stringify(s)); }, grade);
  await p.reload(); await wait(p, 1500);
  if (!(await p.locator('[data-act="subject"]').count())) { await tap(p, '[data-act="pick"]'); await skipExtras(p); }
}
async function pickSubject(p, ids) {
  for (const id of ids) if (await tap(p, `[data-act="subject"][data-id="${id}"]:not([disabled])`)) return id;
  await tap(p, '[data-act="subject"]:not([disabled])'); return 'first';
}
async function newPlayer(p) {
  await p.goto(URL); await p.evaluate(() => localStorage.removeItem('gameucate.v1')); await p.reload(); await wait(p, 1500);
  await p.fill('#pname', 'Maya');
  const pick = p.locator('#newp button:not([type="submit"])'); if (await pick.count()) await pick.nth(Math.min(2, (await pick.count()) - 1)).click();
  await wait(p, 400);
}
for (const name of only) {
  const opt = DEV[name]; const dir = `out/${name}`; fs.mkdirSync(dir, { recursive: true });
  const { c, p } = await session(name, opt, true); log('start', name);
  const shot = async (f) => { await wait(p, 900); await p.screenshot({ path: `${dir}/${f}.png` }); log(name, f); };
  const scene = async (f, fn) => { try { await fn(); await shot(f); } catch (e) { log(name, f, 'FAILED', e.message.slice(0, 200)); } };
  await scene('1-players', () => newPlayer(p));
  await scene('2-grades', async () => { await p.click('#newp [type="submit"]'); await wait(p, 900); if (!(await p.locator('[data-act="grade"]').count())) await tap(p, '[data-act="grades"]'); });
  await scene('3-subjects', async () => { await tap(p, '[data-act="grade"][data-id="3"]'); await skipExtras(p); await p.waitForSelector('[data-act="subject"]'); });
  await scene('4-picture-game', async () => { await setGrade(p, 'k'); await pickSubject(p, ['math', 'reading']); await tap(p, '[data-act="mode"][data-id="game"]') || await tap(p, '[data-act="mode"]'); await wait(p, 2500); });
  await scene('5-high-school', async () => { await setGrade(p, '10'); await pickSubject(p, ['biology', 'chemistry', 'science']); await tap(p, '[data-act="mode"][data-id="quiz"]') || await tap(p, '[data-act="mode"]'); await wait(p, 2000); });
  await scene('6-iq-quest', async () => { await setGrade(p, '4'); await pickSubject(p, ['math']); await tap(p, '[data-act="mode"][data-id="run"]'); await wait(p, 3500); });
  await scene('7-lesson', async () => { await setGrade(p, '5'); await pickSubject(p, ['science', 'math']); await tap(p, '[data-act="lesson"]'); await wait(p, 1500); });
  await scene('8-rewards', async () => { await setGrade(p, '3'); if (!(await tap(p, '[data-act="rewards"]'))) throw new Error('no rewards button'); });
  await c.close();
}
// Paywall, for the subscription review screenshots (iPhone size)
{
  const { c, p } = await session('review', DEV.iphone, false); fs.mkdirSync('out/review', { recursive: true });
  try { await newPlayer(p); await p.click('#newp [type="submit"]'); await wait(p, 900); await tap(p, '[data-act="grade"][data-id="3"]'); await skipExtras(p);
    await tap(p, '[data-act="subject"]:not([disabled])'); await p.waitForSelector('.plus-buy', { timeout: 8000 }); await wait(p, 600);
    await p.screenshot({ path: 'out/review/paywall.png' }); log('review paywall');
  } catch (e) { log('paywall FAILED', e.message.slice(0, 200)); }
  await c.close();
}
// Play feature graphic 1024x500: the stacked logo on the first-run screen, centred
{
  const c = await b.newContext({ viewport: { width: 1024, height: 500 }, deviceScaleFactor: 1 }); await c.addInitScript(fakeStore, true);
  const p = await c.newPage(); fs.mkdirSync('out/play', { recursive: true });
  try { await p.goto(URL); await p.evaluate(() => localStorage.removeItem('gameucate.v1')); await p.reload(); await wait(p, 1500);
    await p.addStyleTag({ content: 'header.top, .profiles, #newp, .parents-btn, .legal-links { display: none !important } main.screen { display: flex; align-items: center; justify-content: center; min-height: 500px } .hero svg, .hero img { max-height: 380px; width: auto }' });
    await wait(p, 600); await p.screenshot({ path: 'out/play/feature.png' }); log('feature graphic');
  } catch (e) { log('feature FAILED', e.message.slice(0, 200)); }
  await c.close();
}
await b.close();

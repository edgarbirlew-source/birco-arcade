// Makes the Robo Recess store screenshots from the live site. Run by .github/workflows/robo-recess-shots.yml
import { chromium } from 'playwright';
import fs from 'node:fs';
const URL = (process.env.RR_URL || 'https://roborecess.com/robo-recess/') + '?test=1';
const DEV = { iphone: { viewport: { width: 956, height: 440 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
  ipad: { viewport: { width: 1376, height: 1032 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } };
const wait = (p, ms) => p.waitForTimeout(ms);
const b = await chromium.launch();
for (const [name, opt] of Object.entries(DEV)) {
  const dir = `out/${name}`; fs.mkdirSync(dir, { recursive: true });
  const c = await b.newContext(opt); const p = await c.newPage();
  await p.addInitScript(() => { window.RRN = { native: true, price: async () => '$1.99', owned: async () => false, buy: async () => false, restore: async () => false }; });
  const shot = async f => { await wait(p, 900); await p.screenshot({ path: `${dir}/${f}.png` }); console.log(name, f); };
  const fresh = async seed => { await p.goto(URL); await p.evaluate(s => { localStorage.clear(); for (const k in s) localStorage.setItem(k, s[k]); }, seed); await p.reload(); await wait(p, 1500); };
  const base = { 'robo-recess-kid': '0', 'robo-recess-grade': '2', 'robo-recess-v2': '2' };
  await fresh(base); await shot('1-title');
  await fresh({ 'robo-recess-kid': '0' }); await p.click('#playBtn'); await shot('3-grade');
  await fresh(base); await p.click('#playBtn'); await shot('2-map');
  await p.locator('.room').nth(0).click(); await shot('6-lesson');
  await p.evaluate(() => __rr.startLevel(0, true)); await wait(p, 2500); await shot('4-play');
  try { await p.click('#reloadBtn', { force: true }); await wait(p, 600); await p.click('#qBtn', { force: true }); await wait(p, 700); await p.click('#hintBtn', { force: true }); } catch (e) { console.log('hint step', e.message); }
  await shot('5-hint');
  await fresh({ ...base, 'robo-recess-v2': '3' }); await p.click('#playBtn'); await wait(p, 400); await p.evaluate(() => __rr.playRoom(3)); await shot('7-paywall');
  await c.close();
}
await b.close();

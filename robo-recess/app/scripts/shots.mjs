// Makes the Robo Recess store screenshots from the live site. Run by .github/workflows/robo-recess-shots.yml
import { chromium } from 'playwright';
import fs from 'node:fs';
const URL = (process.env.RR_URL || 'https://roborecess.com/robo-recess/') + '?test=1';
const DEV = { iphone: { viewport: { width: 956, height: 440 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
  ipad: { viewport: { width: 1376, height: 1032 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  play: { viewport: { width: 960, height: 540 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  playtab: { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } };
const wait = (p, ms) => p.waitForTimeout(ms);
const b = await chromium.launch();
for (const [name, opt] of Object.entries(DEV)) {
  const dir = `out/${name}`; fs.mkdirSync(dir, { recursive: true });
  const c = await b.newContext(opt); const p = await c.newPage(); p.setDefaultTimeout(15000); console.log('start', name);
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
// Play feature graphic 1024x500: the title screen's logo over the hallway, without the buttons and text
{
  const c = await b.newContext({ viewport: { width: 1024, height: 500 }, deviceScaleFactor: 1 }); const p = await c.newPage(); p.setDefaultTimeout(15000); console.log('feature');
  await p.goto(URL); await p.evaluate(() => { localStorage.setItem('robo-recess-kid', '0'); }); await p.reload(); await wait(p, 1500);
  await p.addStyleTag({ content: '#ovTitle .sub, #ovTitle .howto, #ovTitle button, .hud, #pauseBtn, #mapBtn, .ctl { display: none !important } #ovTitle .logoimg { max-height: 420px !important; height: 420px !important; width: auto !important }' });
  await wait(p, 600); fs.mkdirSync('out/play', { recursive: true }); await p.screenshot({ path: 'out/play/feature-1024x500.png' }); await c.close();
}
// Play icon 512 (the hub's logo icon)
try { const r = await fetch(new globalThis.URL('/icon-512.png', URL).href, { signal: AbortSignal.timeout(20000) }); fs.writeFileSync('out/play/icon-512.png', Buffer.from(await r.arrayBuffer())); console.log('icon', r.status); } catch (e) { console.log('icon', e.message); }
await b.close();

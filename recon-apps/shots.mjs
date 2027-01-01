// Store pictures for the four Recon apps, taken from the live site set up the way each app sets it up.
import { chromium } from 'playwright';
import sharp from 'sharp';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const B = 'https://recon-the-raccoon.com';
const sizes = { iphone: [932, 430, 3], ipad: [1366, 1024, 2], phone: [960, 540, 2] };
const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });

async function open(app, w, h, s) {
  const c = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: s, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
  const cfg = { name: app.name, ages: app.ages, adventure: app.adventure, products: { year: `${app.p}_yearly`, month: `${app.p}_monthly` } };
  await c.addInitScript(`window.RECON_APP=${JSON.stringify(cfg)};window.ReconNative={subscribe:async()=>({active:false}),restore:async()=>({active:false}),prices:async()=>({${app.p}_yearly:'$19.99',${app.p}_monthly:'$2.99'})};
    if(!localStorage.getItem('reconapp_profiles')){localStorage.setItem('reconapp_profiles',JSON.stringify([{id:'p1',name:'Sam',age:'${app.ages[0]}',avatar:'recon',seen:{},prog:{},hero:'recon'}]));localStorage.setItem('reconapp_active','p1')}`);
  const pg = await c.newPage();
  pg.on('pageerror', (e) => console.log(app.key, 'page error', String(e)));
  await pg.goto(B + '/recon/', { waitUntil: 'load', timeout: 60000 });
  await pg.waitForTimeout(3000);
  return [c, pg];
}

for (const app of JSON.parse(readFileSync('apps.json')).filter((a) => a.key === process.env.APP)) {
  const out = `out/${app.key}`;
  mkdirSync(out, { recursive: true });
  for (const [size, [w, h, s]] of Object.entries(sizes)) {
    const [c, pg] = await open(app, w, h, s);
    const shot = async (n) => { const t = Date.now(); await pg.screenshot({ path: `${out}/${size}-${n}.jpg`, type: 'jpeg', quality: 90, timeout: 120000 }); console.log(app.key, size, n, Date.now() - t, 'ms'); };
    try {
      await shot(1);
      const locked = pg.locator('.map.locked:visible').first();
      if (await locked.count()) { await locked.click(); await pg.waitForTimeout(1500); await shot('paywall'); await pg.reload(); await pg.waitForTimeout(3000); }
      await pg.locator('.map:visible').first().click();
      await pg.waitForTimeout(25000);
      await shot(2);
      // the game is in a frame: press its start button, then play on for a while
      const press = async () => {
        for (const sel of ['#play:not(.wait)', '#startBtn', 'button:has-text("Start expedition")', 'button:has-text("Got it")', 'button:has-text("Continue")']) {
          for (const f of pg.frames()) {
            const btn = f.locator(sel).first();
            if (await btn.isVisible().catch(() => false)) { console.log(app.key, size, 'press', sel); await btn.evaluate((el) => el.click()).catch(() => {}); return; }
          }
        }
      };
      // heavy 3D worlds and the little ones' boards load slowly without a graphics card
      if (app.key === 'jr' || app.key === 'expedition') {
        for (const f of pg.frames()) await f.locator('#play:not(.wait), #startBtn').first().waitFor({ timeout: 60000 }).catch(() => {});
        await press();
        await pg.waitForTimeout(45000);
      }
      for (let n = 3; n <= 4; n++) {
        await press();
        await pg.waitForTimeout(n === 3 ? 20000 : 12000);
        await shot(n);
      }
    } catch (e) { console.log(app.key, size, String(e).slice(0, 300)); }
    await c.close();
  }
  const [c, pg] = await open(app, 1024, 500, 1);
  await pg.screenshot({ path: `${out}/feature.png` });
  await c.close();
  const icon = Buffer.from(await (await fetch(`${B}/_shell/brand/${app.brand}/icon-1024.png`)).arrayBuffer());
  await sharp(icon).resize(512, 512).flatten({ background: app.color }).png().toFile(`${out}/icon-512.png`);
}
await browser.close();

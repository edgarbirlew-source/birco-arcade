// Puts one Recon store app in www/. `APP=jr|trail|expedition|ruins node build.mjs`
// The games live in a private repo and are public at recon-the-raccoon.com; this downloads the files named in
// files.json and stops if one is not the exact file that was listed (git blob hash). index.html pages are the
// exception: the server adds its web shell to them, which is taken out here.
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import sharp from 'sharp'; // comes with @capacitor/assets

const SITE = 'https://recon-the-raccoon.com';
const app = JSON.parse(readFileSync('apps.json')).find((a) => a.key === process.env.APP);
if (!app) throw new Error('set APP to jr, trail, expedition or ruins');
const files = JSON.parse(readFileSync('files.json'))[app.key];
rmSync('www', { recursive: true, force: true });

async function get(path) {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(SITE + '/' + path.split('/').map(encodeURIComponent).join('/'));
      if (!r.ok) throw new Error(`${path} -> ${r.status}`);
      return Buffer.from(await r.arrayBuffer());
    } catch (e) { if (i === 5) throw e; await new Promise((f) => setTimeout(f, 2000 * i)); }
  }
}
const save = (f, b) => { mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, b); };
const blob = (b) => createHash('sha1').update(`blob ${b.length}\0`).update(b).digest('hex');
/** Replaces text, and stops if the place was not found. */
const must = (s, from, to) => { const y = s.replace(from, () => to); if (y === s) throw new Error(`not found: ${from}`); return y; };

const todo = Object.entries(files);
let bytes = 0;
await Promise.all(Array.from({ length: 12 }, async () => {
  for (let next; (next = todo.pop());) {
    const [path, sha] = next;
    let body = await get(path);
    if (path.endsWith('/index.html')) {
      body = Buffer.from(body.toString('utf8')
        .replace(/\n<meta name="color-scheme" content="light dark">\n<style>@media \(prefers-color-scheme:dark\)\{:root\{--birco-dark:1\}\}<\/style>\n<script src="\/_shell\/fs-guard\.js"><\/script>\n/, '')
        .replace(/<link rel="manifest"[^>]*>/g, ''));
    } else if (blob(body) !== sha) throw new Error(`${path} on the site is not the listed file; update files.json`);
    bytes += body.length;
    save('www/' + path, body);
  }
}));
console.log(Object.keys(files).length, 'files,', Math.round(bytes / 1e6), 'MB');

// The tester unlock code must not be in a store app.
const appJs = 'www/recon/app.js';
let js = readFileSync(appJs, 'utf8');
js = must(js, /var TESTER_CODE = '[^']*';/, 'var TESTER_CODE = null;');
const at = js.indexOf('  /* TEST BUILD ONLY (comes out before store submission): the tester link. */');
if (at < 0) throw new Error('tester link not found');
writeFileSync(appJs, js.slice(0, at) + '})();\n');

// Fonts the Ruins page takes from Google come off: a children's app calls no outside server.
if (app.slug === 'recon-ruins') {
  const f = 'www/recon-ruins/index.html';
  writeFileSync(f, readFileSync(f, 'utf8').replace(/<link[^>]*fonts\.(googleapis|gstatic)\.com[^>]*>/g, ''));
}

await build({ entryPoints: ['src/native.js'], bundle: true, format: 'iife', define: { REVIEW_HASH: JSON.stringify(process.env.PLATFORM === 'android' ? '72eb517a64955c5091d993f9821d8000036e294bd6dc81b82f63eb6c3832f25f' : '') }, minify: true, outfile: 'www/native.js', target: 'es2020', nodePaths: ['node_modules'] });
const cfg = { name: app.name, ages: app.ages, adventure: app.adventure, products: { unlock: `${app.p}_unlock` } };
const head = `<script>window.RECON_APP=${JSON.stringify(cfg)}</script><script src="/native.js"></script>`;
for (const page of ['recon/index.html', 'recon/privacy.html', 'recon/terms.html', 'recon/support.html']) {
  const html = readFileSync('www/' + page, 'utf8');
  writeFileSync('www/' + page, must(html, /<head(\s[^>]*)?>/i, html.match(/<head(\s[^>]*)?>/i)[0] + head));
}
save('www/index.html', '<!doctype html><meta charset="utf-8"><script>location.replace("/recon/index.html")</script>');

const BG = app.color;
writeFileSync('capacitor.config.json', JSON.stringify({
  appId: app.id, appName: app.name, webDir: 'www', backgroundColor: BG,
  android: { allowMixedContent: false, webContentsDebuggingEnabled: false },
  plugins: { SplashScreen: { launchAutoHide: true, launchShowDuration: 3000, backgroundColor: BG, showSpinner: false }, SystemBars: { insetsHandling: 'css' } },
}, null, 2));
rmSync('assets', { recursive: true, force: true });
mkdirSync('assets');
const icon = await sharp(await get(`_shell/brand/${app.brand}/icon-1024.png`)).resize(1024, 1024).flatten({ background: BG }).png().toBuffer();
await sharp(icon).toFile('assets/icon-only.png');
await sharp({ create: { width: 1024, height: 1024, channels: 4, background: BG } }).png().toFile('assets/icon-background.png');
await sharp({ create: { width: 1024, height: 1024, channels: 4, background: '#00000000' } })
  .composite([{ input: await sharp(icon).resize(680).png().toBuffer() }]).png().toFile('assets/icon-foreground.png');
for (const n of ['splash', 'splash-dark']) await sharp({ create: { width: 2732, height: 2732, channels: 4, background: BG } })
  .composite([{ input: await sharp(icon).resize(900).png().toBuffer() }]).png().toFile(`assets/${n}.png`);
console.log('www ready:', app.name);

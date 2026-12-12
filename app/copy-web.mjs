// Builds www/ for the native shells: the web game from the repo root, the shared BIRCO promo module,
// and the bundled store bridge (src/native.js). The store build carries the working store name.
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';
const root = new URL('../', import.meta.url).pathname;
const www = new URL('./www/', import.meta.url).pathname;
const NAME = JSON.parse(readFileSync(new URL('./capacitor.config.json', import.meta.url))).appName;
rmSync(www, { recursive: true, force: true });
mkdirSync(www);
for (const f of ['manifest.webmanifest', 'fonts', 'icons', 'lib']) cpSync(root + f, www + f, { recursive: true });
mkdirSync(www + 'birco');
for (const f of ['promo.js', 'promo.json', 'banner.js', 'icons']) cpSync(root + 'birco/' + f, www + 'birco/' + f, { recursive: true });
// Bottom banner switch (BIRCO ad standard 2026-12-11): BB_BANNER_ADS = off (default) | on. Kidoz keys are read by the
// Android build itself (scripts/android-kidoz.mjs), never here and never from git. The Android workflow runs the
// banner tests before any build with the switch on, so a failing test keeps ads off.
const BANNER = (process.env.BB_BANNER_ADS || 'off').trim().toLowerCase();
if (BANNER !== 'on' && BANNER !== 'off') throw new Error('BB_BANNER_ADS must be on or off');
console.log('bottom banner:', BANNER);
await build({ entryPoints: [new URL('./src/native.js', import.meta.url).pathname], bundle: true, format: 'iife', minify: true, target: 'es2020', outfile: www + 'native.js', nodePaths: [new URL('./node_modules/', import.meta.url).pathname],
  define: { __BB_BANNER__: JSON.stringify(BANNER === 'on') } });

let html = readFileSync(root + 'index.html', 'utf8');
const tag = '<script src="birco/promo.js"></script>';
if (!html.includes(tag)) throw new Error('promo script tag not found in index.html');
html = html.replace(tag, '<script src="native.js"></script>\n' + tag);
html = html.replaceAll('ROAD RAMPAGE', NAME.toUpperCase()).replace(/<title>[^<]*<\/title>/, `<title>${NAME}</title>`);
writeFileSync(www + 'index.html', html);
console.log('www ready for', NAME);

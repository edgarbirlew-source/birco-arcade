// Put the store build of Knockout Zoo in www/: the same game file and art as the web page, fonts on board
// (works offline), the native bridge, and the room shim pointed at the hosted room server for online versus.
import { build } from 'esbuild';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const HOST = 'knockout-zoo-production.up.railway.app'; // Railway room server (server.ts) and the web game friends open
// Shared BIRCO growth module (cross-promo + rewarded ads), one copy for every game: birco-arcade branch birco-shared.
// Fetched at build time so each build bundles the current catalog and ad IDs (BIRCO_SHARED_DIR = local copy for tests).
const SHARED_URL = 'https://raw.githubusercontent.com/edgarbirlew-source/birco-arcade/birco-shared/';
const sharedDir = process.env.BIRCO_SHARED_DIR || 'birco-shared';
if (!process.env.BIRCO_SHARED_DIR) {
  rmSync(sharedDir, { recursive: true, force: true }); mkdirSync(sharedDir, { recursive: true });
  for (const f of ['birco-growth.js', 'promo.json', 'ads.json', 'birco-native-patch.mjs']) {
    const r = await fetch(SHARED_URL + f); if (!r.ok) throw new Error('shared ' + f + ' ' + r.status);
    writeFileSync(sharedDir + '/' + f, await r.text());
  }
}
// BIRCO's own between-fights card (birco-ads PR 5), one shared copy on birco-arcade main: birco/between/ (list + icons
// bundled, no network). BIRCO_BETWEEN_DIR = local copy for tests.
const BETWEEN_URL = 'https://raw.githubusercontent.com/edgarbirlew-source/birco-arcade/main/birco/between/';
const betweenDir = process.env.BIRCO_BETWEEN_DIR || 'birco-between';
if (!process.env.BIRCO_BETWEEN_DIR) {
  rmSync(betweenDir, { recursive: true, force: true }); mkdirSync(betweenDir, { recursive: true });
  for (const f of ['cards.js', 'between.js']) {
    const r = await fetch(BETWEEN_URL + f); if (!r.ok) throw new Error('between ' + f + ' ' + r.status);
    writeFileSync(betweenDir + '/' + f, await r.text());
  }
}
const sharedPromo = JSON.parse(readFileSync(sharedDir + '/promo.json', 'utf8'));
const sharedAds = JSON.parse(readFileSync(sharedDir + '/ads.json', 'utf8'));
// AdMob App ID, SKAdNetwork IDs, tracking text, AD_ID removal -> android/ and ios/ (from ads.json)
execFileSync('node', [sharedDir + '/birco-native-patch.mjs', 'knockout-zoo', '.', sharedDir + '/ads.json'], { stdio: 'inherit' });

rmSync('www', { recursive: true, force: true });
mkdirSync('www', { recursive: true });
await build({ entryPoints: ['src/native.js'], bundle: true, format: 'iife', minify: true, outfile: 'www/native.js', target: 'es2020' });
cpSync('src/fonts', 'www/fonts', { recursive: true });
cpSync(sharedDir + '/birco-growth.js', 'www/birco-growth.js');
cpSync(betweenDir + '/cards.js', 'www/birco-cards.js');
cpSync(betweenDir + '/between.js', 'www/birco-between.js');
writeFileSync('www/birco-shared.js', 'window.BIRCO_SHARED=' + JSON.stringify({ promo: sharedPromo, ads: sharedAds }) + ';');
cpSync('../assets', 'www/assets', { recursive: true });

// room.js: the same shim the server sends at /room.js, but with a fixed server address, and invites that
// link to the web game (a friend without the app just taps the link)
const server = readFileSync('../server.ts', 'utf8');
const m = server.match(/const SHIM = `([\s\S]*?)`;/);
if (!m) throw new Error('room shim not found in server.ts');
const wsLine = "const WS=(location.protocol==='https:'?'wss://':'ws://')+location.host+'/ws';";
if (!m[1].includes(wsLine)) throw new Error('room shim WS line changed');
const shim = m[1].replace(wsLine, `const WS='wss://${HOST}/ws';window.KZ_SHARE_BASE='https://${HOST}/';`);
writeFileSync('www/room.js', shim);

let html = readFileSync('../index.html', 'utf8');
const link = /<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>/;
if (!link.test(html)) throw new Error('font link not found');
html = html.replace(link, '<link rel="stylesheet" href="fonts/fonts.css">');
// Android draws apps edge to edge: without viewport-fit=cover Capacitor keeps the game inside the status and
// navigation bars, so the fight buttons sit above the phone's bottom bar (Edgar 2026-10-29: controls too low).
html = html.replaceAll(',viewport-fit=cover', '');
html = html.replace('</head>', '<style>body{padding-bottom:max(8px,env(safe-area-inset-bottom,0px),var(--safe-area-inset-bottom,0px))}</style></head>');
const i = html.indexOf('<script>');
if (i < 0) throw new Error('game script not found');
// the app bundles the shared module instead of loading it from the CDN (no remote code in store apps)
const cdn = /<script async id="bircoGrowthJs"[^>]*><\/script>\n?/;
if (!cdn.test(html)) throw new Error('birco-growth script tag not found');
html = html.replace(cdn, '');
const cdnBetween = /<script defer id="birco(Cards|Between)Js"[^>]*><\/script>\n?/g;
if ((html.match(cdnBetween) || []).length !== 2) throw new Error('between-fights card script tags not found');
html = html.replace(cdnBetween, '');
html = html.slice(0, html.indexOf('<script>')) + '<script src="room.js"></script>\n<script src="birco-shared.js"></script>\n<script src="birco-growth.js"></script>\n<script src="birco-cards.js"></script>\n<script src="birco-between.js"></script>\n<script src="native.js"></script>\n' + html.slice(html.indexOf('<script>'));
writeFileSync('www/index.html', html);
console.log('www ready');

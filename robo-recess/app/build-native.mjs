// Put the store build of Robo Recess in www/: the game exactly as the live site serves it (source of truth:
// edgarbirlew-source/robo-recess main, deployed to roborecess.com by Vercel and synced to the BIRCO games hub),
// its art files, and the purchase bridge (native.js). The game is one HTML file with no server calls.
// The app has no accounts, ads, analytics or tracking: it collects no personal data (kids' app).
// RR_GAME_DIR: a local folder with the game files (tests); otherwise they are downloaded from RR_BASE.
import { build } from 'esbuild';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import sharp from 'sharp'; // comes with @capacitor/assets

const BASE = (process.env.RR_BASE || 'https://roborecess.com/robo-recess/').replace(/\/?$/, '/');
const ART = ['logo.png', 'sprites.webp', 'icon-192.png', 'icon-512.png',
  ...['red-cap', 'pink-buns', 'purple-ponytail', 'blue-headband', 'green-braid', 'blue-sidepart'].map((k) => `heroes/${k}.webp`)];
async function file(name) {
  if (process.env.RR_GAME_DIR) return readFileSync(process.env.RR_GAME_DIR + '/' + name);
  const r = await fetch(BASE + name);
  if (!r.ok) throw new Error(`could not download ${name} from ${BASE}: ${r.status}`);
  return Buffer.from(await r.arrayBuffer());
}
rmSync('www', { recursive: true, force: true });
mkdirSync('www/heroes', { recursive: true });
await build({ entryPoints: ['src/native.js'], bundle: true, format: 'iife', minify: true, outfile: 'www/native.js', target: 'es2020' });
for (const a of ART) writeFileSync('www/' + a, await file(a));

// app icons for `npm run assets`, made from the game's own logo icon (no art copies in this repo)
mkdirSync('assets', { recursive: true });
const icon = readFileSync('www/icon-512.png');
const BG = { r: 43, g: 40, b: 64, alpha: 1 }; // the logo's background, #2b2840
await sharp(icon).resize(1024, 1024, { kernel: 'lanczos3' }).png().toFile('assets/icon-only.png');
await sharp({ create: { width: 1024, height: 1024, channels: 4, background: BG } }).png().toFile('assets/icon-background.png');
await sharp({ create: { width: 1024, height: 1024, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([{ input: await sharp(icon).resize(680, 680).png().toBuffer(), left: 172, top: 172 }]).png().toFile('assets/icon-foreground.png');

let html = (await file('index.html')).toString('utf8');
const must = (what, n) => { const c = html.split(what).length - 1; if (c !== n) throw new Error(`expected ${n} x ${what}, found ${c}`); };
// the store apps must carry the Full Game paywall (rooms 4-5, $1.99); refuse an older game page
if (!html.includes('robo_recess_full_game') && !html.includes("FKEY='robo-recess-full'")) throw new Error('the live game has no Full Game paywall yet (merge and deploy robo-recess main first)');
// 1) no service worker inside the app (files are already on the phone)
html = html.replace(/<script>if\('serviceWorker' in navigator[^<]*<\/script>/, '');
// 2) the purchase bridge loads before the game so window.RRN exists when the game starts
must('<head>', 1);
html = html.replace('<head>', '<head><script src="native.js"></script>');
// 3) safe areas on phones with notches and gesture bars
html = html.replace('</head>', '<style>body{padding-left:env(safe-area-inset-left,0px);padding-right:env(safe-area-inset-right,0px)}</style></head>');
writeFileSync('www/index.html', html);
console.log('www ready from', process.env.RR_GAME_DIR || BASE);

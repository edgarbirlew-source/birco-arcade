// Puts the store build of Stunt Arena in www/. The game itself lives in edgarbirlew-source/birco-stunt-arena:
// `npm run build:store` there makes it, and its files are kept on the stunt-arena-web branch of this repo (WEB.txt says
// from which commit). STA_GAME_DIR: folder with the store build.
import { build } from 'esbuild';
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import sharp from 'sharp'; // comes with @capacitor/assets

const from = process.env.STA_GAME_DIR; if (!from) throw new Error('set STA_GAME_DIR to the store build of the game');
rmSync('www', { recursive: true, force: true });
cpSync(from, 'www', { recursive: true, filter: (f) => !/(^|\/)(\.git|WEB\.txt)$/.test(f) });

// The app must be the store build: no leaderboard, and with the game's side of ads and the No ads purchase.
for (const f of readdirSync('www/assets').filter((n) => n.endsWith('.js'))) if (readFileSync(`www/assets/${f}`, 'utf8').includes('/api/')) throw new Error(`${f} talks to the score service; make it with npm run build:store`);

if (!readdirSync('www/assets').some((n) => n.endsWith('.js') && readFileSync(`www/assets/${n}`, 'utf8').includes('stunt-arena-no-ads'))) throw new Error('this game build has no ads and purchase part');

await build({ entryPoints: ['src/native.js'], bundle: true, format: 'iife', minify: true, outfile: 'www/native.js', target: 'es2020', nodePaths: ['node_modules'] });
// Same rules as the live site, except that Capacitor needs its own inline bridge script.
// iPhones serve the app from capacitor://localhost, which 'self' does not always cover, so it is named.
const me = "'self' capacitor://localhost https://localhost";
const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src ${me} 'unsafe-inline'; style-src ${me} 'unsafe-inline'; img-src ${me} data: blob:; media-src ${me} blob:; font-src ${me}; connect-src ${me} blob:; base-uri 'none'; form-action 'none'">`;
for (const page of ['index.html', 'privacy.html', 'support.html']) {
  const html = readFileSync(`www/${page}`, 'utf8'); if (html.split('<head>').length !== 2) throw new Error(`no single <head> in ${page}`);
  writeFileSync(`www/${page}`, html.replace('<head>', `<head>${csp}<script src="/native.js"></script>`).replace(/<link rel="manifest"[^>]*>/, ''));
}

// App icons from Edgar's icon. Android gets the whole picture as the front layer, drawn small enough for its round cut.
mkdirSync('assets', { recursive: true });
const BG = { r: 11, g: 14, b: 20, alpha: 1 };
await sharp('store/icon-1024.png').png().toFile('assets/icon-only.png');
await sharp('store/icon-background.png').png().toFile('assets/icon-background.png');
await sharp('store/icon-foreground.png').png().toFile('assets/icon-foreground.png');
for (const n of ['splash', 'splash-dark']) await sharp({ create: { width: 2732, height: 2732, channels: 4, background: BG } })
  .composite([{ input: await sharp('store/logo.png').resize(1000).png().toBuffer() }]).png().toFile(`assets/${n}.png`);
console.log('www ready from', from);

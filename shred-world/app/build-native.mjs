// Puts the store build of Shred World in www/. The game itself lives in edgarbirlew-source/birco-board-game:
// `npm run build:store` there makes it, and its files are kept on the shred-world-web branch of this repo (WEB.txt says
// from which commit). The jungle river film is too big for git and comes from the live site, checked against FILM below.
// SW_GAME_DIR: folder with the store build. SW_FILM_DIR: folder with jungle-river.mp4 and .jpg instead of the live site.
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import sharp from 'sharp'; // comes with @capacitor/assets

const from = process.env.SW_GAME_DIR; if (!from) throw new Error('set SW_GAME_DIR to the store build of the game');
rmSync('www', { recursive: true, force: true });
cpSync(from, 'www', { recursive: true, filter: (f) => !/(^|\/)(\.git|WEB\.txt)$/.test(f) });

// The app must be the store build: no leaderboard, so the game itself sends nothing. From 1.1.0 it must bring its side of ads.
for (const f of readdirSync('www/assets').filter((n) => n.endsWith('.js'))) if (readFileSync(`www/assets/${f}`, 'utf8').includes('/api/')) throw new Error(`${f} talks to the score service; make it with npm run build:store`);
if (!readdirSync('www/assets').some((n) => n.endsWith('.js') && readFileSync(`www/assets/${n}`, 'utf8').includes('Watch an ad to open stop'))) throw new Error('this game build has no ads part');

mkdirSync('www/video', { recursive: true });
const film = JSON.parse(readFileSync('film.json', 'utf8'));
for (const [name, sum] of Object.entries(film)) {
  let data;
  if (process.env.SW_FILM_DIR) data = readFileSync(`${process.env.SW_FILM_DIR}/${name}`);
  else { const r = await fetch(`https://shredworldgame.com/video/${name}`); if (!r.ok) throw new Error(`${name}: ${r.status}`); data = Buffer.from(await r.arrayBuffer()); }
  const got = createHash('sha256').update(data).digest('hex'); console.log(name, data.length, got);
  if (sum && got !== sum) throw new Error(`${name} is not the film this app was tested with`);
  writeFileSync(`www/video/${name}`, data);
}

// Icons for the BIRCO cards between rides.
mkdirSync('www/cards', { recursive: true });
const icons = readdirSync('../../birco/cards').filter((f) => f.endsWith('.webp')); for (const f of icons) cpSync(`../../birco/cards/${f}`, `www/cards/${f}`);

await build({ define: { CARDS: JSON.stringify(icons.map((f) => f.replace('.webp', ''))) }, entryPoints: ['src/native.js'], bundle: true, format: 'iife', minify: true, outfile: 'www/native.js', target: 'es2020' });
// Same rules as the live site, except that Capacitor needs its own inline bridge script.
// iPhones serve the app from capacitor://localhost, which 'self' does not always cover, so it is named.
const me = "'self' capacitor://localhost https://localhost";
const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src ${me} 'unsafe-inline'; style-src ${me} 'unsafe-inline'; img-src ${me} data: blob:; media-src ${me} blob:; font-src ${me}; connect-src ${me}; base-uri 'none'; form-action 'none'">`;
for (const page of ['index.html', 'privacy.html', 'support.html', 'privacy-ads.html', 'support-ads.html']) {
  const html = readFileSync(`www/${page}`, 'utf8'); if (html.split('<head>').length !== 2) throw new Error(`no single <head> in ${page}`);
  writeFileSync(`www/${page}`, html.replace('<head>', `<head>${csp}<script src="/native.js"></script>`).replace(/<link rel="manifest"[^>]*>/, ''));
}

// App icons from Edgar's logo, the same picture as the phone icon of the website.
mkdirSync('assets', { recursive: true });
const BG = { r: 11, g: 31, b: 63, alpha: 1 };
await sharp('store/icon-1024.png').png().toFile('assets/icon-only.png');
await sharp('store/icon-background.png').png().toFile('assets/icon-background.png');
await sharp('store/icon-foreground.png').png().toFile('assets/icon-foreground.png');
for (const n of ['splash', 'splash-dark']) await sharp({ create: { width: 2732, height: 2732, channels: 4, background: BG } })
  .composite([{ input: await sharp('store/icon-foreground.png').resize(1100, 1100).png().toBuffer() }]).png().toFile(`assets/${n}.png`);
console.log('www ready from', from);

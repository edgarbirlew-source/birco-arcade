// Puts the store build of Motorcycle Mania in www/. The game itself lives in edgarbirlew-source/birco-motorcycle-mania:
// the "store files" workflow there makes it, and its files are copied to the moto-web branch of this repo (WEB.txt says
// from which commit). MOTO_WEB_DIR: folder with the store build.
import { build } from 'esbuild';
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import sharp from 'sharp'; // comes with @capacitor/assets

const from = process.env.MOTO_WEB_DIR; if (!from) throw new Error('set MOTO_WEB_DIR to the store build of the game');
rmSync('www', { recursive: true, force: true });
cpSync(from, 'www', { recursive: true, filter: (f) => !/(^|\/)(\.git|WEB\.txt)$/.test(f) });

// The app must be the store build: with the game's side of ads and the No ads purchase.
if (!readdirSync('www/assets').some((n) => n.endsWith('.js') && readFileSync(`www/assets/${n}`, 'utf8').includes('motorcycle-mania-no-ads'))) throw new Error('this game build has no ads and purchase part');

await build({ entryPoints: ['src/native.js'], bundle: true, format: 'iife', minify: true, outfile: 'www/native.js', target: 'es2020', nodePaths: ['node_modules'] });
// Same rules as the live site, except that Capacitor needs its own inline bridge script.
// iPhones serve the app from capacitor://localhost, which 'self' does not always cover, so it is named.
const me = "'self' capacitor://localhost https://localhost";
const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src ${me} 'unsafe-inline'; style-src ${me} 'unsafe-inline'; img-src ${me} data: blob:; media-src ${me} blob:; font-src ${me}; connect-src ${me} blob:; base-uri 'none'; form-action 'none'">`;
for (const page of ['index.html', 'privacy.html', 'support.html']) {
  const html = readFileSync(`www/${page}`, 'utf8'); if (html.split('<head>').length !== 2) throw new Error(`no single <head> in ${page}`);
  writeFileSync(`www/${page}`, html.replace('<head>', `<head>${csp}<script src="/native.js"></script>`).replace(/<link rel="manifest"[^>]*>/, ''));
}

// App icons from the game's icon.
mkdirSync('assets', { recursive: true });
const BG = '#0b1830', art = 'www/brand/icon-1024.png';
await sharp(art).resize(1024, 1024).flatten({ background: BG }).png().toFile('assets/icon-only.png');
await sharp({ create: { width: 1024, height: 1024, channels: 4, background: BG } }).png().toFile('assets/icon-background.png');
await sharp({ create: { width: 1024, height: 1024, channels: 4, background: '#00000000' } })
  .composite([{ input: await sharp(art).resize(680, 680).png().toBuffer() }]).png().toFile('assets/icon-foreground.png');
await sharp('assets/icon-only.png').resize(512).png().toFile('assets/play-icon-512.png');
for (const n of ['splash', 'splash-dark']) await sharp({ create: { width: 2732, height: 2732, channels: 4, background: BG } })
  .composite([{ input: await sharp('www/brand/logo.png').resize(1000).png().toBuffer() }]).png().toFile(`assets/${n}.png`);
console.log('www ready from', from);

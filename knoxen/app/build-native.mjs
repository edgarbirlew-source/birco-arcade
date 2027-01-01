// Puts the store build of Knoxen in www/. The game lives in the private repo edgarbirlew-source/birco-knoxen and is
// already public at knoxensolarflare.com, so the build downloads it from there and checks every file against
// files.json (nothing new is published in this public repo). KNOXEN_DIR: use a local copy of its public/ folder.
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import sharp from 'sharp'; // comes with @capacitor/assets

const SITE = 'https://knoxensolarflare.com';
rmSync('www', { recursive: true, force: true });
for (const [name, sum] of Object.entries(JSON.parse(readFileSync('files.json', 'utf8')))) {
  if (name.includes('..') || name.startsWith('/')) throw new Error(`bad path ${name}`);
  let data;
  if (process.env.KNOXEN_DIR) data = readFileSync(`${process.env.KNOXEN_DIR}/${name}`);
  else { const r = await fetch(`${SITE}/${name}`); if (!r.ok) throw new Error(`${name}: ${r.status}`); data = Buffer.from(await r.arrayBuffer()); }
  if (createHash('sha256').update(data).digest('hex') !== sum) throw new Error(`${name} differs from files.json: the live game changed; run scripts/update-files.mjs and test again`);
  mkdirSync(dirname(`www/${name}`), { recursive: true });
  writeFileSync(`www/${name}`, data);
}

await build({ entryPoints: ['src/native.js'], bundle: true, format: 'iife', minify: true, outfile: 'www/native.js', target: 'es2020', nodePaths: ['node_modules'] });
// Capacitor needs its own inline bridge script; iPhones serve the app from capacitor://localhost.
const me = "'self' capacitor://localhost https://localhost";
const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src ${me} 'unsafe-inline'; style-src ${me} 'unsafe-inline'; img-src ${me} data: blob:; media-src ${me} blob:; font-src ${me}; connect-src ${me}; base-uri 'none'; form-action 'none'">`;
for (const page of ['index.html', 'privacy.html', 'support.html']) {
  const html = readFileSync(`www/${page}`, 'utf8'); if (html.split('<head>').length !== 2) throw new Error(`no single <head> in ${page}`);
  writeFileSync(`www/${page}`, html.replace('<head>', `<head>${csp}<script src="/native.js"></script>`).replace(/<link rel="manifest"[^>]*>/, ''));
}

mkdirSync('assets', { recursive: true });
for (const n of ['icon-only', 'icon-foreground', 'icon-background']) await sharp(`store/${n}.png`).png().toFile(`assets/${n}.png`);
for (const n of ['splash', 'splash-dark']) await sharp({ create: { width: 2732, height: 2732, channels: 4, background: '#0d0b08' } })
  .composite([{ input: await sharp('store/icon-only.png').resize(900, 900).png().toBuffer() }]).png().toFile(`assets/${n}.png`);
console.log('www ready');

// Puts the iPhone build of Cross Country Chaos in www/. The game lives in edgarbirlew-source/car-game: its public build
// (PUBLIC=1 bash build.sh), less the website-only files and the cars the store apps leave out, is kept on the
// cross-country-chaos-web branch of this repo (WEB.txt says from which commit). CCC_GAME_DIR: folder with that build.
import { build } from 'esbuild';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import sharp from 'sharp'; // comes with @capacitor/assets

const from = process.env.CCC_GAME_DIR; if (!from) throw new Error('set CCC_GAME_DIR to the public build of the game');
rmSync('www', { recursive: true, force: true });
cpSync(from, 'www', { recursive: true, filter: (f) => !/(^|\/)(\.git|WEB\.txt|app|\.well-known|sw\.js)$/.test(f) && !f.endsWith('.b64.txt') });
for (const f of ['privacy.html', 'support.html']) if (!existsSync(`www/${f}`)) throw new Error(`no ${f} in the game build`);

await build({ entryPoints: ['src/native.js'], bundle: true, format: 'iife', minify: true, outfile: 'www/native.js', target: 'es2020', nodePaths: ['node_modules'] });
const me = "'self' capacitor://localhost", server = 'https://birco-photo-import.edgarbirlew.workers.dev wss://birco-photo-import.edgarbirlew.workers.dev';
const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src ${me} 'unsafe-inline' 'wasm-unsafe-eval'; style-src ${me} 'unsafe-inline'; img-src ${me} data: blob:; media-src ${me} data: blob:; font-src ${me} data:; connect-src ${me} data: blob: ${server}; worker-src blob:; manifest-src ${me}; base-uri 'none'; form-action 'none'">`;
const html = readFileSync('www/index.html', 'utf8'); if (html.split('<head>').length !== 2) throw new Error('no single <head> in index.html');
writeFileSync('www/index.html', html.replace('<head>', () => `<head>${csp}<script>window.CCC_STORE='ios'</script><script src="native.js"></script>`).replace(/<link rel="manifest"[^>]*>/, ''));

mkdirSync('assets', { recursive: true });
await sharp('store/icon-1024.png').flatten({ background: '#000000' }).png().toFile('assets/icon-only.png');
for (const n of ['splash', 'splash-dark']) await sharp({ create: { width: 2732, height: 2732, channels: 4, background: '#000000' } })
  .composite([{ input: await sharp('store/icon-1024.png').resize(900).png().toBuffer() }]).png().toFile(`assets/${n}.png`);
console.log('www ready from', from);

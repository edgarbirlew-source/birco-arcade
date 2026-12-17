// Gameucate IQ store build, step 1: put the game in ../public exactly as the live site serves it.
// Source of truth: edgarbirlew-source/birco-learning-game (private), deployed by Railway to https://gameucate.app.
// files.json lists every file of that repo's public/ folder with its git blob sha at the commit it names; each download
// is checked against that sha, so the app carries exactly that commit's game (a newer live deploy fails the check:
// refresh files.json first). Two files the live server makes from its environment come from overrides/ instead.
// Then mobile's own scripts/bundle.mjs copies ../public to www/ (rating profile + ads switch) as in the game repo.
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const BASE = (process.env.GQ_BASE || 'https://gameucate.app/').replace(/\/?$/, '/');
const { commit, files } = JSON.parse(readFileSync('files.json', 'utf8'));
const OUT = join('..', 'public');
const sha = (b) => createHash('sha1').update(`blob ${b.length}\0`).update(b).digest('hex');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

rmSync(OUT, { recursive: true, force: true });
const bad = [];
let done = 0, bytes = 0;
async function one([path, want]) {
  let last;
  for (let t = 0; t < 5; t++) {
    try {
      const r = await fetch(BASE + path.split('/').map(encodeURIComponent).join('/'), { headers: { 'cache-control': 'no-cache' } });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const b = Buffer.from(await r.arrayBuffer());
      if (sha(b) !== want) throw new Error('content differs from ' + commit.slice(0, 8));
      const f = join(OUT, path); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, b);
      done++; bytes += b.length; return;
    } catch (e) { last = e; if (String(e.message).startsWith('content')) break; await wait(400 * (t + 1)); }
  }
  bad.push(`${path}: ${last.message}`);
}
const queue = [...files];
await Promise.all(Array.from({ length: 24 }, async () => { while (queue.length) await one(queue.shift()); }));
cpSync('overrides', OUT, { recursive: true });
console.log(`Downloaded ${done}/${files.length} game files (${(bytes / 1e6).toFixed(1)} MB) from ${BASE}, commit ${commit.slice(0, 8)}`);
if (bad.length) { console.error(`${bad.length} files failed:\n` + bad.slice(0, 40).join('\n')); process.exit(1); }

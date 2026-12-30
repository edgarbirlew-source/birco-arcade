// node scripts/update-files.mjs <birco-knoxen/public>
// Rewrites files.json: every game file and its SHA-256. Run after a game change that is live and should go into the apps.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.argv[2]; if (!root) throw new Error('give the game public folder');
const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
const files = Object.fromEntries(walk(root).sort().map((f) => [relative(root, f), createHash('sha256').update(readFileSync(f)).digest('hex')]));
writeFileSync(new URL('../files.json', import.meta.url), JSON.stringify(files, null, 1) + '\n');
console.log(Object.keys(files).length, 'files');

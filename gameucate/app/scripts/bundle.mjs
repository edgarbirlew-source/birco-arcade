// Copies the game (../public) into www/ so the store apps carry it inside the app and play offline (ISSUE-43).
// Teacher, sign-in and class-board pages are website-only, so they are left out. Run before `cap sync`.
// Ads (Edgar memo 2026-12-12): writes www/js/ads-config.js from the environment (off unless ADS_ANDROID / ADS_IOS = on).
import { cpSync, rmSync, existsSync, writeFileSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative, sep } from 'node:path';
import { adsFor } from './ads.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, '..', '..', 'public'), out = process.env.BUNDLE_OUT || join(here, '..', 'www'); // BUNDLE_OUT: tests build elsewhere
const SKIP = new Set(['teach', 'signin', 'live', 'sitemap.xml', 'robots.txt']);
if (!existsSync(join(src, 'index.html'))) throw new Error('public/index.html not found');
rmSync(out, { recursive: true, force: true });
cpSync(src, out, { recursive: true, filter: (p) => !SKIP.has(relative(src, p).split(sep)[0]) });
const app = (p) => { const a = adsFor(p); return { on: a.on, unit: a.on ? a.unit : '' }; };
writeFileSync(join(out, 'js', 'ads-config.js'), `export const ADS_CONFIG = ${JSON.stringify({ web: { on: false, client: '', slot: '' }, android: app('android'), ios: app('ios') })};\n`);
console.log(`Bundled ${src} -> ${out}`);

// Rating profile (REVIEW-READINESS.md): RATING_PROFILE=full (default) keeps every subject, so the store questionnaire is answered for
// the whole game. RATING_PROFILE=9plus leaves Health & PE and NCLEX out of the app (questions, lessons, picker) so the app is not
// "Health or Wellness Topics", "Medical or Treatment Information" or drug/alcohol content, and rates 9+ instead of 13+.
export const PROFILES = { full: [], '9plus': ['health', 'nclex'] };
const profile = process.env.RATING_PROFILE || 'full';
if (!(profile in PROFILES)) throw new Error(`RATING_PROFILE must be one of ${Object.keys(PROFILES).join(', ')}`);
const hide = PROFILES[profile];
writeFileSync(join(out, 'js', 'rating-config.js'), `export const RATING_CONFIG = ${JSON.stringify({ profile, hide })};\n`);
for (const id of hide) {
  const exam = existsSync(join(out, 'js', 'banks', 'prep', `${id}.js`));
  if (exam) { // an exam stays registered (the picker filters it) but holds no questions
    const m = readFileSync(join(out, 'js', 'banks', 'prep', `${id}.js`), 'utf8').match(/export default \{ id: '([^']+)', name: '([^']+)', icon: '[^']*', from: '([^']+)', to: '([^']+)'/);
    writeFileSync(join(out, 'js', 'banks', 'prep', `${id}.js`), `export default { id: '${m[1]}', name: '${m[2]}', icon: '', from: '${m[3]}', to: '${m[4]}', units: [] };\n`);
  } else {
    rmSync(join(out, 'js', 'banks', id), { recursive: true, force: true });
    writeFileSync(join(out, 'js', 'banks', `${id}.js`), 'export default {};\n');
  }
}
if (hide.length) { // lesson text for the hidden subjects goes too
  const f = join(out, 'js', 'lesson-ideas.js'), keep = readFileSync(f, 'utf8').split('\n').filter(l => !hide.some(id => new RegExp(`^\\s*['"]${id}:`).test(l)));
  writeFileSync(f, keep.join('\n'));
}
console.log(`Rating profile: ${profile}${hide.length ? ` (left out: ${hide.join(', ')})` : ''}`);

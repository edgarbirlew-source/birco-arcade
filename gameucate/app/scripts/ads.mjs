// Store-app ads switch (Edgar memo 2026-12-12): AdMob bottom banner, kid-safe. Run in CI after `npm ci`, before `cap sync <platform>`:
//   node scripts/ads.mjs android|ios
// OFF (default): nothing happens, so the app carries NO ad SDK at all (store forms: "no ads", "no data collected").
// ON (ADS_ANDROID=on / ADS_IOS=on + ADMOB_APP_ID_<PLATFORM> + ADMOB_BANNER_<PLATFORM> from CI secrets, never git):
// adds the AdMob plugin to this CI checkout's package.json (cap sync only links plugins listed there) for that one build; never commit it. bundle.mjs writes the banner id into www/js/ads-config.js.
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const ADMOB_PLUGIN = '@capacitor-community/admob@8.5.1'; // 8.x = Capacitor 8 (9.x needs Capacitor 9)
const ID = /^ca-app-pub-\d{16}[~/]\d{10}$/;
// iPhone/iPad stay ad-free (Edgar memo 2026-12-12, newer than the card): Apple 1.3 needs documented kids practices + human review
// of every ad creative, which AdMob/AdSense can't document. Only a network that documents that may ever be added here.
export const IOS_ADS_ALLOWED = false;
export function adsFor(platform, env = process.env) {
  const P = platform.toUpperCase();
  if (platform === 'ios' && !IOS_ADS_ALLOWED) return { on: false };
  if (env[`ADS_${P}`] !== 'on') return { on: false };
  const appId = env[`ADMOB_APP_ID_${P}`] || '', unit = env[`ADMOB_BANNER_${P}`] || '';
  if (!ID.test(appId) || !ID.test(unit)) throw new Error(`ADS_${P}=on needs ADMOB_APP_ID_${P} and ADMOB_BANNER_${P} secrets (ca-app-pub-...)`);
  return { on: true, appId, unit };
}

const platform = process.argv[2];
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (!['android', 'ios'].includes(platform)) throw new Error('usage: node scripts/ads.mjs android|ios');
  const a = adsFor(platform);
  if (!a.on) console.log(`Ads ${platform}: off (no ad SDK in this build)`);
  else { execFileSync('npm', ['install', '--save-exact', ADMOB_PLUGIN], { stdio: 'inherit' }); console.log(`Ads ${platform}: on (AdMob, child-directed)`); }
}

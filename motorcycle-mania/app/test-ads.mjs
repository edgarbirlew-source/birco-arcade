// For test builds: swaps every ad unit in monetization.json for Google's test units, so trying the app never shows or taps a real ad.
// Run it before `npm run build` (it changes the file in this checkout only; never commit the result). The app ids stay.
import { readFileSync, writeFileSync } from 'node:fs';
const file = new URL('./monetization.json', import.meta.url), cfg = JSON.parse(readFileSync(file, 'utf8'));
const TEST = {
  android: { rewarded: '5224354917', interstitial: '1033173712', banner: '6300978111' },
  ios: { rewarded: '1712485313', interstitial: '4411468910', banner: '2934735716' },
};
for (const [os, units] of Object.entries(TEST)) for (const [kind, id] of Object.entries(units)) if (cfg.admob[os][kind]) cfg.admob[os][kind] = `ca-app-pub-3940256099942544/${id}`;
writeFileSync(file, `${JSON.stringify(cfg, null, 2)}\n`);
console.log('ad units are now Google test units');

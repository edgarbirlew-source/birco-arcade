// Same file as stunt-world/app. After `cap add`: puts the AdMob app id and what goes with it into the Android and iPhone projects, which are made anew on every run.
// node native-config.mjs android|ios        `release` as a second word stops if a test id is still in monetization.json.
import { readFileSync, writeFileSync } from 'node:fs';
const read = (f) => readFileSync(new URL(f, import.meta.url), 'utf8'), cfg = JSON.parse(read('./monetization.json')), [which, how] = process.argv.slice(2);
if (!cfg.admob[which]) throw new Error('usage: node native-config.mjs android|ios [release]');
const ids = Object.values(cfg.admob[which]), test = ids.some((id) => id.includes('3940256099942544'));
for (const id of ids) if (!/^ca-app-pub-\d{16}[~/]\d{10}$/.test(id)) throw new Error(`not an AdMob id: ${id}`);
if (how === 'release' && test) throw new Error('monetization.json still has Google test ids, so this app would earn nothing');
/** Changes a file, and stops if the place was not found. */
const edit = (f, from, to) => { const x = read(f), y = x.replace(from, to); if (x === y) throw new Error(`nothing changed in ${f}`); writeFileSync(new URL(f, import.meta.url), y); };
if (which === 'android') {
  const f = './android/app/src/main/AndroidManifest.xml';
  edit(f, /(<application[^>]*>)/, `$1\n        <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="${cfg.admob.android.appId}"/>`);
  edit(f, '<manifest ', '<manifest xmlns:tools="http://schemas.android.com/tools" ');
  // Ads here are not personalized, so the app gives up the phone's advertising id altogether.
  const drop = ['com.google.android.gms.permission.AD_ID', 'android.permission.ACCESS_ADSERVICES_AD_ID', 'android.permission.ACCESS_ADSERVICES_TOPICS', 'android.permission.ACCESS_ADSERVICES_ATTRIBUTION'];
  edit(f, '</manifest>', `${drop.map((p) => `    <uses-permission android:name="${p}" tools:node="remove"/>\n`).join('')}</manifest>`);
} else {
  const nets = read('./skadnetwork.txt').split(/\s+/).filter(Boolean).map((i) => `\t\t<dict><key>SKAdNetworkIdentifier</key><string>${i}</string></dict>\n`).join('');
  edit('./ios/App/App/Info.plist', /<\/dict>\s*<\/plist>\s*$/, `\t<key>GADApplicationIdentifier</key>\n\t<string>${cfg.admob.ios.appId}</string>\n\t<key>SKAdNetworkItems</key>\n\t<array>\n${nets}\t</array>\n</dict>\n</plist>\n`);
}
console.log(which, test ? 'TEST ads' : 'real ads');

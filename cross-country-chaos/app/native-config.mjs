// After `cap add ios`: puts the AdMob app id and what goes with it into Info.plist, which is made anew on every run.
import { readFileSync, writeFileSync } from 'node:fs';
const read = (f) => readFileSync(new URL(f, import.meta.url), 'utf8'), cfg = JSON.parse(read('./monetization.json'));
const nets = read('./skadnetwork.txt').split(/\s+/).filter(Boolean).map((i) => `\t\t<dict><key>SKAdNetworkIdentifier</key><string>${i}</string></dict>\n`).join('');
const f = './ios/App/App/Info.plist', x = read(f);
const y = x.replace(/<\/dict>\s*<\/plist>\s*$/, `\t<key>GADApplicationIdentifier</key>\n\t<string>${cfg.admob.ios.appId}</string>\n\t<key>NSUserTrackingUsageDescription</key>\n\t<string>This lets the ads you see be chosen for you. The game plays the same either way.</string>\n\t<key>NSCameraUsageDescription</key>\n\t<string>Used only if you choose to take a picture when importing a file into the game.</string>\n\t<key>NSPhotoLibraryUsageDescription</key>\n\t<string>Used only if you pick a file from your photos to import into the game.</string>\n\t<key>SKAdNetworkItems</key>\n\t<array>\n${nets}\t</array>\n</dict>\n</plist>\n`);
if (x === y) throw new Error('Info.plist did not change');
writeFileSync(new URL(f, import.meta.url), y);
console.log('Info.plist set');

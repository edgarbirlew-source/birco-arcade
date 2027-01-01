// Writes cards.js from house-ads.json and icons/. Run after changing either: node birco/between/build.mjs
// house-ads.json is a copy of birco-ads cross-promo/house-ads.json: change the words and links there first.
import { readFileSync, writeFileSync } from 'node:fs';

const at = (name) => new URL(name, import.meta.url);
const { cards } = JSON.parse(readFileSync(at('house-ads.json'), 'utf8'));
const out = cards.map((c) => ({
  id: c.id, name: c.name, line: c.line, play: c.play, appStore: c.appStore, website: c.website, kidSafe: c.kidSafe,
  appleAge: c.appleAge ? Number.parseInt(c.appleAge, 10) : null,
  icon: `data:image/webp;base64,${readFileSync(at(`icons/${c.id}.webp`)).toString('base64')}`,
}));
writeFileSync(at('cards.js'), `// Made by build.mjs. Do not edit here.\nglobalThis.BircoCards = ${JSON.stringify(out, null, 1)};\n`);

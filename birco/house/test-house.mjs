// node birco/house/test-house.mjs
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { eligible, link } from './house.js';

const { cards } = JSON.parse(readFileSync(new URL('./cards.json', import.meta.url)));
const icons = Object.fromEntries(cards.filter((c) => existsSync(new URL(`./icons/${c.id}.png`, import.meta.url))).map((c) => [c.id, c.id]));
const ids = (o) => eligible(cards, { icons, ...o }).map((c) => c.id);

const ios = ids({ game: 'chains-and-treads', platform: 'ios' }), android = ids({ game: 'chains-and-treads', platform: 'android' });
assert.ok(!android.includes('chains-and-treads') && !ios.includes('chains-and-treads'), 'never the game being played');
assert.ok(ios.length >= 4 && android.length >= 8);
for (const id of ios) assert.match(cards.find((c) => c.id === id).appStore, /^https:\/\/apps\.apple\.com\//);
const kid = ids({ game: 'throttle-send', platform: 'ios', kids: true, appleAge: '4+' });
assert.deepEqual(kid, ['cash-diamond'], 'kids: kid-safe and rated no higher than the game');
assert.deepEqual(ids({ game: 'x', platform: 'ios', kids: true }), [], 'kids on iPhone with no rating given: nothing');
for (const id of ids({ game: 'x', platform: 'android', kids: true })) assert.equal(cards.find((c) => c.id === id).kidSafe, true);
const url = link(cards.find((c) => c.id === 'cash-diamond'), { game: 'chains-and-treads', platform: 'android' });
assert.ok(url.endsWith('&referrer=utm_source%3Dchains-and-treads%26utm_medium%3Dapp%26utm_campaign%3Dcrosspromo'));
assert.doesNotMatch(link(cards.find((c) => c.id === 'cash-diamond'), { game: 'x', platform: 'ios' }), /google/);
console.log('house ads ok', { ios, android });

// Test for the rules of birco/house-card.js and its list. Run: node birco/test-house-card.mjs   (the look is tested in each game)
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
const at = (f) => new URL(f, import.meta.url);
const { allowed, createHouseCard, linkOf, platformOf } = await import(`data:text/javascript,${encodeURIComponent(readFileSync(at('./house-card.js'), 'utf8'))}`);
const { cards } = JSON.parse(readFileSync(at('./house-ads.json'), 'utf8')), ids = (o) => allowed(cards, o).map((c) => c.id);

test('every card has its words, an icon and at least one link, to the right store', () => {
  for (const c of cards) {
    assert.ok(c.id && c.name && c.line && existsSync(at(`./cards/${c.id}.webp`)), c.id); assert.ok(c.play || c.appStore || c.website, c.id);
    if (c.play) assert.match(c.play, /^https:\/\/play\.google\.com\/store\/apps\/details\?id=[\w.]+$/); if (c.appStore) assert.match(c.appStore, /^https:\/\/apps\.apple\.com\/us\/app\/[\w-]+\/id\d+$/);
    if (c.website) assert.match(c.website, /^[a-z0-9.-]+$/);
  }
});
test('never the game being played, and only what this store has', () => {
  for (const platform of ['ios', 'android', 'web']) for (const c of allowed(cards, { game: 'stunt-world', platform })) { assert.notEqual(c.id, 'stunt-world'); assert.ok(linkOf(c, platform, 'stunt-world')); }
  assert.ok(ids({ game: 'x', platform: 'android' }).includes('stunt-world')); assert.equal(ids({ game: 'x', platform: 'ios' }).includes('stunt-world'), cards.find((c) => c.id === 'stunt-world').appStore !== null);
});
test('an iPhone never gets a Google address or name, and Android links say which game sent the player', () => {
  for (const c of allowed(cards, { game: 'x', platform: 'ios' })) assert.doesNotMatch(JSON.stringify([linkOf(c, 'ios', 'x'), c.name, c.line, c.website]), /google|android/i);
  assert.match(linkOf(cards[0], 'android', 'stunt-arena').url, /&referrer=utm_source%3Dstunt-arena%26utm_medium%3Dapp%26utm_campaign%3Dcrosspromo$/);
});
test('kids games: only cards for kids, no websites, and no higher age on iPhone', () => {
  for (const c of allowed(cards, { game: 'x', platform: 'android', kids: true })) assert.equal(c.kidSafe, true);
  assert.deepEqual(ids({ game: 'x', platform: 'web', kids: true }), []); assert.deepEqual(ids({ game: 'x', platform: 'ios', kids: true }), []); // no rating given: nothing
  const four = allowed(cards, { game: 'x', platform: 'ios', kids: true, appleAge: '4+' }); assert.ok(four.length && four.every((c) => c.appleAge === '4+'));
  assert.ok(ids({ game: 'x', platform: 'ios', kids: true, appleAge: '9+' }).length > four.length); assert.throws(() => createHouseCard({ game: 'x', cards, icons: {}, kids: true }));
});
test('iPads that call themselves a Mac are iPads', () => {
  assert.equal(platformOf({ userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X)', maxTouchPoints: 5 }), 'ios'); assert.equal(platformOf({ userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X)', maxTouchPoints: 0 }), 'web'); assert.equal(platformOf({ userAgent: 'Linux; Android 16' }), 'android');
});

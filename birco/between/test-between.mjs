// Test for the between-races card. Run: node birco/between/test-between.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import './cards.js';
import './between.js';

const { create, eligible, linkFor, platformOf } = globalThis.BircoBetween;
const cards = globalThis.BircoCards;
const ids = (o) => eligible(cards, { game: 'freestyle-shred', ...o }).map((c) => c.id);

test('never the game being played, and only products with a link for that store', () => {
  for (const platform of ['ios', 'android', 'desktop']) assert.ok(!ids({ platform }).includes('freestyle-shred'), platform);
  assert.ok(ids({ platform: 'ios' }).every((id) => cards.find((c) => c.id === id).appStore));
  assert.ok(ids({ platform: 'android' }).every((id) => cards.find((c) => c.id === id).play));
  assert.ok(ids({ platform: 'desktop' }).every((id) => cards.find((c) => c.id === id).website));
});

test('the iPhone link and words never name Google Play; Android installs carry the referrer', () => {
  for (const c of eligible(cards, { game: 'x', platform: 'ios' })) {
    const l = linkFor(c, 'ios', 'x');
    assert.match(l.href, /^https:\/\/apps\.apple\.com\//); assert.equal(l.label, 'Get it on the App Store');
    assert.doesNotMatch(JSON.stringify([l, c.name, c.line, c.website]), /google/i);
  }
  const a = linkFor(cards[0], 'android', 'freestyle-shred');
  assert.ok(a.href.endsWith('&referrer=utm_source%3Dfreestyle-shred%26utm_medium%3Dapp%26utm_campaign%3Dcrosspromo'));
  assert.equal(linkFor(cards[0], 'desktop', 'x'), null);
});

test('kids mode: kid-safe only, on iPhone none rated above the host, nothing on a computer', () => {
  for (const id of ids({ platform: 'android', kids: true })) assert.equal(cards.find((c) => c.id === id).kidSafe, true);
  for (const id of ids({ platform: 'ios', kids: true, appleAge: 4 })) assert.ok(cards.find((c) => c.id === id).appleAge <= 4);
  assert.deepEqual(ids({ platform: 'ios', kids: true }), []);
  assert.deepEqual(ids({ platform: 'desktop', kids: true }), []);
});

test('knows the device', () => {
  assert.equal(platformOf({ userAgent: 'Mozilla/5.0 (iPhone)' }, undefined), 'ios');
  assert.equal(platformOf({ userAgent: 'Mozilla/5.0 (Macintosh)', maxTouchPoints: 5 }, undefined), 'ios');
  assert.equal(platformOf({ userAgent: 'Mozilla/5.0 (Macintosh)', maxTouchPoints: 0 }, undefined), 'desktop');
  assert.equal(platformOf({ userAgent: 'Mozilla/5.0 (Linux; Android 16)' }, undefined), 'android');
  assert.equal(platformOf({ userAgent: 'anything' }, { getPlatform: () => 'ios' }), 'ios');
});

// A page just big enough for the card: elements with children, removal and the close button.
function page() {
  const make = (tag) => ({ tag, style: {}, dataset: {}, kids: [], textContent: '', setAttribute() {}, focus() {}, click() {},
    append(...c) { for (const k of c) { k.parent = this; this.kids.push(k); } },
    remove() { if (this.parent) this.parent.kids.splice(this.parent.kids.indexOf(this), 1); }, replaceWith() {} });
  const body = make('body');
  return { body, createElement: make, addEventListener() {}, removeEventListener() {} };
}
const game = (o = {}) => { const doc = page(), kept = {}; const b = create({ game: 'freestyle-shred', email: 'a@b.c', platform: 'android', doc, box: { getItem: (k) => kept[k], setItem: (k, v) => { kept[k] = v; } }, ...o }); return { b, doc }; };
async function turn(b, doc, admob) {
  const p = b.show(admob); await new Promise((r) => setImmediate(r));
  const up = doc.body.kids[0]?.dataset.bircoBetween || null; b.close(); await p; return up;
}

test('the card shows only when there is no AdMob ad, one product each time', async () => {
  const { b, doc } = game(); let ads = 0;
  const ad = async () => { ads++; return true; };
  assert.equal(await turn(b, doc, ad), null); assert.equal(await turn(b, doc, ad), null); assert.equal(ads, 2);
  const one = await turn(b, doc, async () => false), two = await turn(b, doc, async () => { throw new Error('x'); });
  assert.ok(one && two && one !== two);
  assert.equal(doc.body.kids.length, 0);
});

test('the website has no AdMob: always the card', async () => {
  const { b, doc } = game();
  assert.ok(await turn(b, doc)); assert.ok(await turn(b, doc));
});

test('kids mode without a grown-up question shows nothing', async () => {
  assert.equal(await game({ kids: true }).b.show(), false);
});

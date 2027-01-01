// The BIRCO card between races, one shared piece for every BIRCO game (birco-ads, cross-promo/BUILD-REQUEST.md).
// A full-screen card for one other BIRCO game, in turn. It uses only what is packed in the app: no request, no tracking, no ad id.
// The game decides when: after a run is over and saved, before its results, never during play. `show()` comes back when the card is gone.
//
//   import { createCards } from '../../../birco/cards/between.js';
//   import list from '../../../birco/cards/house-ads.json';
//   const cards = createCards({ game: 'shred-world', shop: 'play', kids: true, age: '9+', list, icon: (id) => `cards/${id}.webp` });
//   if (cards.ready()) await cards.show();
//
// kids: only kidSafe cards, no website text, and the store opens only after a sum for a grown-up. Use it unless the game's players are 13 and over.
// Never put this in a game in Apple's Kids Category.
const SAY = { play: 'Get it on Google Play', appStore: 'Get it on the App Store' }, TURN = 'birco-card-turn';
const years = (age) => parseInt(age, 10);

/** The cards this game may show: live in this phone's store, never itself, and for children only what suits them. `age` counts on iPhones. */
export function choose(list, { game, shop, kids, age, icons }) {
  return list.cards.filter((c) => c.id !== game && c[shop] && (!icons || icons.includes(c.id))
    && (!kids || (c.kidSafe && (shop !== 'appStore' || years(c.appleAge) <= years(age)))));
}
/** The store page, saying which game the player came from, so installs can be counted. Nothing about the player is in it. */
export function link(url, game) {
  return url.includes('play.google.com') ? `${url}&referrer=${encodeURIComponent(`utm_source=${game}&utm_medium=app&utm_campaign=crosspromo`)}` : url;
}
/** A sum for grown-ups, with three different answers in a mixed order. `any(n)` gives a whole number below n. */
export function sum(any = (n) => Math.floor(Math.random() * n)) {
  const a = 6 + any(4), b = 6 + any(4), right = a * b, wrong = [right + 1 + any(5), right - 1 - any(5)], at = any(3);
  return { text: `${a} × ${b}`, right, answers: [...wrong.slice(0, at), right, ...wrong.slice(at)] };
}

const CSS = `.bc{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:calc(env(safe-area-inset-top) + 12px) 16px calc(env(safe-area-inset-bottom) + 12px);background:rgba(5,15,34,.88);font-family:var(--bc-font);color:#fff;text-align:center}
.bc *{box-sizing:border-box;margin:0;font-family:inherit}
.bc div{position:relative;display:grid;justify-items:center;gap:12px;width:min(380px,100%);max-height:100%;overflow:auto;padding:16px 20px 18px;border-radius:22px;background:#0b1f3f;border:2px solid #2d5590}
.bc .tag{justify-self:start;min-height:32px;font-size:15px;line-height:32px;color:#c3d3ea}
.bc button{min-height:50px;border:0;border-radius:25px;color:#fff;background:#17376b;font-size:19px;font-weight:700;cursor:pointer}
.bc .x{position:absolute;top:6px;right:6px;width:48px;min-height:48px;font-size:26px;line-height:1}
.bc img{width:112px;height:112px;border-radius:24px}
.bc h2{font-size:27px;line-height:1.1}.bc p{font-size:18px;line-height:1.3}
.bc .go{width:100%;padding:8px 14px;background:var(--bc-accent);color:#fff}
.bc .row{display:flex;gap:10px;width:100%;justify-content:center}.bc .row button{flex:1}
.bc small{font-size:14px;line-height:1.3;color:#c3d3ea;user-select:text;-webkit-user-select:text}
@media (max-height:480px){.bc div{width:min(560px,100%);gap:7px;padding:10px 18px}.bc img{width:64px;height:64px;border-radius:14px}.bc h2{font-size:22px}.bc p{font-size:16px}.bc button{min-height:46px}}`;

export function createCards({ game, shop, kids = true, age = '4+', list, icons, icon, accent = '#c2410c', font = 'inherit', mail = 'support@bircoinc.com',
  box = globalThis.localStorage, online = () => navigator.onLine !== false, go = (url) => { location.href = url; }, any }) {
  const mine = choose(list, { game, shop, kids, age, icons }); let gone = null;
  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
  const button = (text, cls, f) => { const b = el('button', text, cls); b.type = 'button'; b.onclick = f; return b; };
  function next() {
    let n = 0; try { n = Number(box.getItem(TURN)) || 0; box.setItem(TURN, String((n + 1) % mine.length)); } catch { n = Math.floor(Math.random() * mine.length); }
    return mine[n % mine.length];
  }
  const close = () => gone?.();
  /** One card. True once it was seen and is gone again. */
  function show() {
    if (gone || !mine.length) return Promise.resolve(false);
    return new Promise((done) => {
      const card = next(), over = el('section', '', 'bc'), sheet = el('div'), style = el('style', CSS);
      over.setAttribute('role', 'dialog'); over.setAttribute('aria-label', `Ad from BIRCO: ${card.name}`);
      over.style.setProperty('--bc-font', font); over.style.setProperty('--bc-accent', accent); over.append(style, sheet);
      gone = () => { gone = null; over.remove(); done(true); };
      const fill = (...parts) => sheet.replaceChildren(el('span', 'Ad · From BIRCO', 'tag'), ...parts, Object.assign(button('×', 'x', close), { ariaLabel: 'Close' }));
      const leave = () => { close(); go(link(card[shop], game)); };
      const front = () => {
        const img = el('img'); img.alt = ''; img.src = icon(card.id);
        fill(img, el('h2', card.name), el('p', card.line), button(SAY[shop], 'go', kids ? ask : leave), ...(!kids && card.website ? [el('small', card.website)] : []), el('small', `Report this ad: ${mail}`));
      };
      const ask = () => {
        const q = sum(any), row = el('span', '', 'row');
        row.append(...q.answers.map((n) => button(String(n), '', n === q.right ? leave : () => fill(el('h2', 'Not quite'), el('p', 'Please ask a grown-up to help.'), button('Back', 'go', front)))));
        fill(el('h2', 'Ask a grown-up'), el('p', `What is ${q.text}?`), row);
      };
      front(); document.body.append(over); sheet.querySelector('.x').focus({ preventScroll: true });
    });
  }
  return { ready: () => mine.length > 0 && online(), show, close, isOpen: () => Boolean(gone) };
}

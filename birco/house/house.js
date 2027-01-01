// BIRCO's own ad between races, levels or rounds: one app of ours, with a link to the visitor's store.
// Spec and card words: birco-ads cross-promo/. cards.json is that list; icons ship inside the app. No network fetch, no tracking, no ad ID.
// The game decides when (after a round has ended, never for an owner of No ads or Full Game) and calls show().
const KEY = 'birco-house-next';
const years = (age) => Number.parseInt(age, 10);

/** The cards this game may show on this phone. `kids`: only kid-safe ones, and on iPhone none rated above the game (`appleAge`). */
export function eligible(cards, { game, platform, kids, appleAge, icons }) {
  const ios = platform === 'ios';
  return cards.filter((c) => c.id !== game && (ios ? c.appStore : c.play) && icons[c.id]
    && (!kids || (c.kidSafe && (!ios || years(c.appleAge) <= years(appleAge)))));
}
export function link(card, { game, platform }) {
  if (platform === 'ios') return card.appStore;
  return `${card.play}&referrer=${encodeURIComponent(`utm_source=${game}&utm_medium=app&utm_campaign=crosspromo`)}`;
}

const CSS = `#birco-ad{position:fixed;inset:0;z-index:2147483000;background:rgba(6,10,16,.9);display:flex;align-items:center;justify-content:center;padding:max(12px,env(safe-area-inset-top)) 12px max(12px,env(safe-area-inset-bottom));box-sizing:border-box;font-family:inherit;color:#fff}
#birco-ad>div{position:relative;width:min(360px,100%);max-height:100%;overflow:auto;touch-action:pan-y;background:#15212f;border:2px solid #3a4c60;border-radius:20px;padding:14px 16px 12px;box-sizing:border-box;text-align:center}
#birco-ad p{margin:0}
#birco-ad .tag{font-size:12px;letter-spacing:.08em;color:#b7c6d6;text-align:left;line-height:40px;padding-right:48px}
#birco-ad .x{position:absolute;top:10px;right:10px;width:44px;height:44px;min-height:0;padding:0;border-radius:50%;background:#2a3a4d;border:2px solid #6d8197;box-shadow:none;color:#fff;font:700 24px/1 sans-serif}
#birco-ad img{width:96px;height:96px;border-radius:22px;display:block;margin:2px auto 8px}
#birco-ad h2{margin:0 0 4px;font-size:24px;line-height:1.15}
#birco-ad .line{font-size:16px;color:#d5e0ea;margin-bottom:10px}
#birco-ad .go,#birco-ad .sum{display:block;width:100%;min-height:48px;margin:0 0 6px;border:0;border-radius:12px;background:#ffc524;color:#15212f;font:800 17px inherit;font-family:inherit;box-shadow:none;padding:8px}
#birco-ad .site,#birco-ad .report{font-size:13px;color:#b7c6d6}
#birco-ad .report{background:none;border:0;box-shadow:none;min-height:32px;padding:4px;text-decoration:underline;font-family:inherit;font-weight:500}
@media (max-height:430px){#birco-ad img{width:64px;height:64px;border-radius:15px}#birco-ad h2{font-size:20px}#birco-ad .line{font-size:14px;margin-bottom:6px}}`;

/**
 * @param opts { game, platform: 'ios'|'android', cards, icons: {id: src}, support, kids, appleAge, open(url) }
 * @returns { show(), close() }. show() resolves true once a card was shown and closed, false if there was none to show.
 */
export function createHouse({ game, platform, cards, icons, support, kids = false, appleAge, open = (url) => { location.href = url; }, doc = globalThis.document, box = globalThis.localStorage, any = Math.random }) {
  let shut = null;
  const el = (tag, cls, text) => { const e = doc.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  function next(list) {
    let n = 0; try { n = Number.parseInt(box.getItem(KEY), 10) || 0; box.setItem(KEY, String(n + 1)); } catch { /* starts at the first one */ }
    return list[n % list.length];
  }
  /** In a kids game the store opens only after a sum for a grown-up. */
  function gate(panel, then) {
    const a = 6 + Math.floor(any() * 4), b = 6 + Math.floor(any() * 4), right = a * b, at = Math.floor(any() * 3);
    const answers = [right + 2, right - 3]; answers.splice(at, 0, right);
    panel.querySelectorAll('.go,.site,.sum,.ask').forEach((e) => e.remove());
    const ask = el('p', 'line ask', `Ask a grown-up: what is ${a} × ${b}?`);
    panel.insertBefore(ask, panel.lastElementChild);
    for (const n of answers) {
      const b2 = el('button', 'sum', String(n)); b2.type = 'button'; b2.onclick = () => (n === right ? then() : shut?.());
      panel.insertBefore(b2, panel.lastElementChild);
    }
  }
  function show() {
    const list = eligible(cards, { game, platform, kids, appleAge, icons });
    if (shut || !doc || !list.length) return Promise.resolve(false);
    const card = next(list), url = link(card, { game, platform });
    if (!doc.getElementById('birco-ad-css')) { const s = el('style', '', CSS); s.id = 'birco-ad-css'; doc.head.append(s); }
    const root = el('section'), panel = el('div'); root.id = 'birco-ad'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', `Ad from BIRCO: ${card.name}`);
    const x = el('button', 'x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Close');
    const img = el('img'); img.alt = ''; img.src = icons[card.id];
    const go = el('button', 'go', platform === 'ios' ? 'Get it on the App Store' : 'Get it on Google Play'); go.type = 'button';
    go.onclick = () => (kids ? gate(panel, () => { open(url); shut?.(); }) : open(url));
    const report = el('button', 'report', 'Report this ad'); report.type = 'button'; report.onclick = () => { report.textContent = `Report it to ${support}`; };
    panel.append(el('p', 'tag', 'Ad · From BIRCO'), x, img, el('h2', '', card.name), el('p', 'line', card.line), go);
    if (card.website && !kids) panel.append(el('p', 'site', card.website));
    panel.append(report); root.append(panel); doc.body.append(root);
    return new Promise((done) => { shut = () => { shut = null; root.remove(); done(true); }; x.onclick = () => shut(); x.focus?.({ preventScroll: true }); });
  }
  /** Closes an open card (the phone's back button). False when none is open. */
  function close() { if (!shut) return false; shut(); return true; }
  return { show, close };
}

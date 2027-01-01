// The card for BIRCO's own products between two runs, levels or races. One shared piece for every BIRCO game: fix it here, never in a game's copy.
// The rules are Ads Manager's (birco-ads, cross-promo/BUILD-REQUEST.md). The list is house-ads.json, the icons are cards/<id>.webp, the look is house-card.css.
// It loads nothing from the internet, sets no id and tracks nobody. See README.md, section 1b.
const KEY = 'birco-house-card'; // the last card shown, so that the next visit goes on with the one after it

/** Where the game runs: 'ios', 'android' or 'web' (a computer). In a store app, give the platform the app reports instead. */
export function platformOf(nav = globalThis.navigator) {
  const ua = nav?.userAgent ?? '';
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && nav.maxTouchPoints > 1)) return 'ios';
  return /Android/.test(ua) ? 'android' : 'web';
}
/** Where a card leads on this platform, or null if it must not be shown there. */
export function linkOf(card, platform, game) {
  if (platform === 'ios') return card.appStore ? { url: card.appStore, label: 'Get it on the App Store' } : null;
  if (platform === 'android') return card.play ? { url: `${card.play}&referrer=utm_source%3D${game}%26utm_medium%3Dapp%26utm_campaign%3Dcrosspromo`, label: 'Get it on Google Play' } : null;
  return card.website ? { url: `https://${card.website}/`, label: `Visit ${card.website}` } : null;
}
/** The cards this game may show. Kids games: only cards marked for kids, no websites, and on iPhone nothing rated older than the game (`appleAge`). */
export function allowed(cards, { game, platform, kids = false, appleAge = null }) {
  return cards.filter((c) => {
    if (c.id === game || !linkOf(c, platform, game)) return false; if (!kids) return true;
    return c.kidSafe === true && platform !== 'web' && (platform !== 'ios' || parseInt(c.appleAge, 10) <= parseInt(appleAge, 10));
  });
}

/**
 * game: this game's id in the list. icons: id -> address of its icon. support: the game's support address, shown as text.
 * native: true in a store app. kids: kids mode, which needs `grownUp(then)`: it asks a grown-up and calls `then` after a right answer.
 */
export function createHouseCard({ game, cards, icons, support, platform = platformOf(), native = false, kids = false, appleAge = null, grownUp = null, box = globalThis.localStorage, page = globalThis.document, go = (url) => { if (native) location.href = url; else window.open(url, '_blank', 'noopener'); } }) {
  if (kids && !grownUp) throw new Error('kids mode needs grownUp');
  const list = allowed(cards, { game, platform, kids, appleAge }); let last = null, open = null;
  try { last = box.getItem(KEY); } catch { /* starts at the first card */ }
  function next() {
    const at = cards.findIndex((c) => c.id === last), card = list.find((c) => cards.indexOf(c) > at) ?? list[0]; if (!card) return null;
    last = card.id; try { box.setItem(KEY, last); } catch { /* the next visit starts over */ } return card;
  }
  const make = (tag, cls, text) => { const e = page.createElement(tag); e.className = cls; if (text) e.textContent = text; return e; };

  /** Shows the next card. Comes back with true once it is closed, or with false at once if there is none to show. */
  function show() {
    const card = open ? null : next(); if (!card) return Promise.resolve(false);
    return new Promise((done) => {
      const link = linkOf(card, platform, game), back = page.activeElement, since = performance.now();
      const all = make('div', 'house-card'), sheet = make('div', 'house-card-sheet'), x = make('button', 'house-card-x', '✕'), icon = make('img', 'house-card-icon'), get = make('a', 'house-card-get', link.label), report = make('button', 'house-card-report', 'Report this ad');
      all.setAttribute('role', 'dialog'); all.setAttribute('aria-modal', 'true'); all.setAttribute('aria-label', `Ad from BIRCO: ${card.name}`);
      x.type = report.type = 'button'; x.setAttribute('aria-label', 'Close ad'); icon.alt = ''; icon.width = icon.height = 96; icon.onerror = () => { icon.hidden = true; }; icon.src = icons[card.id];
      get.href = link.url; get.rel = 'noopener'; if (!native) get.target = '_blank';
      get.onclick = (e) => {
        if (performance.now() - since < 500) { e.preventDefault(); return; } // a tap meant for the game that just ended
        if (kids) { e.preventDefault(); grownUp(() => { close(); go(link.url); }); } else setTimeout(close);
      };
      report.onclick = () => { report.replaceWith(make('p', 'house-card-report', `Tell us at ${support}`)); };
      const key = (e) => { if (e.code === 'Escape') { e.stopPropagation(); close(); } };
      const close = () => { if (!open) return; open = null; page.removeEventListener('keydown', key, true); all.remove(); back?.focus?.({ preventScroll: true }); done(true); };
      x.onclick = close; page.addEventListener('keydown', key, true); open = close;
      sheet.append(make('p', 'house-card-mark', 'Ad · From BIRCO'), x, icon, make('h2', 'house-card-name', card.name), make('p', 'house-card-line', card.line), get);
      if (card.website && !kids && platform !== 'web') sheet.append(make('p', 'house-card-site', card.website));
      sheet.append(report); all.append(sheet); page.body.append(all); x.focus({ preventScroll: true });
    });
  }
  return { show, close: () => { open?.(); }, get open() { return Boolean(open); } };
}

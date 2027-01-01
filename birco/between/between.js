// BIRCO's own card between races, levels or rounds. Spec: birco-ads cross-promo/BUILD-REQUEST.md.
// Load cards.js first, then this file (script tags or imports). A game built elsewhere copies both unchanged.
//
//   const between = BircoBetween.create({ game: 'freestyle-shred', email: 'support@bircoinc.com' });
//   await between.show(() => BircoStore.ads.between()); // store app: an AdMob ad, or the card
//   await between.show();                               // website: the card
//
// The game decides WHEN (after a run is over and saved, its own pacing, never for someone who bought No ads).
// This decides WHAT is shown. No network, no tracking, no ad ID: everything is in cards.js.
(() => {
  const PLAY = 'Get it on Google Play', APPLE = 'Get it on the App Store';

  /** 'ios', 'android' or 'desktop'. An iPad that calls itself a Mac has a touch screen. */
  function platformOf(nav = globalThis.navigator, cap = globalThis.Capacitor) {
    const app = cap?.getPlatform?.();
    if (app === 'ios' || app === 'android') return app;
    const ua = nav?.userAgent || '';
    if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && nav.maxTouchPoints > 1)) return 'ios';
    return /Android/.test(ua) ? 'android' : 'desktop';
  }

  /** The products that may be shown. Kids mode: only kid-safe ones, and on iPhone none rated above the host game. */
  function eligible(cards, { game, platform, kids = false, appleAge = null }) {
    return cards.filter((c) => {
      if (c.id === game) return false;
      if (kids && !c.kidSafe) return false;
      if (platform === 'desktop') return !kids && Boolean(c.website); // a computer shows the website, and kids mode shows none
      if (platform === 'android') return Boolean(c.play);
      if (!c.appStore) return false;
      return !kids || (appleAge !== null && c.appleAge !== null && c.appleAge <= appleAge);
    });
  }

  function linkFor(card, platform, game) {
    if (platform === 'ios') return { href: card.appStore, label: APPLE };
    if (platform !== 'android') return null;
    const referrer = encodeURIComponent(`utm_source=${game}&utm_medium=app&utm_campaign=crosspromo`);
    return { href: `${card.play}&referrer=${referrer}`, label: PLAY };
  }

  /**
   * game: this game's id in house-ads.json. email: the game's support address, shown by "Report this ad".
   * kids, appleAge (the host game's Apple rating, 4 or 9) and ask(then): kids mode; ask puts a grown-up question before the store opens.
   * The card shows only when there is no AdMob ad to show (Edgar, 2027-01-01). It never takes a turn from a paying ad.
   */
  function create({ game, email, kids = false, appleAge = null, ask = null, platform = platformOf(), cards = globalThis.BircoCards || [], box = globalThis.localStorage, doc = globalThis.document }) {
    const KEY = 'birco-between';
    let state = { next: 0 }, shut = null;
    try { state = { ...state, ...JSON.parse(box.getItem(KEY) || '{}') }; } catch { /* starts from the first card */ }
    const keep = () => { try { box.setItem(KEY, JSON.stringify(state)); } catch { /* only the order is lost */ } };
    const list = () => eligible(cards, { game, platform, kids, appleAge }).filter((c) => !kids || platform === 'desktop' || ask);

    const el = (tag, text, css) => { const e = doc.createElement(tag); if (text) e.textContent = text; if (css) e.style.cssText = css; return e; };

    /** Puts the card up. Comes back when it is closed. */
    function open(card) {
      return new Promise((done) => {
        const back = el('div', '', 'position:fixed;inset:0;z-index:2147483000;display:flex;overflow:auto;background:rgba(4,8,20,.88);'
          + 'padding:calc(env(safe-area-inset-top, 0px) + 12px) 12px calc(env(safe-area-inset-bottom, 0px) + 12px);font-family:system-ui,sans-serif;touch-action:manipulation');
        back.setAttribute('role', 'dialog'); back.setAttribute('aria-modal', 'true'); back.setAttribute('aria-label', 'Ad from BIRCO');
        back.dataset.bircoBetween = card.id;
        const box_ = el('div', '', 'position:relative;margin:auto;width:min(100%,420px);box-sizing:border-box;padding:min(16px,3vh) 20px min(12px,2vh);border-radius:18px;background:#fff;color:#111827;text-align:center;text-transform:none;letter-spacing:normal;text-shadow:none');
        const tag = el('p', 'Ad · From BIRCO', 'margin:0 48px min(10px,1vh) 0;text-align:left;font-size:13px;line-height:32px;color:#4b5563');
        const x = el('button', '×', 'position:absolute;top:8px;right:8px;width:48px;height:48px;border:0;border-radius:50%;background:#e5e7eb;color:#111827;font:400 30px/48px system-ui,sans-serif;padding:0;cursor:pointer');
        x.type = 'button'; x.setAttribute('aria-label', 'Close');
        const icon = el('img', '', 'width:min(96px,16vh);height:min(96px,16vh);border-radius:22%;display:block;margin:min(6px,1vh) auto min(10px,2vh)'); icon.src = card.icon; icon.alt = '';
        box_.append(tag, x, icon, el('h2', card.name, 'margin:0 0 4px;font:700 24px/1.15 system-ui,sans-serif;color:#111827;text-transform:none'), el('p', card.line, 'margin:0 0 min(14px,2.5vh);font-size:16px;line-height:1.35'));

        const link = linkFor(card, platform, game);
        if (link) {
          const css = 'display:block;box-sizing:border-box;width:100%;min-height:48px;padding:13px 10px;border:0;border-radius:12px;background:#1d4ed8;color:#fff;font:700 17px/22px system-ui,sans-serif;text-decoration:none;cursor:pointer';
          const go = () => { const a = el('a'); a.href = link.href; a.target = '_blank'; a.rel = 'noopener'; doc.body.append(a); a.click(); a.remove(); };
          if (kids) { const b = el('button', link.label, css); b.type = 'button'; b.onclick = () => { close(); ask(go); }; box_.append(b); }
          else { const a = el('a', link.label, css); a.href = link.href; a.target = '_blank'; a.rel = 'noopener'; box_.append(a); }
        }
        if (card.website && !kids) box_.append(el('p', card.website, 'margin:10px 0 0;font-size:15px;color:#374151;user-select:text;-webkit-user-select:text'));

        const report = el('button', 'Report this ad', 'display:block;margin:6px auto 0;min-height:36px;border:0;background:none;color:#4b5563;font:400 13px system-ui,sans-serif;text-decoration:underline;cursor:pointer');
        report.type = 'button';
        report.onclick = () => { report.replaceWith(el('p', `To report this ad, write to ${email}`, 'margin:10px 0 4px;font-size:13px;color:#374151;user-select:text;-webkit-user-select:text')); };
        box_.append(report);
        back.append(box_);

        const key = (e) => { if (e.key === 'Escape') close(); if (e.key !== 'Tab' && e.key !== 'Enter' && e.key !== ' ') e.stopPropagation(); };
        function close() { if (!shut) return; shut = null; doc.removeEventListener('keydown', key, true); back.remove(); done(true); }
        x.onclick = close; shut = close;
        doc.addEventListener('keydown', key, true);
        doc.body.append(back);
        x.focus({ preventScroll: true });
      });
    }

    /** A turn between races. `admob` shows an AdMob ad and answers whether one was shown. Answers whether anything was shown. */
    async function show(admob = null) {
      if (shut) return false;
      if (admob) { let ran = false; try { ran = await admob(); } catch { /* no ad this time: the card instead */ } if (ran) return true; }
      const products = list();
      if (!products.length) return false;
      const card = products[state.next % products.length];
      state = { next: state.next + 1 }; keep();
      return open(card);
    }

    /** For a back button: closes the card if it is up, and answers whether it was. */
    const close = () => { if (!shut) return false; shut(); return true; };
    return { show, close, get open() { return Boolean(shut); }, products: list };
  }

  globalThis.BircoBetween = { create, eligible, linkFor, platformOf };
})();

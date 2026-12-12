/* BIRCO bottom banner: one persistent banner ad at the bottom of the screen (BIRCO ad standard, Edgar 2026-12-11).
 * Shared by every BIRCO game. OFF unless a build switches it on.
 *
 * Use:
 *   <script src="birco/banner.js"></script>
 *   BircoBanner.init({ allowed: () => onMenuOrResults, suppressed: () => false });
 *   BircoBanner.sync();   // optional: after a screen change (the module also watches the page by itself)
 *
 * Rules built in:
 *  - Store apps: the AdMob banner from window.BircoStore.banner (birco/native/monetize.js), only if that build has it on.
 *    The web never loads AdSense inside the store apps.
 *  - Web: AdSense only when window.BIRCO_ADS = { on: true, client: 'ca-pub-…', slot: '…' } is set before init
 *    (written at deploy time from env, never committed). Kid-safe: every request is tagged child-directed
 *    (data-tag-for-age-treatment="1"), non-personalized, fixed 320x50, no auto-sizing.
 *  - The game's allowed() says WHEN: menus and results only, never during play, sign-in, settings or payment.
 *  - While on, a fixed slot is reserved at the bottom (body.birco-ad-slot, height --birco-ad-h) so nothing shifts
 *    and no button sits under the ad.
 *  - Hidden the moment allowed() turns false (checked on every DOM change, in the same frame). A visible banner is
 *    never reloaded: native hides and resumes the same ad; web makes one new request only when a menu screen opens.
 */
(function () {
  'use strict';
  var H = 50, W = 320;
  var opt = { allowed: function () { return false; }, suppressed: function () { return false; } };
  var mode = null, shown = false, slot = null, ins = null, scriptAdded = false, mo = null, log = [];

  function nativeBanner() {
    var s = window.BircoStore;
    return s && s.banner && typeof s.banner.enabled === 'function' && s.banner.enabled() ? s.banner : null;
  }
  function webCfg() {
    var c = window.BIRCO_ADS;
    return c && c.on === true && /^ca-pub-\d{10,20}$/.test(c.client || '') && /^\d{5,20}$/.test(String(c.slot || '')) ? c : null;
  }
  function pickMode() {
    if (window.BircoStore && window.BircoStore.native) return nativeBanner() ? 'native' : null;
    var C = window.Capacitor;
    if (C && C.isNativePlatform && C.isNativePlatform()) return null;
    return webCfg() ? 'web' : null;
  }

  function css() {
    if (document.getElementById('birco-ad-css')) return;
    var st = document.createElement('style');
    st.id = 'birco-ad-css';
    st.textContent = ':root{--birco-ad-h:' + H + 'px}' +
      'body.birco-ad-slot .birco-ad-pad{padding-bottom:calc(var(--birco-ad-h) + 16px + env(safe-area-inset-bottom,0px)) !important}' +
      '#birco-ad-slot{position:fixed;left:0;right:0;bottom:0;z-index:40;height:calc(var(--birco-ad-h) + env(safe-area-inset-bottom,0px));' +
      'display:flex;justify-content:center;align-items:flex-start;background:#0d0a08;pointer-events:none}' +
      '#birco-ad-slot[hidden]{display:none}#birco-ad-slot>*{pointer-events:auto}';
    document.head.appendChild(st);
  }

  function webShow() {
    var c = webCfg();
    if (!c) return;
    if (!scriptAdded) {
      scriptAdded = true;
      var s = document.createElement('script');
      s.async = true;
      s.crossOrigin = 'anonymous';
      s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(c.client);
      document.head.appendChild(s);
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.requestNonPersonalizedAds = 1;
    }
    ins = document.createElement('ins');
    ins.className = 'adsbygoogle';
    ins.style.cssText = 'display:inline-block;width:' + W + 'px;height:' + H + 'px';
    ins.setAttribute('data-ad-client', c.client);
    ins.setAttribute('data-ad-slot', String(c.slot));
    ins.setAttribute('data-tag-for-age-treatment', '1');
    ins.setAttribute('data-full-width-responsive', 'false');
    slot.appendChild(ins);
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
  }
  function webHide() {
    if (ins) { ins.remove(); ins = null; }
  }

  function sync() {
    if (!mode) return false;
    var off = !!opt.suppressed();
    document.body.classList.toggle('birco-ad-slot', !off);
    var want = !off && !!opt.allowed();
    if (want === shown) return shown;
    shown = want;
    slot.hidden = !want;
    log.push({ t: Math.round(performance.now()), shown: want });
    if (log.length > 200) log.shift();
    if (mode === 'native') { var b = nativeBanner(); if (b) { try { (want ? b.show() : b.hide()); } catch (e) {} } }
    else if (want) webShow(); else webHide();
    return shown;
  }

  function init(o) {
    for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) opt[k] = o[k];
    mode = pickMode();
    if (!mode) return false;
    css();
    if (!slot) {
      slot = document.createElement('div');
      slot.id = 'birco-ad-slot';
      slot.hidden = true;
      slot.setAttribute('aria-label', 'Advertisement');
      document.body.appendChild(slot);
    }
    if (!mo && window.MutationObserver) {
      mo = new MutationObserver(function () { sync(); });
      mo.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden', 'class'] });
    }
    sync();
    return true;
  }

  window.BircoBanner = {
    init: init,
    sync: sync,
    mode: function () { return mode; },
    shown: function () { return shown; },
    height: function () { return H; },
    log: function () { return log.slice(); },
  };
})();

// Store-app bridge for the Recon apps: the one-time unlock, the store's prices, a grown-up check on links that
// leave the app, and the Android back button. No ads, analytics, tracking or accounts.
// The game's side is games/recon/app.js (window.RECON_APP and window.ReconNative).
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { SplashScreen } from '@capacitor/splash-screen';
import { NativePurchases, PURCHASE_TYPE } from '@capgo/native-purchases';

const cfg = window.RECON_APP;
if (cfg && Capacitor.isNativePlatform()) {
  const android = Capacitor.getPlatform() === 'android';
  const INAPP = PURCHASE_TYPE.INAPP;
  const ids = [cfg.products.unlock];
  const good = (p) => ids.includes(p.productIdentifier) && (android ? p.purchaseState === '1' || p.purchaseState == null : p.isActive !== false && !p.revocationDate); // a refunded purchase is revoked
  const result = (p) => (p ? { active: true, product: p.productIdentifier, expires: 0 } : { active: false });
  // Google Play reviewers can't buy, so the Android build takes a code that opens the full game. Only the code's
  // SHA-256 is here (REVIEW_HASH, put in by build.mjs); iPhone builds have none and none of this is in them.
  const reviewer = () => !!REVIEW_HASH && localStorage.getItem('reconapp_review') === REVIEW_HASH;
  const current = async () => (reviewer() ? { active: true, product: cfg.products.unlock, expires: 0 }
    : result((await NativePurchases.getPurchases({ productType: INAPP })).purchases.find(good)));
  if (REVIEW_HASH) {
    const enter = async () => {
      const typed = (prompt('Enter your code') || '').trim().toLowerCase();
      if (!typed) return;
      const sum = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(typed));
      if (Array.from(new Uint8Array(sum), (x) => x.toString(16).padStart(2, '0')).join('') !== REVIEW_HASH) return alert('That code is not right.');
      localStorage.setItem('reconapp_review', REVIEW_HASH);
      location.reload();
    };
    // a button under "Restore purchase", each time the purchase card is shown
    new MutationObserver(() => {
      const row = document.querySelector('#ov #pR');
      if (!row || document.getElementById('pCode')) return;
      const btn = document.createElement('button');
      btn.id = 'pCode'; btn.className = 'btn ghost'; btn.textContent = 'Enter a code'; btn.onclick = enter;
      row.parentNode.appendChild(btn);
    }).observe(document.documentElement, { childList: true, subtree: true });
  }

  let asked = false; // the first call is the app's own check at start; later ones are the Restore button
  window.ReconNative = {
    async subscribe(id) {
      await NativePurchases.purchaseProduct({ productIdentifier: id, productType: INAPP, quantity: 1, isConsumable: false });
      return current();
    },
    async restore() {
      if (asked && !android) await NativePurchases.restorePurchases();
      asked = true;
      return current();
    },
    async prices() {
      const { products } = await NativePurchases.getProducts({ productIdentifiers: ids, productType: INAPP });
      const out = {};
      for (const p of products) {
        const id = ids.find((i) => i === p.identifier);
        if (id && p.priceString) out[id] = p.priceString;
      }
      return out;
    },
  };

  addEventListener('load', () => setTimeout(() => SplashScreen.hide().catch(() => {}), 300));

  // The privacy, terms and help pages have links out of the app: a grown-up answers a sum first.
  addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href^="http"], a[href^="mailto:"]');
    if (!a || document.getElementById('ov')) return; // in the menu, links are already behind the Grown-ups gate
    const x = 13 + Math.floor(Math.random() * 7), y = 6 + Math.floor(Math.random() * 4);
    if (parseInt(prompt(`Grown-ups only. This leaves the app. What is ${x} x ${y}?`), 10) !== x * y) e.preventDefault();
  }, true);

  // Back does what the buttons on the screen do. On the first screen it leaves the app.
  App.addListener('backButton', () => {
    const ov = document.getElementById('ov'), play = document.getElementById('play');
    if (!ov) location.href = '/recon/index.html'; // privacy, terms or help page
    else if (!ov.hidden) { ov.hidden = true; ov.innerHTML = ''; }
    else if (play && !play.hidden) window.ReconApp.home();
    else App.minimizeApp();
  });
}

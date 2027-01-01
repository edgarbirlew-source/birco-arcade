// Store-app bridge for the Recon apps: the subscription, the store's prices, a grown-up check on links that
// leave the app, and the Android back button. No ads, analytics, tracking or accounts.
// The game's side is games/recon/app.js (window.RECON_APP and window.ReconNative).
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { SplashScreen } from '@capacitor/splash-screen';
import { NativePurchases, PURCHASE_TYPE } from '@capgo/native-purchases';

const cfg = window.RECON_APP;
if (cfg && Capacitor.isNativePlatform()) {
  const android = Capacitor.getPlatform() === 'android';
  const SUBS = PURCHASE_TYPE.SUBS;
  const ids = [cfg.products.year, cfg.products.month];
  const good = (p) => ids.includes(p.productIdentifier) && (android ? p.purchaseState === '1' || p.purchaseState == null : p.isActive !== false);
  const result = (p) => (p ? { active: true, product: p.productIdentifier, expires: (!android && Date.parse(p.expirationDate)) || 0 } : { active: false });
  const current = async () => result((await NativePurchases.getPurchases({ productType: SUBS })).purchases.find(good));

  let asked = false; // the first call is the app's own check at start; later ones are the Restore button
  window.ReconNative = {
    async subscribe(id) {
      await NativePurchases.purchaseProduct({
        productIdentifier: id, productType: SUBS, quantity: 1,
        // Android: the base plan in Play Console is named "yearly" or "monthly"
        ...(android ? { planIdentifier: id === cfg.products.year ? 'yearly' : 'monthly' } : {}),
      });
      return current();
    },
    async restore() {
      if (asked && !android) await NativePurchases.restorePurchases();
      asked = true;
      return current();
    },
    async prices() {
      const { products } = await NativePurchases.getProducts({ productIdentifiers: ids, productType: SUBS });
      const out = {};
      for (const p of products) {
        const id = ids.find((i) => i === p.identifier || i === p.planIdentifier);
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

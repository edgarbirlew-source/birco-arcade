// Store-app bridge for Robo Recess: Apple / Google one-time "Full Game" purchase ($1.99, rooms 4-5),
// full-screen status bar. Same purchase code as Smash Yard / Knockout Zoo (product id differs).
// No ads SDK, no analytics, no tracking, no accounts (kids' app: Apple Kids Category, Google Play Families).
import { Capacitor } from '@capacitor/core';
import { NativePurchases, PURCHASE_TYPE } from '@capgo/native-purchases';
import { StatusBar } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';

const ID = 'robo_recess_full_game';
const T = PURCHASE_TYPE.INAPP;
const good = (p) => p.productIdentifier === ID && (Capacitor.getPlatform() !== 'android' || p.purchaseState === '1' || p.purchaseState == null);
const KEY = 'robo-recess-full';
const remember = (ok) => { try { if (ok) localStorage.setItem(KEY, '1'); } catch (e) {} return ok; };

if (Capacitor.isNativePlatform()) {
  window.RRN = {
    native: true,
    platform: Capacitor.getPlatform(),
    async price() {
      const { products } = await NativePurchases.getProducts({ productIdentifiers: [ID], productType: T });
      return products && products[0] ? products[0].priceString : null;
    },
    async buy() {
      const t = await NativePurchases.purchaseProduct({ productIdentifier: ID, productType: T, quantity: 1 });
      return remember(!!t && good({ ...t, productIdentifier: t.productIdentifier || ID }));
    },
    async owned() {
      // the store is the source of truth; the saved flag only covers starting the app offline
      try { const { purchases } = await NativePurchases.getPurchases({ productType: T }); return remember((purchases || []).some(good)); }
      catch (e) { try { return localStorage.getItem(KEY) === '1'; } catch (x) { return false; } }
    },
    async restore() {
      await NativePurchases.restorePurchases();
      return this.owned();
    },
  };
  dispatchEvent(new Event('rrn-ready'));
  StatusBar.hide().catch(() => {});
  addEventListener('load', () => setTimeout(() => SplashScreen.hide().catch(() => {}), 300));
}

// Store-app bridge for Smash Yard: Apple / Google one-time "Full Game" purchase, full-screen status bar.
// Same purchase code as Knockout Zoo (product id differs). No analytics, no tracking.
// Ads: one kid-safe Kidoz banner on Android, only when the app was built with SY_ADS=on (default OFF; see
// scripts/android-kidoz.mjs). The game page's ads.js decides where it may show. The Full Game does not remove it.
import { Capacitor, registerPlugin } from '@capacitor/core';
import { NativePurchases, PURCHASE_TYPE } from '@capgo/native-purchases';
import { StatusBar } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';

const ID = 'smashyard_full_game';
const T = PURCHASE_TYPE.INAPP;
const good = (p) => p.productIdentifier === ID && (Capacitor.getPlatform() !== 'android' || p.purchaseState === '1' || p.purchaseState == null);
const KEY = 'smash-yard-full-game';
const remember = (ok) => { try { if (ok) localStorage.setItem(KEY, '1'); } catch (e) {} return ok; };

if (Capacitor.isNativePlatform()) {
  window.SYN = {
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
  // __SY_ADS__ is set at build time from SY_ADS (build-native.mjs). iPhone: no ads yet (same as Gameucate).
  const adsOn = __SY_ADS__ && Capacitor.getPlatform() === 'android';
  const Kidoz = adsOn ? registerPlugin('Kidoz') : null;
  window.SYN.ads = {
    on: adsOn,
    init: () => (Kidoz ? Kidoz.init() : Promise.resolve({ enabled: false })),
    showBanner: () => (Kidoz ? Kidoz.showBanner() : Promise.resolve()),
    hideBanner: () => (Kidoz ? Kidoz.hideBanner() : Promise.resolve()),
  };
  StatusBar.hide().catch(() => {});
  addEventListener('load', () => setTimeout(() => SplashScreen.hide().catch(() => {}), 300));
}

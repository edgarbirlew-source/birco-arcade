// Store-app bridge for Chains and Treads: ads, BIRCO's own ads and the No ads purchase (shared BIRCO modules), full screen, splash screen, a screen that stays on while riding, and the Android back button.
// No analytics, tracking or accounts. The game's side of ads and the purchase is src/money.js in birco-trail-bike.
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { KeepAwake } from '@capacitor-community/keep-awake';
import { StatusBar } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';
import { installBircoStore } from '../../../birco/native/monetize.js';
import cfg from '../monetization.json';
import { createHouse } from '../../../birco/house/house.js';
import { cards, icons } from '../../../birco/house/data.js';

if (Capacitor.isNativePlatform()) {
  installBircoStore(cfg);
  // BIRCO's own ad between rides, for when AdMob has none. The game's src/money.js says when.
  window.BircoHouse = createHouse({ game: 'chains-and-treads', platform: Capacitor.getPlatform(), cards, icons, support: 'support@bircoinc.com' });
  StatusBar.hide().catch(() => {});
  addEventListener('load', () => setTimeout(() => SplashScreen.hide().catch(() => {}), 300));

  // If the game asks for a screen lock. Android's web view has none: the app does it.
  const request = async () => {
    await KeepAwake.keepAwake();
    const lock = { released: false, release: async () => { if (!lock.released) { lock.released = true; await KeepAwake.allowSleep(); } } };
    return lock;
  };
  Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: { request } });

  // Back does what the back arrow on the screen does. On the title screen it leaves the app.
  App.addListener('backButton', () => {
    if (window.BircoHouse.close()) return;
    if (!document.body.dataset.screen) location.href = '/'; // privacy or help page
    else if (!window.chainsBack?.()) App.minimizeApp();
  });
}

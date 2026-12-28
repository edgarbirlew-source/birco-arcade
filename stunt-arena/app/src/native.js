// Store-app bridge for Stunt Arena: ads and the No ads purchase (shared BIRCO module), full screen, splash screen, a screen that stays on while driving, and the Android back button.
// No analytics, tracking or accounts. The game's side of ads and the purchase is src/money.js in birco-stunt-arena.
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { KeepAwake } from '@capacitor-community/keep-awake';
import { StatusBar } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';
import { installBircoStore } from '../../../birco/native/monetize.js';
import cfg from '../monetization.json';

if (Capacitor.isNativePlatform()) {
  installBircoStore(cfg);
  StatusBar.hide().catch(() => {});
  addEventListener('load', () => setTimeout(() => SplashScreen.hide().catch(() => {}), 300));

  // Tilt steering does not touch the screen, so the game asks for a screen lock. Android's web view has none: the app does it.
  const request = async () => {
    await KeepAwake.keepAwake();
    const lock = { released: false, release: async () => { if (!lock.released) { lock.released = true; await KeepAwake.allowSleep(); } } };
    return lock;
  };
  Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: { request } });

  // Back does what the back arrow on the screen does. On the title screen it leaves the app.
  App.addListener('backButton', () => {
    if (!document.getElementById('view')) location.href = '/'; // privacy or help page
    else if (!window.stuntBack?.()) App.minimizeApp();
  });
}

// Store-app bridge for Stunt World: full screen, splash screen, a screen that stays on while driving, and the Android back button.
// No purchases, ads, analytics, tracking or accounts, and no network calls.
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { KeepAwake } from '@capacitor-community/keep-awake';
import { StatusBar } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';

if (Capacitor.isNativePlatform()) {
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
  const press = (code) => dispatchEvent(new KeyboardEvent('keydown', { code }));
  App.addListener('backButton', () => {
    const screen = document.body.dataset.screen;
    if (!screen) location.href = '/'; // privacy or help page
    else if (screen === 'play') press('Escape');
    else if (screen === 'panel') {
      press('Escape'); // goes on driving after a pause
      if (document.body.dataset.screen === 'panel') [...document.querySelectorAll('#panel .stack button')].find((b) => !b.hidden && ['Levels', 'Races', 'Back'].includes(b.textContent))?.click();
    } else if (screen === 'map' || screen === 'garage') document.querySelector(`#${screen} .back`).click();
    else App.minimizeApp();
  });
}

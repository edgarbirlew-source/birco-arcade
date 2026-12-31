// Store-app bridge for Shred World: full screen, splash screen and the Android back button.
// Ads are in ads.js. No purchases, tracking or accounts, and no analytics of our own.
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { StatusBar } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';
import { createStore } from './ads.js';
import cfg from '../monetization.json';

const $ = (id) => document.getElementById(id);
if (Capacitor.isNativePlatform()) {
  window.BircoStore = createStore(cfg.admob[Capacitor.getPlatform()]);
  StatusBar.hide().catch(() => {});
  addEventListener('load', () => setTimeout(() => SplashScreen.hide().catch(() => {}), 300));
  // Back does what the back arrow on the screen does. On the title screen it leaves the app.
  App.addListener('backButton', () => {
    const screen = document.body.dataset.screen;
    if (!screen) location.href = '/'; // privacy or help page
    else if (screen === 'play') $('pause').click();
    else if (screen === 'panel') $('panel-alt').click();
    else if (screen === 'map') $('map-back').click();
    else if (screen === 'locker') $('locker-back').click();
    else App.minimizeApp();
  });
}

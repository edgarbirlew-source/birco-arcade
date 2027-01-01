// Store-app bridge for Shred World: full screen, splash screen and the Android back button.
// Ads are in ads.js. No purchases, tracking or accounts, and no analytics of our own.
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { StatusBar } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';
import { createStore } from './ads.js';
import { createCards } from '../../../birco/cards/between.js';
import list from '../../../birco/cards/house-ads.json';
import cfg from '../monetization.json';

const $ = (id) => document.getElementById(id);
if (Capacitor.isNativePlatform()) {
  const android = Capacitor.getPlatform() === 'android';
  // Children play this game: only cards for children, and a sum for a grown-up before the store opens. CARDS are the icons build-native.mjs packed.
  const cards = createCards({ game: 'shred-world', shop: android ? 'play' : 'appStore', kids: true, age: '9+', list, icons: CARDS, icon: (id) => `/cards/${id}.webp`, font: 'Barlow, sans-serif' });
  window.BircoStore = createStore(cfg.admob[Capacitor.getPlatform()], cards);
  StatusBar.hide().catch(() => {});
  addEventListener('load', () => setTimeout(() => SplashScreen.hide().catch(() => {}), 300));
  // Back does what the back arrow on the screen does. On the title screen it leaves the app.
  App.addListener('backButton', () => {
    const screen = document.body.dataset.screen;
    if (cards.isOpen()) { cards.close(); return; }
    if (!screen) location.href = '/'; // privacy or help page
    else if (screen === 'play') $('pause').click();
    else if (screen === 'panel') $('panel-alt').click();
    else if (screen === 'map') $('map-back').click();
    else if (screen === 'locker') $('locker-back').click();
    else App.minimizeApp();
  });
}

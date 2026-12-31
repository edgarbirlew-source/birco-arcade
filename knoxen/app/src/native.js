// Store-app bridge for Knoxen: full screen, splash screen and the Android back button.
// Ads (AdMob, child-directed) and the remove-ads purchase come from the shared BIRCO module; the game's side is
// public/shop.js in birco-knoxen. No analytics, tracking or accounts.
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { StatusBar } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';
import { installBircoStore } from '../../../birco/native/monetize.js';
import cfg from '../monetization.json';

const $ = (id) => document.getElementById(id);
const shown = (id) => $(id) && !$(id).hidden;
if (Capacitor.isNativePlatform()) {
  installBircoStore(cfg); // runs before the game's scripts, which look for window.BircoStore
  StatusBar.hide().catch(() => {});
  addEventListener('load', () => {
    if ($('b-full')) $('b-full').style.display = 'none'; // the app is already full screen
    setTimeout(() => SplashScreen.hide().catch(() => {}), 300);
  });
  // Back pauses or resumes a level, goes from the win screen to the level list, and leaves from the level list.
  App.addListener('backButton', () => {
    if (!$('title')) location.href = '/index.html'; // privacy or help page
    else if (shown('gate')) $('gate-no').click();
    else if (shown('looks')) $('b-looks-done').click();
    else if (shown('title')) App.minimizeApp();
    else if (shown('won')) $('b-menu').click();
    else dispatchEvent(new KeyboardEvent('keydown', { code: 'Escape' }));
  });
}

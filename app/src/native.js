// Store-app bridge for the game: Full Game purchase, rewarded ads and the bottom banner (shared BIRCO module),
// the phone's share sheet for Online VS invites, and a full-screen status bar.
import { Capacitor } from '@capacitor/core';
import { Share } from '@capacitor/share';
import { StatusBar } from '@capacitor/status-bar';
import { installBircoStore } from '../../birco/native/monetize.js';
import { installKidozBanner } from '../../birco/native/kidoz-banner.js';
import cfg from '../monetization.json';

// Bottom banner switch (BIRCO ad standard 2026-12-11): copy-web.mjs sets __BB_BANNER__ from env BB_BANNER_ADS at
// build time. Not set = off. A banner build is a kids build: every ad request (rewarded too) is child-directed.
// eslint-disable-next-line no-undef
const bannerOn = typeof __BB_BANNER__ !== 'undefined' && __BB_BANNER__ === true;
const store = installBircoStore(bannerOn ? { ...cfg, childDirected: true, maxAdContentRating: 'General' } : cfg);
installKidozBanner(store, { on: bannerOn, platform: Capacitor.getPlatform() });

// The app WebView has no navigator.share, so SHARE INVITE LINK uses the native share sheet.
if (Capacitor.isNativePlatform()) {
  navigator.share = (d) => Share.share({ title: d.title, text: d.text, url: d.url, dialogTitle: 'Invite a friend' });
  StatusBar.hide().catch(() => {});
}

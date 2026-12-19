// Stand-in for @capacitor/core so birco/native/kidoz-banner.js runs in plain Node with a recording fake Kidoz plugin.
export const calls = [];
export const ctl = { keys: true, loadDelay: 0, listener: null };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export const Kidoz = {
  init: async () => { calls.push('init'); return { enabled: ctl.keys }; },
  showBanner: async () => { calls.push('showBanner'); await wait(ctl.loadDelay); if (ctl.listener) ctl.listener({ enabled: true }); },
  hideBanner: async () => { calls.push('hideBanner'); },
  addListener: async (name, fn) => { if (name === 'banner') ctl.listener = fn; return { remove() {} }; },
};
export function registerPlugin(name) { calls.push('register:' + name); return Kidoz; }
export const Capacitor = { getPlatform: () => 'android', isNativePlatform: () => true };

// BIRCO kid-safe bottom banner for store apps: the Kidoz certified kids ad network (same setup as Gameucate IQ,
// Smash Yard and Knockout Zoo). Android only for now; iPhone gets no banner (same as Gameucate).
// Adds store.banner = { enabled, show, hide, visible } for birco/banner.js, which decides WHEN (menus/results only).
// OFF unless the build switches it on (opts.on, from the game's build env). Keys live in the native plugin's
// BuildConfig (CI secrets), never in git. Banner only: no interstitials, no video, no personalization, no ad ID.
import { registerPlugin } from '@capacitor/core';

export function installKidozBanner(store, opts) {
  const off = { enabled: () => false, show() {}, hide() {}, visible: () => false };
  if (!opts || opts.on !== true || opts.platform !== 'android') { store.banner = off; return off; }
  const Kidoz = registerPlugin('Kidoz');
  let ready = null, wanted = false, up = false;
  const quiet = (p) => Promise.resolve(p).catch(() => {});
  // If an ad finishes loading after the page asked to hide it (a round started), close it again at once.
  quiet(Kidoz.addListener('banner', (e) => { up = !!(e && e.enabled); if (up && !wanted) { up = false; quiet(Kidoz.hideBanner()); } }));
  const start = () => ready || (ready = Kidoz.init().then((r) => !!(r && r.enabled), () => false));
  const banner = {
    enabled: () => true,
    async show() {
      wanted = true;
      if (!(await start()) || !wanted) return;
      await quiet(Kidoz.showBanner());
      if (!wanted) quiet(Kidoz.hideBanner());
    },
    hide() { wanted = false; up = false; quiet(Kidoz.hideBanner()); },
    visible: () => up,
  };
  store.banner = banner;
  return banner;
}

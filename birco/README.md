# BIRCO shared monetization and growth modules

Used by every BIRCO game (Game Monetization and Growth Standard, 2026-11-15). Fix things here, not in a copy.

## 1. Cross-promotion: `promo.js` + `promo.json`

- `promo.json` is the ONE list of BIRCO games and the latest Recon the Raccoon episode. Every game reads the live copy at
  `https://edgarbirlew-source.github.io/birco-arcade/birco/promo.json`, so editing it here (and publishing gh-pages) updates all games.
- When a game goes live in a store, set `playLive` / `appStoreLive` to `true` and fill `play` / `appStore`. New Recon episode: change `recon.latest` and `recon.pitch`.
- In a game:
  ```html
  <script src="https://edgarbirlew-source.github.io/birco-arcade/birco/promo.js"></script>  <!-- or a bundled copy for offline apps -->
  <script>
    BircoPromo.init({ game: 'knockout-zoo' });            // your id from promo.json (hides your own tile)
    BircoPromo.setSuppressed(() => ownsFullGame());        // Full Game owners: no full-screen promo
    moreButton.onclick = () => BircoPromo.open();          // menu and game-over screens only
    onGameOver(() => BircoPromo.maybeInterstitial());     // at most once per session, never during play
  </script>
  ```
- Kids games (under 13): `BircoPromo.init({ game, kids: true })` shows only `kidsSafe` tiles and no outside links.
- Links get `utm_source=<game>&utm_campaign=crosspromo` (plus the Play install `referrer` and the App Store `ct` token).

### The card between races: `between/`

BIRCO's own products, shown between races, levels or rounds **only when AdMob has no ad** (and on the website, which has no AdMob).
Spec and words: birco-ads `cross-promo/`. Load `between/cards.js` then `between/between.js` (a game built elsewhere copies both unchanged):

```js
const between = BircoBetween.create({ game: '<id in house-ads.json>', email: 'support@bircoinc.com' });
await between.show(() => BircoStore.ads.between()); // store app; on the website: between.show()
```

The game keeps its own pacing, never calls it during play or for No ads buyers, and sends its back button to `between.close()`.
Kids games add `kids: true, appleAge: 4, ask: (go) => <grown-up question, then go()>`.
New product or link: edit `between/house-ads.json`, add its `icons/<id>.webp`, run `node birco/between/build.mjs`.

## 2. Store apps: `native/monetize.js`

Capacitor bridge, bundled with esbuild into each app (`import { installBircoStore } from '…/birco/native/monetize.js'`).
Needs `@capgo/native-purchases` and `@capacitor-community/admob` in the app. Gives the game `window.BircoStore`:

- `full.price() / buy() / owned() / restore()` for the one non-consumable Full Game product.
- `ads.start()` (Google consent form where required, then Apple's tracking prompt, then AdMob), `ads.available()`, `ads.show()` -> `true` only when the reward was earned. No banners.
- If Google's consent check fails (no connection, or no privacy message set up in AdMob) it is asked again after 5 s, 20 s, 60 s, then every 5 minutes. No ad is requested until Google answers `canRequestAds: true`, so an app with no privacy message in AdMob can stay without ads. Every step is logged as `BircoAds: ...`; the Android builds run `ci/check-ads.sh` on that log and warn when no ad loaded.
- `ads.between()` shows an ad between levels, only in a game whose `monetization.json` names an `interstitial` unit. Call it after a level has ended, never as one begins.
- `childDirected: true` or `noTracking: true` in `monetization.json`: ads that are not personalized, and no Apple tracking prompt.
- `ads.privacyRequired() / privacyOptions()` for the "Privacy choices" button Google requires in the EEA/UK.

Keep every ID in the app's `monetization.json` (see `app/monetization.json`): Google's test IDs until AdMob gives real ones.
`app/native-config.mjs` writes the AdMob app ID into AndroidManifest/Info.plist, plus `NSUserTrackingUsageDescription` and Google's SKAdNetwork IDs (`app/skadnetwork.txt`).

## 3. Between races: `cards/between.js`

One full-screen card for another BIRCO game, in turn, packed in the app: no request, no tracking. List: `cards/house-ads.json` (copied from birco-ads, `cross-promo/`),
icons: `cards/<id>.webp`; a card without an icon here is not shown. Kids mode shows only `kidSafe` cards and asks a grown-up sum before the store opens.
The head of `between.js` shows how to call it; `shred-world/app/src/native.js` and `ads.js` show it only when AdMob has no ad. Not for games in Apple's Kids Category.

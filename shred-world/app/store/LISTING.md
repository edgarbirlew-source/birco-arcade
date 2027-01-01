# Shred World: store listing kit

Publisher: BIRCO, Inc. App id (both stores): `com.birco.shredworld`. Version 1.1.0 (1.0.0 had no ads).
Website https://shredworldgame.com · from 1.1.0: Privacy https://shredworldgame.com/privacy-ads.html · Support https://shredworldgame.com/support-ads.html
(1.0.0 keeps privacy.html and support.html, which say no ads; do not change those while Apple reviews 1.0.0)
Game source: `edgarbirlew-source/birco-board-game` (docs/STORE_APPS.md). This folder only wraps it for the stores.

Texts: `ios/listing-iphone.json`, `ios/listing-ipad.json`, `play-listing.json`. Name on both stores: Shred World. If Apple says the name is taken,
stop and ask Edgar. The name was screened, not cleared by an attorney.

## Before submitting

1. Edgar has approved the texts, pictures and privacy policy, and has played the test app on his phone.
2. The privacy and support pages answer on shredworldgame.com.
3. Version 1.0.0 is cleared by Apple, unless Edgar says otherwise. There is no purchase; the $1.99 unlock waits for Edgar.
4. privacy-ads.html and support-ads.html (birco-board-game PR 37) are live.
5. The open lines under "Ads in the store apps" in docs/SECURITY_KICKOFF.md of birco-board-game are closed, or accepted by Edgar.
6. Edgar has approved the new line in the listing texts: "Free to play, with ads" replaces "No ads".

## Ads (asked for by Edgar, 2026-12-31)

AdMob, in BIRCO's account (publisher pub-5250558350593664): the app Shred World twice, Android and iOS. In each three units: **Banner** "Menus"
(automatic refresh off), **Interstitial** "Between stops", **Rewarded** "Open next stop" (reward 1, stop). The ids are in `monetization.release.json`; they are not
secret. AdMob has no child-directed switch per app: the app itself asks for child-directed, not personalized ads rated G
(src/ads.js). Category blocks are for the whole account: alcohol and gambling are blocked there.
`monetization.json` has Google's test ids, for every test app. "Shred World Android" with `release` packs the real ones and signs. "Shred World iPhone"
has no such step yet and refuses to upload with test ids.
Between rides AdMob always goes first; a card for another BIRCO game shows only when AdMob has no ad (birco/cards, spec: birco-ads, cross-promo/BUILD-REQUEST.md).
https://shredworldgame.com/app-ads.txt is live since 2026-12-31. AdMob checks it once a store listing is public.

## Upload (main BIRCO chat)

| Step | Google Play | Apple |
|---|---|---|
| 1 | Create the app in Play Console: game, free | Run "Shred World iPhone" with mode `upload` once: it registers the bundle id |
| 2 | Workflow "Store - Google Play setup" (birco-project-tracker), mode listing | Create the app record in App Store Connect with that bundle id |
| 3 | Fill in the forms below in Play Console | Run "Shred World iPhone" with mode `upload` again: TestFlight |
| 4 | Workflow "Store - Google Play release" with the .aab that "Shred World Android" made with `release` | `store/asc-listing.mjs` with the two listing files, then the forms below |
| 5 | Send for review | Attach the build, send for review |

Screenshots for every size are on the `sw-store-shots` branch.

## Content and privacy answers (DRAFT for 1.1.0; do not enter while 1.0.0 is in review)

Ads from Google AdMob. No accounts, chat, purchases, analytics of our own or tracking. Coins, stars and choices are saved on the device and not sent.
Ad requests are child-directed, not personalized and rated G. No Apple tracking question, no Android advertising id.
In 1.0.0 the answers were: no ads, no data collected. Everything not named here stays as it was.

| Question | Answer |
|---|---|
| Apple: Kids Category | No. Listing texts must not say "for kids" (guideline 2.3.8) |
| Apple: App Privacy | Data is collected, all of it by Google's ad software: Coarse Location, Device ID, Product Interaction, Advertising Data, Crash Data, Performance Data, Other Diagnostic Data. Use: Third-Party Advertising and Analytics. Linked to the user: no. Used for tracking: no. Check against Google's current list (developers.google.com/admob/ios/privacy/data-disclosure) on the day |
| Apple: age rating, advertising | Yes. This is new; the rest of the age answers stay |
| Apple: age rating | Cartoon or fantasy violence: infrequent. Everything else none or no. The rider bumps into obstacles and can knock them away with a toy splash cannon; no blood, nobody is hurt. Answer the weapons question from the wording Apple shows |
| Apple: export compliance | `ITSAppUsesNonExemptEncryption = false`, set by the build |
| Apple: content rights | Own content |
| Apple: price | Free, all countries |
| Play: target age groups | 6-8, 9-12, 13-15, 16-17, 18 and over (unchanged, so the Families policy applies: AdMob is one of its self-certified ad networks, and only AdMob without mediation may be used) |
| Play: contains ads | Yes (AdMob, and cards for other BIRCO games) |
| Play: advertising ID | No, the app does not use it |
| Play: app access | Everything is available without special access |
| Play: data safety | Collected and shared, by Google's ad software: Approximate location, App interactions, Crash logs, Diagnostics, Device or other IDs. Purposes: Advertising, Analytics, Fraud prevention. Encrypted in transit: yes. Players cannot ask us to delete it, as we do not hold it. Check against Google's current list (developers.google.com/admob/android/privacy/play-data-disclosure) on the day |
| Play: content rating (IARC) | Game. Violence: mild cartoon. Users interact: no. Location: no. Digital purchases: no |
| Play: category | Sports |

## Review notes for Apple

> No login. Tap PLAY, then RIDE. Drag to steer, swipe up to jump, swipe up again in the air for a trick. Stop 1 is open; 2 stars on a stop open the
> next one. All 60 stops, riders and pictures are inside the app, and it works in airplane mode. Coins are earned by riding and are never sold.
> The splash cannon opens in the shop once stop 5 is reached. Google AdMob shows a banner under menus and results, and an ad after a ride, from
> the second ride on and at most every 150 seconds. Some of those ads are cards for other BIRCO games; their store button opens after a sum for a grown-up. The next closed stop can also be opened by choosing to watch an ad. Ads are child-directed, not
> personalized and rated G, and the app does not track. Ads can be reported from Help on the title screen. It is an original game by BIRCO, Inc.

# Shred World: store listing kit

Publisher: BIRCO, Inc. App id (both stores): `com.birco.shredworld`. Version 1.0.0.
Website https://shredworldgame.com · Privacy https://shredworldgame.com/privacy.html · Support https://shredworldgame.com/support.html
Game source: `edgarbirlew-source/birco-board-game` (docs/STORE_APPS.md). This folder only wraps it for the stores.

Texts: `ios/listing-iphone.json`, `ios/listing-ipad.json`, `play-listing.json`. Name on both stores: Shred World. If Apple says the name is taken,
stop and ask Edgar. The name was screened, not cleared by an attorney.

## Before submitting

1. Edgar has approved the texts, pictures and privacy policy, and has played the test app on his phone.
2. The privacy and support pages answer on shredworldgame.com.
3. Version 1 follows Edgar's answer on money. This package has no ads and no purchases.

## Upload (main BIRCO chat)

| Step | Google Play | Apple |
|---|---|---|
| 1 | Create the app in Play Console: game, free | Run "Shred World iPhone" with mode `upload` once: it registers the bundle id |
| 2 | Workflow "Store - Google Play setup" (birco-project-tracker), mode listing | Create the app record in App Store Connect with that bundle id |
| 3 | Fill in the forms below in Play Console | Run "Shred World iPhone" with mode `upload` again: TestFlight |
| 4 | Workflow "Store - Google Play release" with the .aab from the `sw-android-builds` branch | `store/asc-listing.mjs` with the two listing files, then the forms below |
| 5 | Send for review | Attach the build, send for review |

Screenshots for every size are on the `sw-store-shots` branch.

## Content and privacy answers (true for 1.0.0)

No accounts, chat, ads, purchases, analytics or tracking. Nothing leaves the device; coins, stars and choices are saved on it.

| Question | Answer |
|---|---|
| Apple: Kids Category | No. Listing texts must not say "for kids" (guideline 2.3.8) |
| Apple: App Privacy | Data Not Collected |
| Apple: age rating | Cartoon or fantasy violence: infrequent. Everything else none or no. The rider bumps into obstacles and can knock them away with a toy splash cannon; no blood, nobody is hurt. Answer the weapons question from the wording Apple shows |
| Apple: export compliance | `ITSAppUsesNonExemptEncryption = false`, set by the build |
| Apple: content rights | Own content |
| Apple: price | Free, all countries |
| Play: target age groups | 6-8, 9-12, 13-15, 16-17, 18 and over (the Families policy applies: no ads, no data) |
| Play: contains ads | No |
| Play: app access | Everything is available without special access |
| Play: data safety | No data collected, no data shared |
| Play: content rating (IARC) | Game. Violence: mild cartoon. Users interact: no. Location: no. Digital purchases: no |
| Play: category | Sports |

## Review notes for Apple

> No login. Tap PLAY, then RIDE. Drag to steer, swipe up to jump, swipe up again in the air for a trick. Stop 1 is open; 2 stars on a stop open the
> next one. All 30 stops, riders and pictures are inside the app, and it works in airplane mode. Coins are earned by riding and are never sold.
> The splash cannon opens in the shop once stop 5 is reached. The app collects no data. It is an original game by BIRCO, Inc.

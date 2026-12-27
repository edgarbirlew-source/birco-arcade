# Stunt World: store listing kit

Publisher: BIRCO, Inc. App id (both stores): `com.birco.stuntworld`. Version 1.0.0.
Website https://stuntworldgame.com · Privacy https://stuntworldgame.com/privacy.html · Support https://stuntworldgame.com/support.html
Game source: `edgarbirlew-source/birco-stunt-cars` (docs/STORE_APPS.md). This folder only wraps it for the stores.

Texts: `ios/listing-iphone.json`, `ios/listing-iphone-medium.json`, `ios/listing-ipad.json` (same words, other pictures), `play-listing.json`.
Name on both stores: Stunt World. If Apple says the name is taken, stop and ask Edgar. The name was screened, not cleared by an attorney.

## Before submitting

1. Edgar has approved the texts, pictures and privacy policy, and has played the test app on his phone.
2. The privacy and support pages answer on stuntworldgame.com.
3. Version 1 follows Edgar's answer on money. This package has no ads and no purchases.
4. The open lines in docs/SECURITY_KICKOFF.md of birco-stunt-cars are closed, or Edgar has accepted them for a version that collects nothing.

## Upload (main BIRCO chat)

| Step | Google Play | Apple |
|---|---|---|
| 1 | Create the app in Play Console: game, free | Run "Stunt World iPhone" with mode `upload` once: it registers the bundle id |
| 2 | Workflow "Store - Google Play setup" (birco-project-tracker), mode listing | Create the app record in App Store Connect with that bundle id |
| 3 | Fill in the forms below in Play Console | Run "Stunt World iPhone" with mode `upload` again: TestFlight |
| 4 | Workflow "Store - Google Play release" with the .aab from the `stw-android-builds` branch | Workflow "Stunt World App Store listing", then the forms below |
| 5 | Send for review | Attach the build, send for review |

Screenshots for every size are on the `stw-store-shots` branch.

## Content and privacy answers (true for 1.0.0)

No accounts, chat, ads, purchases, analytics or tracking. Nothing leaves the device; coins, stars and choices are saved on it.
Tilt steering reads the motion sensor while driving and neither keeps nor sends it.

| Question | Answer |
|---|---|
| Apple: Kids Category | No. Listing texts must not say "for kids" (guideline 2.3.8) |
| Apple: App Privacy | Data Not Collected |
| Apple: age rating | Cartoon or fantasy violence: frequent. Guns or other weapons: frequent. Realistic violence, horror, gambling, loot boxes, chat, web access, social media, ads: none or no. By Apple's table this gives 13+. Guns lie on the road all through level 5 and up and in every race, so "infrequent" (9+) would not be true. Nobody is hurt: cars spin out and drive on, and no driver is shown |
| Apple: export compliance | `ITSAppUsesNonExemptEncryption = false`, set by the build |
| Apple: content rights | Own content |
| Apple: price | Free, all countries |
| Play: target age groups | 13-15, 16-17, 18 and over, to match Apple. If Google finds that the game also appeals to children, add 9-12: the Families policy then applies, and this version already has no ads and no data |
| Play: contains ads | No |
| Play: app access | Everything is available without special access |
| Play: data safety | No data collected, no data shared |
| Play: content rating (IARC) | Game. Violence: cartoon, against vehicles and objects, no blood, nobody hurt. Weapons: yes, on cars. Users interact: no. Location: no. Digital purchases: no |
| Play: category | Racing |

## Review notes for Apple

> No login. Tap Play, then level 1. Drag to steer, or choose Tilt on the title screen. Hold Boost for speed and tap Flip in the air. Level 1 is open; 2 stars on a
> level open the next one. Race puts any open level against five computer drivers. All 60 levels and 14 vehicles are inside the app, and it works in airplane mode.
> Coins are earned by driving and are never sold. The app reads the motion sensor only for tilt steering. It collects no data. It is an original game by BIRCO, Inc.

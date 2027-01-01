# Stunt World: store listing kit

Publisher: BIRCO, Inc. App id (both stores): `com.birco.stuntworld`. Version 1.0.1.
Website https://stuntworldgame.com · Privacy https://stuntworldgame.com/privacy.html · Support https://stuntworldgame.com/support.html
Game source: `edgarbirlew-source/birco-stunt-cars` (docs/STORE_APPS.md). This folder only wraps it for the stores.

Texts: `ios/listing-iphone.json`, `ios/listing-iphone-medium.json`, `ios/listing-ipad.json` (same words, other pictures), `play-listing.json`.
Name on both stores: Stunt World. If Apple says the name is taken, stop and ask Edgar. The name was screened, not cleared by an attorney.

## Before submitting

1. Edgar has approved the texts, pictures and privacy policy, and has played the test app on his phone.
2. The privacy and support pages answer on stuntworldgame.com.
3. Real AdMob ids are in `monetization.json` (below), and both stores have the $1.99 product.
4. A lawyer has looked at the children's privacy rules for a game with ads, or Edgar has decided to go without that. The open lines in docs/SECURITY_KICKOFF.md of
   birco-stunt-cars are closed or accepted by him.

## Ads and the purchase (Edgar, 2026-12-27: ads between levels, ads by choice, $1.99 takes them away)

| Product | Value |
|---|---|
| Product id, both stores | `stuntworld_no_ads` |
| Kind | Apple: non-consumable. Google: one-time product, not consumable |
| Name | No ads |
| Description | Takes away all ads for good |
| Price | $1.99 in the US, other countries by the store's own table. Apple: workflow "Stunt World in-app price" once the product exists |
| Family Sharing (Apple) | Off |
| Review picture (Apple) | `iap/no-ads.png` on the `stw-store-shots` branch |

AdMob, in BIRCO's account (publisher ca-app-pub-5250558350593664): add the app Stunt World twice, Android and iOS. In each make a **Rewarded** unit "Extra coins"
(reward 1, coins) and an **Interstitial** unit "Between levels". Put the six ids in `monetization.json`; they are not secret. In the app settings of both, mark the app as
child-directed and block the sensitive categories (gambling, dating, alcohol, politics, religion). Until then Google's test ids are in: ads say "Test Ad" and earn
nothing, the Android bundle's version says TESTADS, and "Stunt World iPhone" refuses to upload. Never tap real ads yourself.
stuntworldgame.com also needs AdMob's app-ads.txt line at /app-ads.txt once the account shows it (birco-stunt-cars, public/).

## Upload (main BIRCO chat)

| Step | Google Play | Apple |
|---|---|---|
| 1 | Create the app in Play Console: game, free | Run "Stunt World iPhone" with mode `upload` once: it registers the bundle id |
| 2 | Workflow "Store - Google Play setup" (birco-project-tracker), mode listing | Create the app record in App Store Connect with that bundle id |
| 3 | Fill in the forms below in Play Console | Run "Stunt World iPhone" with mode `upload` again: TestFlight |
| 4 | Workflow "Store - Google Play release" with the .aab from the `stw-android-builds` branch | Workflow "Stunt World App Store listing", then the forms below |
| 5 | Send for review | Attach the build, send for review |

Screenshots for every size are on the `stw-store-shots` branch.

## Content and privacy answers (true for 1.0.1)

Ads from Google AdMob, cards for other BIRCO apps (marked "Ad", opened by a tap, nothing collected) and one purchase. No accounts, chat, analytics of our own or tracking. Coins, stars and choices are saved on the device and not sent.
Ad requests are child-directed, not personalized and rated G. No Apple tracking question, no Android advertising id.
Tilt steering reads the motion sensor while driving and neither keeps nor sends it.

| Question | Answer |
|---|---|
| Apple: Kids Category | No. Listing texts must not say "for kids" (guideline 2.3.8) |
| Apple: App Privacy | Data is collected, all of it by Google's ad software: Coarse Location, Device ID, Product Interaction, Advertising Data, Crash Data, Performance Data, Other Diagnostic Data. Use: Third-Party Advertising and Analytics. Linked to the user: no. Used for tracking: no. Check against Google's current list (developers.google.com/admob/ios/privacy/data-disclosure) on the day |
| Apple: age rating | Cartoon or fantasy violence: frequent. Guns or other weapons: frequent. Realistic violence, horror, gambling, loot boxes, chat, web access, social media: none or no. Advertising: yes. By Apple's table this gives 13+. Guns lie on the road all through level 5 and up and in every race, so "infrequent" (9+) would not be true. Nobody is hurt: cars spin out and drive on, and no driver is shown |
| Apple: export compliance | `ITSAppUsesNonExemptEncryption = false`, set by the build |
| Apple: content rights | Own content |
| Apple: price | Free, all countries, with one in-app purchase |
| Play: target age groups | 13-15, 16-17, 18 and over, to match Apple. If Google finds that the game also appeals to children, add 9-12: the Families policy then applies; AdMob is one of its approved ad networks and requests here are already child-directed |
| Play: contains ads | Yes |
| Play: advertising ID | No, the app does not use it |
| Play: app access | Everything is available without special access |
| Play: data safety | Collected and shared, by Google's ad software: Approximate location, App interactions, Crash logs, Diagnostics, Device or other IDs. Purposes: Advertising, Analytics, Fraud prevention. Encrypted in transit: yes. Players cannot ask us to delete it, as we do not hold it. Check against Google's current list (developers.google.com/admob/android/privacy/play-data-disclosure) on the day |
| Play: content rating (IARC) | Game. Violence: cartoon, against vehicles and objects, no blood, nobody hurt. Weapons: yes, on cars. Users interact: no. Location: no. Digital purchases: yes. Random items or gambling: no |
| Play: category | Racing |

## Review notes for Apple

> No login. Tap Play, then level 1. Drag to steer, or choose Tilt on the title screen. Hold Boost for speed and tap Flip in the air. Level 1 is open; 2 stars on a
> level open the next one. Race puts any open level against five computer drivers. All 60 levels and 14 vehicles are inside the app, and it works in airplane mode.
> Coins are earned by driving and are never sold. In-app purchase: tap "No ads" on the title screen, answer the sum for grown-ups, then buy. "Restore purchase" is on
> the same card. An ad may show after a run ends, from the second run on and at most every 150 seconds. Results also offer an ad by choice for more coins. The app reads the
> motion sensor only for tilt steering. It does not track. It is an original game by BIRCO, Inc.

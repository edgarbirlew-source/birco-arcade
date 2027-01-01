# Knockout Zoo: store listing kit

Publisher: BIRCO, Inc. App id (both stores): `com.birco.knockoutzoo`. Version 1.0.0.
The full listing copy lives in Drive (Games/Knockout Zoo, "02" listing doc); this page is the build-side checklist.

## Names

| Field | Text |
|---|---|
| App name (Play, 30 max) | Knockout Zoo: Arcade Boxing |
| App name (Apple, 30 max) | Knockout Zoo: Arcade Boxing |
| Apple subtitle (30 max) | Animal Fighters, Wild Arenas |
| Name under the icon | Knockout Zoo |
| Category | Games > Action (Apple secondary: Games > Arcade) |

## Money (free with child-safe ads, or buy the Full Game)

Fights 1 to 5 and online fights with a friend are free. One purchase, the Full Game, unlocks fights 6 to 17.
The free game shows child-safe Google AdMob ads (since 1.0.7, Edgar 2027-01-01): a banner on menu and result screens, an ad between circuit fights (not after the first, 150 s apart; BIRCO's own card when AdMob has none), and the optional bonus video. The Full Game removes every ad. No subscription, no coins for sale. The buy button sits behind a grown-up check, and Restore purchase is on the same screen.

| Field | Value |
|---|---|
| Product id | `knockoutzoo_full_game` (must match exactly) |
| Type | Play: one-time product, non-consumable. Apple: Non-Consumable |
| Name | Full Game |
| Description | Unlock fights 6 to 17 and every arena. |
| Price | $3.99 USD (waiting on Edgar's OK) |

## Art (in `app/store/`, made by `store-art.mjs`)

| Store slot | File |
|---|---|
| Play app icon 512 | `play-icon-512.png` |
| Play feature graphic 1024x500 | `play-feature-graphic-1024x500.png` |
| Apple app icon 1024 | inside the iOS project (`app-store-icon-1024.png` is a copy) |
| Screenshots | after the fighter art fixes are signed off |

## Kids, privacy and content answers

What the app does with data (true for 1.0.7):
- No accounts, no analytics, no tracking, no ad ID, no chat.
- Google AdMob ads (banner, between-fights, optional rewarded), every request child-directed, under age of consent, max rating G, non-personalized. AD_ID permission removed; no ATT prompt. Google's SDK may process IP/coarse location, device and app info, ad interactions and diagnostics.
- Progress and the purchase flag are saved on the phone only.
- Online versus sends fighter picks and moves through BIRCO's game server for the match only, joined by a 4-letter code. Nothing is stored after the room closes.
- Tournament parties (up to 8) also send a typed nickname (letters/numbers, 12 max) so the bracket can show it; kept in memory only while the party is open. No chat. Data safety still "No data collected": the nickname is only handled in memory for the party and never stored.
- Purchases are handled by Apple and Google. BIRCO never sees card details.

| Question | Answer |
|---|---|
| Apple age rating | 9+ (Infrequent/Mild Cartoon or Fantasy Violence). No gambling, no user content. |
| Apple Kids Category | Don't opt in. |
| Apple privacy label | Third-party advertising (Google AdMob): Coarse Location, Product Interaction, Advertising Data, Crash Data, Performance Data, Other Diagnostic Data, Device ID (app-scoped, no IDFA). Not linked to the user, not used for tracking. |
| Apple age rating: Advertising | Yes (in-app ads) |
| Play target age groups | 13-15, 16-17, 18+ (Edgar 2026-10-30). Ads are still child-directed and G-rated because the game is marketed to kids 8-14. |
| Play content rating (IARC) | Expect Everyone 10+ / PEGI 7 (cartoon boxing, no blood). Has in-app purchase, online play with friends by code, no chat. |
| Play data safety | Collected and shared with Google AdMob for Advertising, Analytics and Fraud prevention: Approximate location; App interactions; Crash logs; Diagnostics; Device or other IDs. Not personalized. Encrypted in transit: yes. Plus the existing tournament nickname (ephemeral). |
| Play "contains ads" | Yes |
| Privacy policy URL | https://knockout-zoo-production.up.railway.app/privacy |
| app-ads.txt | https://knockout-zoo-production.up.railway.app/app-ads.txt (developer website on both listings) and https://bircoinc.com/app-ads.txt |
| Support URL | https://knockout-zoo-production.up.railway.app/support |

# Robo Recess: store listing kit

Publisher: BIRCO, Inc. App id (both stores): `com.birco.roborecess`. Version 1.0.0.
Website: https://roborecess.com · Privacy policy: https://roborecess.com/privacy · Support: https://roborecess.com/support
Game source: `edgarbirlew-source/robo-recess` (main). This folder only wraps it for the stores (`build-native.mjs`).

## Names and text

| Field | Text |
|---|---|
| App name (Play and Apple, 30 max) | Robo Recess: Math Adventure |
| Apple subtitle (30 max) | K-4 Math vs. School Robots |
| Name under the icon | Robo Recess |
| Category | Apple: Education (secondary Games > Educational). Play: Educational, tag Math |
| Short description (Play, 80 max) | Solve math to power up your gear and win the school back from the robots! |
| Apple keywords (100 max) | math,kids,addition,subtraction,multiplication,kindergarten,first grade,learning,school,counting |
| Promotional text (Apple, 170 max) | Rooms 1 to 3 are free. Pick a grade from K to 4 and solve math to charge your gear! |

Full description:

> Robots took over the school! Solve math problems to charge your gear and win it back.
>
> Robo Recess is a side-scrolling math adventure for kids in kindergarten to grade 4. Pick a grade and every problem
> fits it: counting and adding with apples for K, adding and subtracting for grades 1 and 2, bigger numbers and times
> tables for grades 3 and 4.
>
> - 5 school rooms (Hallway, Cafeteria, Library, Science Lab, Principal's Office), each with a robot boss
> - A quick lesson before every room, and Ms. Rivera's step-by-step hints after a wrong answer: number lines,
>   make-a-ten and place-value blocks
> - Read-aloud for every problem and hint, big numbers and big buttons for little hands
> - Six kids to play as, new gear in every room, and coins to spend on fun hats and colors
> - Change grade any time and keep your progress
>
> Rooms 1 to 3 are free. One $1.99 purchase unlocks the Science Lab and the Principal's Office. No ads, no accounts,
> no chat, and nothing about your child is collected. Purchases sit behind a grown-up check.

## Money

| Field | Value |
|---|---|
| Product id | `robo_recess_full_game` (must match exactly; `app/src/native.js`) |
| Type | Play: one-time product, non-consumable. Apple: Non-Consumable |
| Name | Full Game |
| Description | Unlock the Science Lab and the Principal's Office. |
| Price | $1.99 USD (Apple: `robo-recess-iap-price.yml`; Play: Play Console or API) |
| Apple review note | Rooms 1-3 are free. Clear room 3 (or tap room 4 on the map) to see the Full Game screen. The grown-up check asks a written-out multiplication, e.g. "eighteen times six" = 108. Restore Purchase is on the same screen and on the map. |

No ads, no ad SDK. Coins are earned by playing only and are never sold.

## Kids, privacy and content answers (true for v1.0.0)

- No accounts, no sign-in, no chat, no ads, no analytics, no tracking, no ad ID, no network calls except the store purchase check.
- Progress, coins and the purchase flag are saved on the device only. Read-aloud uses the device's own voice.

| Question | Answer |
|---|---|
| Apple: Kids Category | Yes, Ages 6-8 (K-4 is about 5-10; the game asks for no age) |
| Apple: parental gate | Before the purchase and before any link out (written-out multiplication) |
| Apple: App Privacy | Data Not Collected |
| Apple: age rating | 4+ (Infrequent/Mild Cartoon or Fantasy Violence: kids zap robots with toy gear) |
| Apple: export compliance | Standard encryption only; `ITSAppUsesNonExemptEncryption = false` set by the build |
| Play: target age groups | 5 and under, 6-8, 9-12 (Families policy: no ads, no data) |
| Play: contains ads | No |
| Play: app access | All functionality available without special access (rooms 4-5 need the Full Game) |
| Play: data safety | No data collected, no data shared |
| Play: content rating (IARC) | Game/Educational. Violence: mild cartoon (robots are switched off, no blood). Users interact: no. Shares location: no. Digital purchases: yes. Random items for money: no. Expect Everyone / PEGI 3 |
| Play: Teacher Approved | Optional later; needs the app live first |

## Art

| Store slot | File |
|---|---|
| App icon 1024 (both) | `../assets/icon-only.png` (Edgar's logo) |
| Play feature graphic 1024x500 | `play-feature-graphic-1024x500.png` |
| Play phone screenshots (landscape) | `play/*.png` |
| Apple 6.9" iPhone screenshots 2868x1320 landscape | `appstore/iphone/*.png` |
| Apple 13" iPad screenshots 2752x2064 landscape | `appstore/ipad/*.png` |

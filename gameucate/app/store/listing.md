# Gameucate IQ: store listing and forms (draft for the main chat's store release)

App: Gameucate IQ · Developer: BIRCO, Inc. · App id / bundle id: com.birco.gameucate · Version 1.0.0 (build 1)
Support: support@bircoinc.com · Support URL: https://gameucate.app/support/ · Privacy: https://gameucate.app/privacy/
Marketing URL: https://gameucate.app · Icon: public/brand/app-icon-1024-store.png (opaque)

## Plan for v1.0 (Edgar 2026-12-11: release before end of 2026)
v1.0 ships with the Gameucate Plus subscription and NO ads (ad switches off, no ad SDK in the build). Ads come in a later update
(Edgar memo 2026-12-12): one kid-safe bottom banner, no ad-free option (Plus does NOT remove ads), players in a class never see ads.

## Text
- Name (30): Gameucate IQ
- Subtitle, Apple (30): Learn every subject by playing
- Short description, Play (80): Learning games, PreK to college: math, reading, science, languages, test prep.
- Full description:
  Gameucate IQ turns every school subject into a game, from PreK to College.
  Pick a player, pick a grade, pick a subject, and play. Games grow up with the player: bright picture games read aloud for early
  learners, arcade adventures for grades 3-5, boss levels and streaks for middle school, and serious exam drills for high school and college.
  • 30+ subjects: Math, Reading, Writing, Science, Biology, Chemistry, Physics, Social Studies, History, Geography, Civics, Economics,
    Personal Finance, Computer Science, Art, Music, Health & PE and Bible
  • World Languages: Spanish, French, German, Chinese, Arabic, Russian, Japanese, Portuguese, Italian, Korean, Hindi, Latin, plus
    Biblical Greek, Hebrew and Aramaic
  • Test Prep: CLT, PSAT, SAT, ACT, AP, GRE, GMAT, LSAT, MCAT, Bar, NCLEX, CPA practice (original questions; not affiliated with the exams)
  • 7 ways to learn: Lesson, Grade Game, Flashcards, Multiple Choice, Match, Timed Challenge and IQ Quest, a side-scrolling adventure
  • Pick your own hero who cheers you on in every game
  • Coins, daily quests, badges and leagues earned only by learning
  • Parents area with scores, time per day and daily limits; optional Family plan and Classroom plan for teachers
  • No chat. No tracking. Player details stay on the device unless a parent or school turns on syncing.
- Keywords, Apple (100): learning,math,reading,science,homework,flashcards,spanish,quiz,school,education,study,test prep
  (REVIEW-READINESS 2026-12-14: no "kids"/"children" in any Apple metadata, we are not in the Kids Category (2.3.8), and no exam
  trademarks such as SAT or ACT in keywords (2.3.7); the exam names stay in the description with the not-affiliated line.)
- What's New: First release.

## Category and age
- Apple: Primary Education, secondary Games > Educational. Kids Category: NOT for v1.0 (the app is all ages, PreK to College, and
  has Online Versus + teacher sign-in). Age rating: answer the questionnaire honestly. IQ Quest has cartoon robot zapping, so "Cartoon or Fantasy Violence" = Infrequent and
  "Guns or Other Weapons" = Infrequent (a toy zapper), Health & PE = "Health or Wellness Topics" and "Medical or Treatment Information"
  (with drug references), NCLEX = medical, History/Civics/Bible/Bar = "Mature or Suggestive Themes" Infrequent. The full app calculates to
  13+; a store build made with `RATING_PROFILE=9plus` (no Health & PE, no NCLEX; remove them from this description) calculates to 9+.
  4+ is not supported. No messaging, no user-generated content, no advertising, no unrestricted web access (outside links sit behind
  the grown-up check). Edgar decides A/B/C. Full table: docs/store/REVIEW-READINESS.md.
- Google Play: Category Education. Target audience: all age groups incl. under 13 → Families policy applies. Teacher Approved
  optional later. Content rating (IARC): fantasy violence = yes, mild (IQ Quest robots); answer the reference and mature-theme questions per the readiness doc and read the result; do not assume Everyone. Ads: "No" while ADS_ANDROID is off; "Yes" once the AdMob banner is switched on.

## Ads (AdMob banner, Edgar memo 2026-12-12; replaces Kidoz)
One banner at the bottom of the subject picker, ways to learn and round results only (public/js/ads.js AD_SCREENS); never on a
question, answer, lesson, game, IQ Quest, Versus, class game, Tutor, sign-in, account, Parents, settings or paywall screen; no
full-screen, video, pop-up or app-open ads; never for class (school) players; no ad-free purchase. test/ads.test.js proves it.
Switch: repo variables ADS_ANDROID / ADS_IOS = on (default off = no ad SDK in the app at all, mobile/scripts/ads.mjs).
Ids: GitHub secrets ADMOB_APP_ID_ANDROID, ADMOB_BANNER_ANDROID, ADMOB_APP_ID_IOS, ADMOB_BANNER_IOS (never in git).
Kid-safe: tagForChildDirectedTreatment + tagForUnderAgeOfConsent, max ad content rating G, non-personalized, AD_ID permission removed.
AdMob dashboard (BIRCO publisher account): app "Families" / child-directed for all requests; Blocking controls: block Gambling, Dating,
Alcohol, sexual/adult and other sensitive categories, plus competitor URLs; banner unit with automatic refresh OFF.
iOS (Edgar memo 2026-12-12, newer than the earlier card): iPhone/iPad stay AD-FREE. Apple 1.3/5.1.4 allows third-party ads in kids
apps only with documented kids practices and human review of ad creatives; AdMob/AdSense can't document that. Code enforces it
(ads.mjs IOS_ADS_ALLOWED=false, ads.js), so ADS_IOS does nothing. Apple App Privacy: no advertising data.
Store-build pipeline (main chat): run `node scripts/ads.mjs <platform>` before `npm run bundle` and `cap sync`, same env as CI.

## Subscription: Gameucate Plus (ISSUE-44, Edgar 2026-12-11; create in BOTH stores before submitting)
Prices live only in the stores (the app shows the store's price string). Edgar: $4.99/month, $39.99/year, 7-day free trial.
- Apple: subscription group "Gameucate Plus"; products gameucate_plus_monthly (1 month, $4.99) and gameucate_plus_yearly
  (1 year, $39.99), each with an introductory offer "Free, 7 days" for new subscribers. Needs the Paid Apps Agreement active.
- Google Play: subscription product ids gameucate_plus_monthly (base plan id "monthly", $4.99) and gameucate_plus_yearly
  (base plan id "yearly", $39.99), each base plan with a free-trial offer of 7 days, new customers only. Needs a payments profile.
- Without Plus the app opens to players, grades and Parents; every subject shows the paywall. The website and schools stay free.

## Data safety (Play) / App Privacy (Apple), v1.0
v1.0 (ISSUE-43): the game is bundled in the app and plays offline as a guest. The app sends no data to us or anyone.
Play Data safety: "No data collected", "No data shared" (purchases are handled by Google Play). Apple App Privacy: "Data Not Collected"
(purchases are handled by Apple). Contains ads: No. In-app purchases: Yes (subscription).
Family plan, classes, Class Live Game and Online Versus are website-only in v1.0. When they come to the app (v1.1), declare:
Email (grown-up, account management); Name (child nickname, app functionality); App activity (results, app functionality);
encrypted in transit; deletion in Parents or at support@bircoinc.com; Versus/Live data is ephemeral processing.
WITH THE ADMOB BANNER ON (Android): Play "Contains ads" = Yes; Data safety adds, collected and shared with Google AdMob for
Advertising and Fraud prevention: Approximate location (IP), Device or other IDs (app set ID; no advertising ID, AD_ID removed),
App info and performance (diagnostics). Not used for personalized ads. Encrypted in transit. Families: AdMob is on the Families
self-certified ads SDK list when child-directed. Apple: no ads on iOS, so App Privacy has no advertising data and "Contains ads" stays No.

## Review notes (both stores)
No login: everything is inside the app and works offline; there are no accounts in v1.0. Subjects need Gameucate Plus
(auto-renewing; 7-day free trial); tap any subject to see the paywall, which sits behind the grown-up check. Use a sandbox tester. 👪 Parents (scores, time
limits, PIN) sits behind a grown-up check (a times-table question), which also guards every outside link. Questions are original; exam names are
trademarks of their owners. Hero art is BIRCO-owned (Kathy).

## Screenshots needed
iPhone 6.9" (1320x2868), iPad 13" (2064x2752), Play phone + 7"/10" tablet. Scenes: profile + hero picker, grade picker, subject
picker, a K picture game, a 9-12 game, IQ Quest (landscape), Lesson card, Rewards.

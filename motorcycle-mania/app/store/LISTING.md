# Motorcycle Mania: store listing kit

Publisher: BIRCO, Inc. App id (both stores): `com.birco.motorcyclemania`. Version 1.0.0.
Game source: `edgarbirlew-source/birco-motorcycle-mania`; its "store files" workflow makes the store build and pictures (copied to the `moto-web` and `moto-store-shots` branches).
Texts: `ios/listing-*.json`, `play-listing.json`. Product `motorcyclemania_no_ads`, $1.99, non-consumable / one-time.
Ads: a banner on menus and results (never while riding or paying), rewarded (watch to unlock the next locked level) and between levels; child-directed, not personalized, rated G. Ad SDK: Google Mobile Ads (AdMob) only, no mediation.
Store declarations: Play "contains ads" yes; Data safety as for any AdMob app (IP address, device or app ids, app activity, diagnostics; for advertising, analytics and fraud prevention); Apple "advertising" yes, no tracking. To report an ad: the AdChoices mark on it, or the support page.
Not in Apple's Kids Category (no ads would be allowed there), and no "for kids" wording in any listing.
Before release: real banner ids in monetization.json, banner refresh set in AdMob, and Google's and Apple's rules confirmed (BIRCO playbook section 12).
Apple age rating: cartoon violence infrequent, advertising yes, no guns. Play: target 13 and over, contains ads, no advertising ID.
Review notes are in `asc-setup.mjs`.

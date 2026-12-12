# STATUS.md — BIRCO Arcade (snapshot 2026-12-01)
- Owner (Edgar) paused all agent production on 2026-12-01; resume only on his explicit word (planned restart: 2026-12-02).

## Complete
- Smash Yard store apps: 10-fight free trial then Full Game ($3.99 per #18), new logo as app icon, version 1.0.1 (#19).
- Blast Buggies: real AdMob IDs and TestFlight signing fix (#9).
- App Store listing generated from repo files (#10-#12); CI: read-only PR check + static checks (#15-#17).
- Smash Yard and Blast Buggies passed App Store review (per Apple emails, 2026-11-28).

- Blast Buggies bottom banner ad (Kidoz kids network, Android, menus/results only) built and OFF behind `BB_BANNER_ADS`; tests in `tests/banner-*.test.mjs`; waiting on Edgar's approval of the privacy/consent draft (2026-12-12).

## Active bugs
- None recorded in the repo.

## Recent decisions
- Full Game price set to $3.99 (#18); Smash Yard second category Family.

## Next 3 (derived from last commits; confirm with Edgar)
1. Wait for Edgar's go on 2026-12-02.
2. Confirm both store listings are live and `shared/birco-games.json` has the final store links.
3. Cut launch ads for Smash Yard and Blast Buggies (Sierrah) and add links to the Marketing Hub.

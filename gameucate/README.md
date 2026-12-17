# Gameucate IQ store apps (built here)

The game lives in edgarbirlew-source/birco-learning-game (private) and is live at https://gameucate.app.
`app/` is a copy of that repo's `mobile/` Capacitor shell (commit in `app/files.json`). The store builds run here
because this repo holds the BIRCO store secrets (Apple key, Play key, Android upload key).

- `app/fetch-game.mjs` downloads the game's `public/` files from gameucate.app into `public/` and checks each one
  against the git blob sha in `app/files.json`; then the shell's own `scripts/bundle.mjs` makes `www/`.
- Workflows: `gameucate-android.yml` (signed .aab as a GitHub release `gameucate-android-<version>`), `gameucate-ios.yml`
  (TestFlight; result on the `gq-ios-status` branch). Input `rating`: `9plus` (no Health & PE / NCLEX) or `full`.
- New game version: regenerate `app/files.json` from the game repo's `public/` at the deployed commit.

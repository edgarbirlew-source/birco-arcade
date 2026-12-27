# AGENTS.md — BIRCO Arcade
Installable web game by BIRCO, Inc. (static site, GitHub Pages) plus Capacitor phone apps. Repo is PUBLIC: never commit secrets or the upload key.

## Stack / deploy
- Static site; live at https://edgarbirlew-source.github.io/birco-arcade/ served from `gh-pages`. Publish: `git push origin main main:gh-pages`.
- Any file change: bump `VERSION` in `sw.js` so installed copies update.
- `app/` wraps the game in Capacitor 8 (app ID `com.birco.arcade.drive`; store name from `app/capacitor.config.json`).
- GitHub Actions: Android workflow (unsigned bundle + test APK to `app-builds`; Play bundle signed with BIRCO upload key kept outside the repo); iPhone workflow compiles, and uploads to TestFlight once `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8`, `APPLE_TEAM_ID` secrets exist.
- Online VS: 4-letter room codes, up to 4 players, WebRTC via public PeerJS (`lib/peerjs.min.js` 1.5.4).

## Folders
- `shared/birco-games.json` = the ONE list of BIRCO games + latest Recon episode (store links, age rating, kids-safe flag, stores live). `shared/birco-more.js` = shared "More from BIRCO" module.
- `smash-yard/`, `store/` (App Store listing from files), `ci/static-check.sh`, `pontimax-assistant/`.

## Hard constraints (BIRCO-wide, set by Edgar)
- Master rulebook: BIRCO Rules of Engagement, Drive file rules_of_engagement.md in the BIRCO shared drive (newest version governs).
- AI calls use Sonnet or Haiku only; never Opus or Fable. Each app uses its own Anthropic key.
- No secrets in git; env var NAMES only. Drive work goes through the BIRCO shared drive only.
- New coding task = new branch from latest remote default branch; keep diffs to the job; never force-push.
- Heads merge and deploy their own PRs in order and keep a rollback (Edgar, 2026-11-26).

## Deployment & Railway
- Host: NOT Railway. GitHub Pages from the `gh-pages` branch; publish with `git push origin main main:gh-pages`. Bump `VERSION` in `sw.js` on any change.
- Smash Yard's online server deploys from the `smash-yard` repo (Railway), not from here.
- No `railway.json`, Dockerfile or Procfile. Env var names: none (secrets only in GitHub Actions: ASC_KEY_ID, ASC_ISSUER_ID, ASC_KEY_P8, APPLE_TEAM_ID).
- AI agents: after pushing, check deploy status via the host's CLI/API or GitHub commit checks; never invent deployment settings not listed here.

## HashMemory
HASHMEMORY LIVE. You have the HashMemory IQ connector (tools: recall, remember, stats).
On EVERY task:
1. Call recall first with key phrases only (nouns, verbs, file names, function names, project name).
2. Work from the slice it returns + the last 2 exchanges + my new message. Open a file only if the slice names it. If recall finds nothing, read only that project's AGENTS.md and STATUS.md. Never scan whole repos or re-read old history.
3. Do the work.
4. Call remember once per finished task or decision: one fact, exact file names, function names and numbers, kind = decision/fix/rule/issue/handoff/result, project = the project name. Write "failed", "rejected" or "never" instead of "did not".
5. Cite episode ids (like #12) when you rely on memory.
Never store secrets, keys, tokens, passwords, raw tool output or whole files.
If the connector is down, retry once, then work from AGENTS.md and STATUS.md and say "GATEWAY DOWN".

## Store submissions (Edgar 2026-12-27)
There is already an App Store Submissions head. Do not submit to any store yourself. When your app is ready, write "READY FOR STORE SUBMISSION" at the top of your STATUS.md. The submissions head takes over from there.

## Art and model assets (Edgar 2026-12-27)
1. Before rendering or building any character or model asset, check edgarbirlew-source/birco-modelforge and reuse what fits. Never edit ModelForge from another project.
2. Render imagery with Birco Post first. Use OpenArt only if Birco Post fails.
3. Existing spending-approval rules still apply to paid renders.

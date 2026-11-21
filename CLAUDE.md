# Scifi_invasion_ring

Browser preview of Ring-Board (rules v0.2). The whole game is `index.html`, with no build tools and no dependencies.

- Game tunables are in the settings block at the top of `index.html`. Keep it editable in Notepad.
- Website settings are in a second block: `FEEDBACK_FORM_URL` and `RINGBOARD_BUILD`. build.sh fills in `RINGBOARD_BUILD`, so don't edit it by hand.
- With any player-visible change, bump `VERSION` (patch number) and add an entry at the top of `CHANGELOG.md`.
- Test: `node tests/smoke.js` (Playwright + Chromium) must print PASS.
- Deploy: pushing or merging to `main` runs `.github/workflows/pages.yml` → `sh build.sh` → GitHub Pages.
- Player feedback: see `feedback/TRIAGE.md`. Never change rules or balance numbers from feedback without Ben's approval.

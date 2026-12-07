# Scifi_invasion_ring

Playable browser preview of Ring-Board, a two-player asymmetric sci-fi invasion game (Attacker vs Defender) on a ring board.

Play it: https://thefallingduck.github.io/Scifi_invasion_ring/

## Files
- `index.html` is the whole game. Its settings block at the top is safe to edit in Notepad.
- `VERSION` and `CHANGELOG.md`: bump the version and add a changelog entry with each change.
- `build.sh` stamps the version (`vVERSION (commit, date)`) into the page and writes `dist/`.

## Deploy
Every push to `main` deploys to GitHub Pages via `.github/workflows/pages.yml`
(Settings > Pages > Source must be "GitHub Actions").

To move to Cloudflare Pages instead (works with a private repo): create a Pages project
from this repo with build command `sh build.sh` and output directory `dist`.

## Feedback
`FEEDBACK_FORM_URL` in `index.html` holds a Google Form pre-filled link with the placeholders
`VERSION`, `MODE`, `ROUND` and `SETTINGS`; the page swaps in the real values when Feedback is clicked.

## Feedback loop
A daily scheduled Claude task reads new form responses and follows `feedback/TRIAGE.md`.
It fixes clear bugs, turns rule or balance ideas into questions, logs every response in
`feedback/LOG.md`, and opens a PR. Nothing goes live until Ben merges.

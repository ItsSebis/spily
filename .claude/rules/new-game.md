---
paths:
  - "games/**"
---

# Pre-ship checklist

Before writing a `SHIPPED` marker into a game directory, confirm all of the following:

- [ ] Ending and share card were built and playtested *before* the middle was polished
- [ ] Playwright smoke test exists and passes: load → complete the core loop → assert the ending renders
- [ ] Played end-to-end by the `playtester` subagent, and by at least one human who isn't the author
- [ ] Every data claim run through the `source-verifier` subagent (Tier 1+ games only)
- [ ] No `localStorage`/`sessionStorage`/`indexedDB`/cookies anywhere in the game directory
- [ ] No build step — the game runs from static files exactly as committed
- [ ] Dependencies pinned, no version ranges
- [ ] `wrangler.jsonc` deploys independently of every other game
- [ ] `.assetsignore` is present, and `curl` on the deployed `test.spec.ts` returns 404 — `assets.directory` is the game directory itself, so without it the smoke test ships publicly and gives away the game's solution
- [ ] Deployed URL without a trailing slash (`/games/<slug>`) 301s to the trailing-slash form — relative asset paths break otherwise
- [ ] OG tags + `og.png` present, and the preview checked in a real chat client or the Facebook Sharing Debugger — tags in the markup are not proof a crawler accepts them
- [ ] `.github/workflows/deploy-<slug>.yml` exists and its `paths` filter names only this game — a shared or overly broad filter would redeploy frozen games
- [ ] Impressum/Datenschutzerklärung reachable from the game's shell
- [ ] Mobile layout checked
- [ ] Only after all of the above: write the `SHIPPED` file and commit. Do not touch the directory again afterward.

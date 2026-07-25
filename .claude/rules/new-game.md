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
- [ ] Impressum/Datenschutzerklärung reachable from the game's shell
- [ ] Mobile layout checked
- [ ] Only after all of the above: write the `SHIPPED` file and commit. Do not touch the directory again afterward.

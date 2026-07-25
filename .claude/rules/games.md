---
paths:
  - "games/**"
---

# Games

- A game directory containing a `SHIPPED` file is frozen. A PreToolUse hook blocks Edit/Write there — do not try to route around it (e.g. deleting `SHIPPED` yourself) without an explicit human instruction to unfreeze.
- Never add a dependency to a shipped game.
- Duplicate code across games rather than extracting a shared component library. The duplication cost is trivial; the coupling cost is what kills this project at game twelve, when a shell refactor means retesting every game you haven't looked at in a year.
- Every game must work with JS only: no build step, no bundler, no transpilation.
- No browser storage APIs: no `localStorage`, `sessionStorage`, `indexedDB`, or cookies.
- A game may never depend on a service that can be down (see the tier table in `docs/pile-handbook.md` §4.2). Tier 0 games have zero runtime dependencies.
- Independent deploy per game — a game's `wrangler.jsonc` and toolchain must not require touching another game.

# The Pile

A neal.fun-style portfolio of browser toys, shipped one at a time. Full spec: `docs/pile-handbook.md`.

## Inviolable constraints

1. **Shipped games are frozen.** A game directory containing a `SHIPPED` file must never be edited — enforced by a PreToolUse hook (`.claude/settings.json`). Unfreezing requires an explicit human instruction to delete the marker first; never do this on your own initiative.
2. **The tier system is load-bearing.** A game may never depend on a service that can be down. Tier 0 (static) is the default; Tier 1 (cached blob) and Tier 2 (stateful) are deliberate exceptions — see `.claude/rules/games.md` and `.claude/rules/data.md`.
3. **No browser storage APIs in games.** No `localStorage`, `sessionStorage`, `indexedDB`, or cookies anywhere under `games/**`. JS-only, no build step.

## Where things live

- `.claude/rules/games.md` — rules for `games/**`: immutability, no shared component library, no browser storage.
- `.claude/rules/data.md` — rules for `data/**` and `poller/**`: the data contract, staleness handling.
- `.claude/rules/new-game.md` — pre-ship checklist for `games/**`.
- `.claude/skills/new-game/` — scaffolds a new game from `template/`. Invoke with `/new-game <slug>`.
- `.claude/agents/playtester.md` — plays a game via Chrome, reports UX issues.
- `.claude/agents/source-verifier.md` — verifies data claims against primary sources.
- `.mcp.json` — Coolify + Cloudflare MCP servers.
- `docs/pile-handbook.md` — the full spec: hosting split, roadmap, data contract, ops/legal checklist.
- `docs/deploy.md` — the deploy runbook: routes, the `--env production` guard rail, Coolify steps.

## Working habits

- Plan mode first on any new game; break it into its escalation ladder as content before writing code.
- One git worktree per game in flight.
- Every game needs a Playwright smoke test before it ships.

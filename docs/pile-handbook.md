# The Pile — Project Handbook

A neal.fun-style portfolio of browser toys, shipped one at a time, built with Claude Code.

---

## 0. Verdict up front

| Question | Answer |
|---|---|
| Is Coolify any good for this? | Yes — for the **stateful tier**. Not for absorbing viral static traffic. |
| Where do the games live? | Cloudflare **Workers with static assets** (free, unlimited scale, zero ops). |
| Where does Coolify earn its keep? | Postgres, cron pollers, the LLM proxy, WebSocket services, EU data residency. |
| Biggest architectural rule | Shipped games are **frozen**. No shared component library. Copy-paste over abstraction. |
| Realistic cadence | 6–8 weeks per game alongside a day job → 12 games ≈ 18 months. |

---

## 1. Hosting

### 1.1 Why not "just put it all on Coolify"

Coolify is a good piece of software and it's in a good state: v4.0 landed in May 2026 with multi-server orchestration and a first-party MCP server, it's free and open source, and on a Hetzner CCX13 (~€6/mo, 4 vCPU / 8 GB) it will happily run everything you're planning at normal traffic.

The problem is that "normal traffic" is not the traffic that matters. This genre is bimodal: a game does nothing for weeks, then does ten million page views in four days. For scale, Spend Bill Gates' Money has done 80M+ views; The Deep Sea 10M+. A single VPS behind Traefik does not survive that — and it fails on the one day that determines whether the project compounds or dies.

There's a second, subtler reason. The whole point of the Tier 0 design (see §4) is that a shipped game **cannot break**. A game that depends on your VPS being up, your Docker daemon being healthy, and your Traefik cert renewal having worked is not "cannot break" — it's just "hasn't broken yet." Three years from now you want game #2 still serving without you having touched it.

### 1.2 The split

```
Cloudflare Workers (static assets)     Coolify on your VPS
├── /                index page        ├── Postgres (votes, predictions)
├── /games/*         all game HTML/JS  ├── Cron pollers → push JSON to R2/KV
└── /data/*.json     cached data blobs └── LLM proxy (Frankenlaw), rate-limited
                                       └── WebSocket service (if you build a
                                           collective game later)
```

Static traffic never touches your box. The API surface Coolify exposes is small, cacheable, and only reached by Tier 1/2 games — and even those degrade gracefully when it's down.

**If you'd rather run one system**, the fallback is: everything on Coolify, with Cloudflare's free plan in front (orange cloud + a Cache Everything rule on `/games/*` and `/data/*`). Origin serves only cache misses. This works. It's just one more thing that can be misconfigured on the day you can least afford it.

### 1.3 Coolify hygiene

- Don't expose the Coolify dashboard publicly. Cloudflare Tunnel or Tailscale only.
- Coolify has a CVE on record (CVE-2026-31431) and is actively maintained — treat updates as routine, not optional.
- Scope API tokens narrowly, especially the one you hand to an MCP server (§2.2).
- Keep automated Postgres backups on. Coolify does this; verify a restore once, before you need it.

### 1.4 Cost

| Item | Monthly |
|---|---|
| Hetzner VPS (Coolify) | ~€6 |
| Cloudflare Workers static assets | €0 |
| Domain | ~€1 |
| Cookieless analytics (Plausible self-hosted on the same box) | €0 |
| **Total at 10M views** | **~€7** |

---

## 2. Claude Code setup

### 2.1 Plugins

The official Anthropic marketplace (`claude-plugins-official`) is available by default. Run `/plugin` → **Discover**, or install directly:

```
/plugin install typescript-lsp@claude-plugins-official
/plugin install security-guidance@claude-plugins-official
/plugin install github@claude-plugins-official
/plugin install commit-commands@claude-plugins-official
/plugin install pr-review-toolkit@claude-plugins-official
```

- **typescript-lsp** — needs the `typescript-language-server` binary on PATH. This is the highest-value install: Claude gets automatic type diagnostics after every edit and catches its own errors in the same turn, rather than after you run a build.
- **security-guidance** — reviews each change for common vulnerabilities. Worth it once you have an LLM proxy and a public API.
- **commit-commands / pr-review-toolkit** — git workflow and review agents.
- **php-lsp** (needs `intelephense`) if you end up doing any Laravel work in the same setup.
- **plugin-dev** — only if you decide to package your own scaffolding as a plugin later (§2.4 covers the lighter alternative).

Community marketplace, added manually:

```
/plugin marketplace add anthropics/claude-plugins-community
/plugin install <name>@claude-community
```

Check the **Context cost** figure in a plugin's detail pane before installing. Every plugin costs tokens on every turn.

### 2.2 MCP servers

Add these at **project scope** so they live in a committed `.mcp.json`:

```json
{
  "mcpServers": {
    "coolify": {
      "type": "http",
      "url": "https://coolify.yourdomain.de/mcp",
      "headers": { "Authorization": "Bearer ${COOLIFY_TOKEN}" }
    },
    "cloudflare-bindings": {
      "command": "npx",
      "args": ["mcp-remote", "https://bindings.mcp.cloudflare.com/mcp"]
    },
    "cloudflare-observability": {
      "command": "npx",
      "args": ["mcp-remote", "https://observability.mcp.cloudflare.com/mcp"]
    }
  }
}
```

`.mcp.json` supports environment variable expansion, so `COOLIFY_TOKEN` stays out of the repo.

**Coolify** ships a first-party MCP endpoint that is currently **read-only** (write operations are planned). Enable API access on your instance first. Read-only is the right default — it lets Claude answer "what's deployed, what's the current env, why is this service unhealthy" without being able to break production. Community implementations (e.g. `@fndchagas/coolify-mcp`, ~40 tools) add deploy/restart/env-var writes; if you add one, give it its own narrowly-scoped token and keep it out of any autonomous session.

**Cloudflare** runs a catalog of managed remote MCP servers with OAuth. The two worth having are **bindings** (create/read KV, R2, D1 while building) and **observability** (query Workers logs when something breaks). There's also a newer **Cloudflare API MCP** that exposes all 2,500+ endpoints through just `search()` and `execute()` using a Code Mode pattern — roughly 1,000 tokens regardless of endpoint count, which is dramatically cheaper than loading individual tool definitions. Prefer it if you find yourself wanting broad API access.

**Chrome** (`/chrome`, browser extension) is the one that matters most for this project specifically. These are games. Claude needs to actually play them — click through the escalation ladder, check the share card renders, verify mobile layout — not just reason about the code. Set this up before game #1, not after game #3.

Watch context cost here too. MCP tool definitions load into every turn; enable **MCP tool search** so tools are deferred until needed.

### 2.3 The config files that do the real work

This is where the architecture from §4 gets enforced automatically rather than by your memory.

**`CLAUDE.md`** (root) — navigation only, kept short. Points at rules, states the three inviolable constraints, describes the tier system in five lines. Long CLAUDE.md files get ignored; move detail into skills.

**`.claude/rules/`** — path-scoped rules. This is the key feature for a repo full of frozen games:

- `rules/games.md`, scoped to `games/**`: never add a dependency to a shipped game; never edit a directory containing a `SHIPPED` marker; duplicate code rather than extracting shared components; every game must work with JS-only, no build step, no browser storage APIs.
- `rules/data.md`, scoped to `data/**` and the poller: the data contract (§4.3), never overwrite good data with a failed fetch, always stamp `generated_at`.
- `rules/new-game.md`: the checklist every new game must satisfy before it can ship.

**`.claude/skills/`** — two to start:

- `new-game/` — scaffolds a game directory from the template: index.html, the shell include, share-card renderer, Playwright smoke test, `wrangler.jsonc`. Turns "start a new game" into one command instead of twenty minutes of copying.
- `share-card/` — generates the OG image + canvas export for a game's ending. You will write this once and use it twelve times.

**`.claude/agents/`** — subagents keep verbose work out of your main context:

- `playtester` — given a game URL, plays through it via Chrome, reports where it's confusing, boring, or broken, and whether it produced a screenshot-worthy ending.
- `source-verifier` — given a data claim, finds the primary source, checks the figure, and reports the citation. Run this on every number in a Tier 1 game before launch. This is the agent that protects you from the Rent Race failure mode.

**Hooks** — the one that pays for itself immediately is a `PreToolUse` hook on `Edit`/`Write` that **denies any write to a directory containing a `SHIPPED` file** unless you've explicitly unfrozen it. You will, at some point, ask Claude to "just quickly fix the header everywhere." This hook is what stops that from becoming a twelve-game regression. Add a `PostToolUse` formatter hook too.

Hook and skill schemas are detailed and change. Don't copy them from here — ask Claude Code to fetch its own docs and generate them:

> "Read the Claude Code hooks documentation and write me a PreToolUse hook that blocks Edit and Write on any path under games/ where a SHIPPED file exists in that game's directory. Put it in .claude/settings.json."

### 2.4 Working habits that matter for this specific project

- **Plan mode first** on any new game. Let Claude explore the template and propose the mechanic breakdown before it writes anything.
- **One worktree per game.** `git worktree` isolation means game #7's dependencies can't affect game #3's build, and you can have two games in flight without branch-switching.
- **Give Claude something to verify against.** For games this means a Playwright smoke test per game — load, complete the core loop, assert the ending renders. Claude is dramatically better when it can check its own work, and this is also your regression net for a repo you'll rarely revisit.
- **Manage context aggressively.** `/context` to see what's loaded. Delegate research and log-reading to subagents. A game build should not need a 90% full context window.
- **`/usage`** — worth revisiting the subscription-vs-credits question. Sustained weekly sessions for a year is a different pattern from occasional heavy bursts, and the math flips at some point.

---

## 3. Repo scaffold

```
pile/
├── CLAUDE.md
├── .mcp.json
├── .claude/
│   ├── settings.json          # hooks, permissions
│   ├── rules/                 # path-scoped rules
│   ├── skills/                # new-game, share-card
│   └── agents/                # playtester, source-verifier
├── shell/                     # header, back-link, share-card, analytics
├── template/                  # the thing new-game copies
├── games/
│   ├── terms/
│   │   ├── SHIPPED            # marker: frozen, do not edit
│   │   ├── index.html
│   │   ├── wrangler.jsonc
│   │   └── test.spec.ts
│   └── cosmic/
├── data/                      # published JSON blobs
├── poller/                    # cron jobs that write data/
└── index/                     # the pile page itself — the one thing you keep redesigning
```

Independent deploy per game. If game #3's toolchain rots, games #1, #2 and #4 don't rebuild and don't care.

---

## 4. The rules

### 4.1 Immutability

Once a game ships, it is frozen: dependencies pinned, build output committed, `SHIPPED` marker written. It never gets upgraded unless it is actually broken.

You will be tempted to extract a shared `<Button>` after game three. Don't. The duplication cost is trivial; the coupling cost is what kills the project at game twelve, when a shell refactor means retesting eleven games you haven't looked at in a year.

### 4.2 Tiers

| Tier | Depends on | Games |
|---|---|---|
| **0 — pure static** | Nothing. Cannot break. | Terms & Conditions, Name That Baby, Unsubscribe, Autocorrect, Set a Meeting, Cosmic Address, Life in Weeks |
| **1 — static + cached blob** | A JSON file on the same CDN | What Was #1, Spend a Country's Budget, Carbon Wallet |
| **2 — genuinely stateful** | Postgres / LLM proxy | Real or AI, Frankenlaw |

Seven of twelve are Tier 0. Keep it that way. **A game may never depend on a service that can be down.**

### 4.3 The data contract

Every Tier 1 game reads the same shape, so one poller harness serves all of them:

```json
{
  "generated_at": "2026-07-25T04:00:00Z",
  "source": "Eurostat HICP",
  "stale": false,
  "data": { }
}
```

The poller writes the blob **only on a successful fetch**. Never overwrite good data with a failure. The game shows a quiet "Stand: 25. Juli" stamp and, past its staleness tolerance, flips into a labelled historical mode instead of erroring.

One poll per hour globally, regardless of whether ten or two hundred thousand people are playing. Per-user upstream calls during a viral spike is how you get rate-limited off a data source permanently.

---

## 5. Roadmap

Ordered so each launch buys one new piece of reusable infrastructure, and so a heavy build is always followed by a quick win.

### Wave 1 — build the machine (months 1–4)

| # | Game | Tier | New capability |
|---|---|---|---|
| 1 | **Terms & Conditions** | 0 | The shell, the index, share-card rendering, analytics, deploy pipeline, Playwright harness |
| 2 | **Your Cosmic Address** | 0 | Canvas/WebGL + high-res wallpaper export |
| 3 | **Set a Meeting** (PM POV) | 0 | Nothing new — proves you can ship an escalation game cheaply now |

Game #1 is the right opener: no data pipeline, proven mechanic (the Password Game ladder), universally hated ritual, shareable artifact built in. Highest virality-to-effort ratio on the list.

### Wave 2 — data and state (months 5–10)

| # | Game | Tier | New capability |
|---|---|---|---|
| 4 | **What Was #1 When You Were Born** | 1 | The poller, the data contract, staleness handling, licensing discipline |
| 5 | **Name That Baby** | 0 | Quick win between heavy builds |
| 6 | **Real or AI?** ★ | 2 | First database: vote aggregation, "you vs everyone", cached read endpoint |
| 7 | **Unsubscribe** | 0 | Quick win |

#4 teaches you data sourcing on a game where being slightly wrong is harmless. Do that *before* Carbon Wallet, where being wrong is embarrassing. Music clips: use official preview APIs or link out — don't host audio.

#6 is permanently topical and endlessly shareable, but it's the one with real content-sourcing work (a corpus of human/AI pairs across image, text, and voice) and real care needed around image rights and depicting real people. Budget for that, not just the code.

### Wave 3 — the flagship (months 11–16)

| # | Game | Tier | New capability |
|---|---|---|---|
| 8 | **Spend a Country's Budget** | 1 | Larger dataset + tradeoff simulation |
| 9 | **Carbon Wallet** ★ | 1 | Nothing new — the whole cycle goes into craft |
| 10 | **Your Life in Weeks (Live)** | 0 | Quick win |

Carbon Wallet sits at #9 deliberately. It's your favourite and structurally the most ambitious — the branching endings (commission-free world / extinction with thriving biosphere / AI takeover). By the time you build it, the data layer, the share-card renderer, the poller and the playtest loop all exist and are boring. Every hour goes into writing and tuning the endings instead of plumbing. Shipping your best idea first, on immature infrastructure, is how good ideas get wasted.

Note: prior art exists for "life in weeks." Give #10 a twist before building.

### Wave 4 — the harder stuff (months 17+)

| # | Game | Tier | New capability |
|---|---|---|---|
| 11 | **Autocorrect Game** | 0 | Needs a real difficulty model — genuinely hard to make hard |
| 12 | **Frankenlaw** | 2 | LLM proxy, prompt-injection hardening, per-IP cost caps |

Frankenlaw's "give examples and have the system respond how they'd act out" is the most interesting mechanic on your list and the most operationally dangerous: an open LLM endpoint is an open wallet. Hard per-IP rate limits, a cost ceiling that fails closed, cached responses for repeated combinations, and output filtering are prerequisites, not polish.

The Autocorrect Game is deceptively expensive. "Very high rage-bait potential, but needs to be hard" is exactly right, and difficulty tuning is the whole build. Don't schedule it early.

### Held for later

The economic live-feed games — **Dunkelflaute** (ENTSO-E grid data, best launched Nov–Jan), **Nostradamus Inc.** (delayed resolution, year-long retention), **Headline Shock** (news feed → parameterised shocks), **Rent Race** — all still stand. Dunkelflaute is the strongest of them and slots naturally after Wave 2, once the poller exists.

---

## 6. First 30 days, concretely

**Week 1 — foundation, no game yet**

1. Register the domain. Point DNS at Cloudflare.
2. `npm create cloudflare` → a bare Worker with static assets. Deploy a "coming soon" page. Confirm the pipeline works end to end before there's anything at stake.
3. Enable Coolify API access, create a read-only token, add the Coolify MCP to `.mcp.json`.
4. Install the plugins from §2.1. Set up Chrome for Claude Code.
5. Write `CLAUDE.md` and `.claude/rules/games.md`. Have Claude generate the `SHIPPED` hook from its own docs.

**Week 2 — the template**

6. Build `template/`: one HTML file, the shell include, a share-card canvas renderer, one Playwright smoke test, a `wrangler.jsonc`.
7. Write the `new-game` skill that copies it. Test by scaffolding a throwaway game and deleting it.
8. Impressum + Datenschutzerklärung in the shell, so every game inherits them. Plausible or Umami, cookieless, self-hosted on the Coolify box.

**Weeks 3–6 — game #1**

9. Plan mode: break Terms & Conditions into its escalation ladder. Write the clause list *first*, as content, before any code — the jokes are the product.
10. Build the ending and its share card **before** the middle. If the artifact isn't screenshot-worthy, the ladder needs rewriting, and you want to know that in week 3.
11. Playtest with the subagent, then with three humans who aren't you.
12. Ship. Write `SHIPPED`. Do not touch it again.

---

## 7. Ops and legal checklist

- [ ] Impressum (§5 DDG) and Datenschutzerklärung linked from the shell
- [ ] Cookieless, EU-hosted analytics — no consent banner (a banner is a conversion killer on a toy whose growth model is "stranger clicks link, plays 90 seconds, screenshots it")
- [ ] Lawyer review before launch #1, especially if donations or merch follow — I'm not one
- [ ] Every Tier 1 data source cited visibly in-game, with projections labelled as projections
- [ ] Automated Postgres backups verified by an actual test restore
- [ ] Cost ceiling on the LLM proxy that fails closed
- [ ] Per-IP rate limits on every Tier 2 endpoint
- [ ] `_headers` with sane cache-control: long TTL on game assets, short on `/data/*.json`

---

## 8. What to measure

Three numbers per launch. Only three.

- **Shares per 1,000 visitors** — the growth engine. Weak at launch? Fix the *ending*, not the middle.
- **Completion rate** — did they reach the ending you designed? (The Password Game's magic is that people finish it; I'm Not a Robot's is that almost nobody does. Both deliberate.)
- **Back-catalogue clickthrough** — what fraction of new visitors play a second game. This is the pile working, and it's the number that tells you whether the index page is earning its place.

---

## 9. Honest risks

- **Cadence is the hard part, not the code.** Six to eight weeks per game means the failure mode is abandonment at game four, not technical debt. The quick-win games interleaved through the roadmap exist specifically to protect against this.
- **Real or AI and Frankenlaw are content/ops projects wearing game costumes.** Their code is the easy part.
- **Prior art.** Do a search before building each one. "Life in weeks" and budget simulators both have existing implementations.
- **Claude Code will happily refactor across your frozen games** if you let it. The hook is not optional; it's the load-bearing piece of the whole architecture.

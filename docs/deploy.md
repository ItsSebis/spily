# Deploy runbook

Companion to `docs/pile-handbook.md` §1. The handbook says *why* the hosting is
split; this says *what runs where and how it ships*.

## Topology

```
sebis.net                    → Worker "spily-site"  (Custom Domain: index + legal pages)
sebis.net/games/terms        → Worker "terms"       (301 → trailing slash)
sebis.net/games/terms/*      → Worker "terms"
analysis.sebis.net           → Coolify              (Umami, via Traefik)
coolify.sebis.net            → Coolify dashboard    (via Cloudflare Tunnel)
refcoach.sebis.net           → Coolify              (unrelated, pre-existing)
```

The apex is a **Custom Domain**, not a `sebis.net/*` route: Cloudflare creates
the DNS record and certificate itself, so nothing on the VPS is involved. Games
keep normal routes and still win — a route runs *before* the Custom Domain
worker, which sits behind it as the origin. Since each game answers from its own
assets binding, `spily-site` is never reached for a game URL.

No game depends on Coolify. The analytics beacon is fire-and-forget, swallows
its own errors, and no-ops entirely while its website ID is unset — so the box
being down cannot break a Tier 0 game.

### The apex needs a manual A record

Adding the Custom Domain created an **AAAA record only**. The apex therefore
answered nothing over IPv4, which is most visitors — while every other hostname
on the zone (`refcoach`, `coolify`, `analysis`) answers both A and AAAA.

So the apex needs a proxied `A` record for `@` pointing at `192.0.2.0`, the
reserved originless placeholder, alongside the AAAA record the Custom Domain
created. Because the record is proxied the Worker intercepts first and the
address is never contacted.

Worth knowing because the failure looks like a broken deploy and is not one. To
tell the two apart, force the IPv4 edge and keep SNI intact:

```sh
curl -sS -o /dev/null -w "%{http_code}\n" \
  --resolve sebis.net:443:104.21.84.215 https://sebis.net/
```

200 there while plain `curl https://sebis.net/` cannot connect means the Worker
is fine and the problem is purely DNS. Compare `dig +short <host> A` against a
hostname that works.

## Deploying

**Push to `main` is the deploy.** One workflow per deployable unit:

| Workflow | Fires on changes to |
|---|---|
| `.github/workflows/deploy-site.yml` | `spily-site/**` |
| `.github/workflows/deploy-terms.yml` | `games/terms/**` |

Each game workflow runs its Playwright smoke test first and only deploys if it
passes. New games get their workflow from `template/deploy-workflow.yml` via the
`new-game` skill.

There is no shared matrix workflow on purpose. A shared file would have to be
edited for every new game — the coupling `.claude/rules/games.md` warns about —
and the per-game `paths` filter is also what keeps shipped games frozen in
practice: a frozen game's files never change, so its workflow never runs.

### Required secret

`CLOUDFLARE_API_TOKEN` in GitHub → Settings → Secrets and variables → Actions.
Cloudflare token template **"Edit Cloudflare Workers"**, plus **Zone → DNS →
Edit** on `sebis.net` so the Custom Domain can create its record. The account ID
is hardcoded in the workflows; it is not a secret.

### Manual fallback

Still works, and is the escape hatch when CI is broken:

```sh
cd spily-site && npx wrangler deploy
npx wrangler deploy --config games/terms/wrangler.jsonc --env production
```

`--env production` is not optional. Top level in each game's `wrangler.jsonc` is
the dev shape — worker name `<slug>-dev`, empty `GAME_PREFIX`, no routes — so a
bare `wrangler deploy` publishes a throwaway worker instead of overwriting the
live game on its real routes. Add `--dry-run` to validate without publishing.

## Verifying a game deploy

```sh
curl -sS -o /dev/null -w "%{http_code} %{redirect_url}\n" https://sebis.net/games/terms
#   expect: 301 https://sebis.net/games/terms/

curl -sS -o /dev/null -w "%{http_code}\n" https://sebis.net/games/terms/
curl -sS -o /dev/null -w "%{http_code}\n" https://sebis.net/games/terms/og.png
#   expect: 200, 200

curl -sS -o /dev/null -w "%{http_code}\n" https://sebis.net/games/terms/test.spec.ts
#   expect: 404 — the smoke test spells out the whole clause ladder
```

The 404 matters most. `assets.directory` is the game directory itself, so
without `.assetsignore` the Playwright spec ships publicly and gives away the
game. It is asserted in the smoke test too, but check it against the real deploy
on every game.

Link previews need a real client to verify — tags in the markup are not proof a
crawler accepts them. Paste the URL into a chat app or use the Facebook Sharing
Debugger.

## Coolify

**The Coolify MCP server in `.mcp.json` is read-only.** All ten tools are
`get_*` / `list_*` — no create, deploy, or env-write — so the steps below are
dashboard work. That is the documented upstream state (handbook §2.2), not a
token scope problem.

Today Coolify owes The Pile exactly one thing: **cookieless analytics**.
Postgres, the pollers and the LLM proxy belong to Wave 2+ games that do not
exist yet — do not provision them now.

### Umami

Chosen over Plausible CE because Plausible needs Postgres *and* ClickHouse,
which is a lot of resident memory for one Tier 0 game's pageview counter. Umami
needs Postgres alone and is equally cookieless — no consent banner either way.

Hostname is **`analysis.sebis.net`** (not `analytics` — easy to mistype, and
the wrong one silently produces a Traefik 404 that looks like a broken config).

Routing goes **through Traefik**, like `refcoach.sebis.net` does. Do not publish
the app port to the host: Traefik terminates TLS and routes by `Host` header, and
a published port is reachable around Cloudflare entirely.

Coolify side, already done and worth not "fixing":

- The service application's domain is `https://analysis.sebis.net:3000`. The
  `:3000` is Coolify's syntax for *which container port to route to*, not a
  public port. Umami listens on 3000 internally and must keep doing so — this
  field is correct as-is.
- Coolify writes the Traefik labels from that field. Verify with the `Host`
  header probe below; 302 means this half is fine.

Remaining setup:

1. Cloudflare Tunnel: the public hostname for `analysis.sebis.net` must point at
   **`http://localhost:80`** (Traefik), never at `localhost:3000`. Traefik picks
   the container from the `Host` header, which cloudflared preserves. Pointing a
   tunnel at the app port skips Traefik, and a missing ingress rule for the
   hostname surfaces as a Cloudflare 502.
2. Remove the published host port 3000 once Traefik serves it.
3. Log in and **change the default `admin` / `umami` password immediately**.
4. Settings → Websites → add `sebis.net`, copy the website ID.
5. Paste it into `PILE_ANALYTICS_WEBSITE_ID` in `analytics.js` — in `shell/`,
   `template/` **and** `games/terms/`. The shell is copied, not shared
   (`.claude/rules/games.md`), so all three need it.

Until step 5 the beacon returns immediately and sends nothing. That is
deliberate: better to count nothing than to fire a request at a half-configured
endpoint on every pageview.

Expect adblockers to eat a chunk of these beacons. Fine for the three numbers in
handbook §8 — they are ratios, not absolute counts.

### Debugging a hostname that will not route

Split the problem in two. Ask Traefik directly first, bypassing DNS, Cloudflare
and the tunnel — and check the spelling of the hostname before anything else,
since a typo produces the same 404 as a genuine misconfiguration:

```sh
curl -sS -o /dev/null -w "%{http_code}\n" \
  -H "Host: analysis.sebis.net" http://193.187.255.145/
```

- **404** → Traefik has no router for that host. Either the name is misspelled,
  or the domain is not set on the Coolify resource, or it was set without a
  redeploy. Coolify's problem; DNS and the tunnel are not involved.
- **200/302** → the Coolify half is fine. Anything still broken on the public
  hostname is DNS, the tunnel, or Access.

Then the public hostname:

```sh
curl -sS -o /dev/null -w "%{http_code}\n" https://analysis.sebis.net/
```

- **502**, while the `Host` probe gives 302 → Cloudflare cannot get a usable
  response from the origin. Usually the tunnel has no ingress rule for the
  hostname, or its service URL points at an app port instead of Traefik on :80.
- **404** here but 302 on the probe → traffic is reaching a different origin than
  Traefik.

## Hygiene

- **Ports 3000 and 8000 are open on the public IP.** That bypasses Cloudflare
  entirely — and in particular, any Access policy on `coolify.sebis.net` is
  worthless while the dashboard also answers on `<ip>:8000`. Close both at the
  firewall and let Traefik be the only public listener.
- **The Coolify dashboard needs Cloudflare Access.** The tunnel hides the origin
  but does not authenticate; `coolify.sebis.net` serves a login page to anyone.
  Add a Zero Trust self-hosted app with an `Allow` policy on your own email.
  Coolify has a CVE on record (handbook §1.3), so its own login should not be
  the only gate.
  **Add a second app for `coolify.sebis.net/api` and `/mcp` with a `Bypass`
  policy** — those are token-authenticated, and the more specific app wins.
  Without it, Access breaks the Coolify MCP server in `.mcp.json`.
- **The server has logged four unreachable events** (`unreachable_count: 4`).
  Harmless while nothing depends on it; check before the first Tier 2 game.

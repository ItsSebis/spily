---
name: new-game
description: Scaffold a new game directory from template/, following the repo layout in docs/pile-handbook.md §3. Use when starting work on a new game from the roadmap.
argument-hint: [game-slug]
disable-model-invocation: true
allowed-tools: Bash(cp -r template/. games/*), Bash(mkdir -p games/*), Bash(ls -a template), Bash(mv games/*), Bash(node tools/make-og-image.mjs *)
---

# New game: $ARGUMENTS

## Template check
!`test -d template && echo "template/ found" || echo "template/ MISSING — build it first per docs/pile-handbook.md Week 2 before this skill can scaffold anything"`

## Current games
!`ls games/ 2>/dev/null || echo "(no games/ directory yet)"`

## Steps

1. If the template check above reports `template/ MISSING`, stop and tell the user `template/` needs to be built first (handbook §6, Week 2) — do not fabricate a template structure.
2. Confirm `$ARGUMENTS` is a lowercase, hyphenated slug not already present in `games/`.
3. Copy `template/` to `games/$ARGUMENTS/` with `cp -r template/. games/$ARGUMENTS/`. Use that exact form: `cp -r template/* …` silently drops the dotfiles `.assetsignore` and `favicon.svg`. `.assetsignore` is what keeps `test.spec.ts` — which spells out the game's whole solution — from being served publicly, so a game missing it ships spoiled.
4. Move the workflow template out of the game directory into place:
   `mv games/$ARGUMENTS/deploy-workflow.yml .github/workflows/deploy-$ARGUMENTS.yml`
   Then replace every `GAME_SLUG` in that file with `$ARGUMENTS`. Without this the game has no auto-deploy and nobody notices until ship day.
5. In `games/$ARGUMENTS/wrangler.jsonc`, replace every `GAME_SLUG` with `$ARGUMENTS`. That yields a dev name of `$ARGUMENTS-dev` at the top level and the real `$ARGUMENTS` under `env.production` — the split is deliberate, so a bare `wrangler deploy` cannot overwrite the live game. `GAME_PREFIX` stays empty at the top level (local dev and Playwright serve the game at `/`) and is `/games/$ARGUMENTS` in production, where `worker.js` strips it so assets matched 1:1 by pathname still resolve.
6. In `games/$ARGUMENTS/index.html` and `games/$ARGUMENTS/test.spec.ts`, replace every `GAME_SLUG` with `$ARGUMENTS` and the `GAME_TITLE` / `GAME_DESCRIPTION` placeholders with the game's working title and one-line description. Ask the user for those two rather than inventing them. The OG tags matter: a shared link with no preview gets no clicks, and that is the entire growth model.
7. Generate the OG image so the new `og.png` test passes:
   `node tools/make-og-image.mjs games/$ARGUMENTS "<title>" "<short result line>"`
   It renders through the game's own `share-card.js`, so the preview and the downloadable card cannot drift apart. Commit the PNG — that is deliberate committed build output (handbook §4.1), not a build step.
8. Confirm the game's tier (0/1/2, per handbook §4.2) with the user.
9. Do **not** create a `SHIPPED` file — that only happens at the end of the `.claude/rules/new-game.md` checklist.
10. Report the new directory path and remind the user: plan mode first, then break the game into its escalation ladder / core loop as content before writing code.

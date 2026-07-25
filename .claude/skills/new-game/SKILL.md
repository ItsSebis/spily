---
name: new-game
description: Scaffold a new game directory from template/, following the repo layout in docs/pile-handbook.md §3. Use when starting work on a new game from the roadmap.
argument-hint: [game-slug]
disable-model-invocation: true
allowed-tools: Bash(cp -r template *), Bash(mkdir -p games/*), Bash(ls template)
---

# New game: $ARGUMENTS

## Template check
!`test -d template && echo "template/ found" || echo "template/ MISSING — build it first per docs/pile-handbook.md Week 2 before this skill can scaffold anything"`

## Current games
!`ls games/ 2>/dev/null || echo "(no games/ directory yet)"`

## Steps

1. If the template check above reports `template/ MISSING`, stop and tell the user `template/` needs to be built first (handbook §6, Week 2) — do not fabricate a template structure.
2. Confirm `$ARGUMENTS` is a lowercase, hyphenated slug not already present in `games/`.
3. Copy `template/` to `games/$ARGUMENTS/`, preserving its structure (index.html, shell include, share-card renderer, Playwright smoke test, `wrangler.jsonc`).
4. In `games/$ARGUMENTS/wrangler.jsonc`, set the project name and route to `$ARGUMENTS`.
5. In `games/$ARGUMENTS/index.html`, replace template title/meta placeholders with the game's working title and one-line description. Ask the user for these rather than inventing them.
6. Confirm the game's tier (0/1/2, per handbook §4.2) with the user.
7. Do **not** create a `SHIPPED` file — that only happens at the end of the `.claude/rules/new-game.md` checklist.
8. Report the new directory path and remind the user: plan mode first, then break the game into its escalation ladder / core loop as content before writing code.

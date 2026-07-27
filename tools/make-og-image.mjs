// Renders a game's og.png from its own share-card.js, once, so the result can
// be committed. Deliberately NOT a build step: games are frozen after shipping
// and must run from static files exactly as committed (.claude/rules/games.md),
// so the PNG is an artifact in the repo, not something generated at deploy or
// request time. Handbook §4.1 allows committed build output.
//
// Usage: node tools/make-og-image.mjs games/terms "Terms & Conditions" "Ein Häkchen. Vierzehn Klauseln."
//
// Reuses renderShareCard() from the game's share-card.js so the OG image and
// the downloadable share card cannot drift apart.

import { chromium } from "@playwright/test";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const [gameDir, title, resultText] = process.argv.slice(2);

if (!gameDir || !title) {
  console.error(
    'Usage: node tools/make-og-image.mjs <game-dir> <title> [result-text]\n' +
      'e.g.  node tools/make-og-image.mjs games/terms "Terms & Conditions" "Zugestimmt."',
  );
  process.exit(1);
}

// Games carry their own copy of share-card.js. The site directory does not, so
// SHARE_CARD_DIR lets it borrow the canonical one from shell/.
const shareCardDir = process.env.SHARE_CARD_DIR || gameDir;

const shareCardSource = await readFile(
  resolve(shareCardDir, "share-card.js"),
  "utf8",
);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });

await page.setContent("<canvas id='c'></canvas>");
await page.addScriptTag({ content: shareCardSource });

const dataUrl = await page.evaluate(
  ({ title, resultText }) => {
    const canvas = document.getElementById("c");
    // eslint-disable-next-line no-undef
    renderShareCard(canvas, { title, resultText });
    return canvas.toDataURL("image/png");
  },
  { title, resultText: resultText || "" },
);

await browser.close();

const outPath = resolve(gameDir, "og.png");
await writeFile(outPath, Buffer.from(dataUrl.split(",")[1], "base64"));

console.log(`wrote ${outPath}`);

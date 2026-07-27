import { test, expect, type Locator } from "@playwright/test";

function letterSum(name: string): number {
  const letters = name.toLowerCase().replace(/[^a-z]/g, "");
  let sum = 0;
  for (const ch of letters) sum += ch.charCodeAt(0) - 96;
  return sum;
}

function isPrime(n: number): boolean {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// Mirrors terms.js's toRoman() — clause 4's answer is deliberately not
// rendered anywhere in the DOM (only a worked example with a different day
// is), so a solver — human or test — has to compute it independently.
function toRoman(num: number): string {
  const map: [number, string][] = [
    [1000, "M"],
    [900, "CM"],
    [500, "D"],
    [400, "CD"],
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];
  let out = "";
  for (const [value, symbol] of map) {
    while (num >= value) {
      out += symbol;
      num -= value;
    }
  }
  return out;
}

// Clause 14 requires a 3-word name whose word order is unchanged on reversal,
// i.e. the outer word repeated twice (word0 === word2). That doubles the
// outer word's letter-sum contribution, so it can never shift the *parity*
// of the total — only the single unpaired middle word can. So: embed the
// Roman numeral (clause 4) inside the outer, paired word, and search over a
// short, freely-chosen middle filler word for one that makes the whole
// name's letter-sum (clause 7) prime.
function findWinningName(todayRoman: string): string {
  const outer = "Anderson" + todayRoman;
  const candidates: string[] = [];
  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  for (const a of alphabet) candidates.push(a);
  for (const a of alphabet) {
    for (const b of alphabet) candidates.push(a + b);
  }
  for (const middle of candidates) {
    const name = outer + " " + middle + " " + outer;
    if (isPrime(letterSum(name))) return name;
  }
  throw new Error("no winning middle word found — should not happen");
}

// Clause 10 requires the witness's name to share zero letters with the
// player's own name — find two letters the name doesn't use.
function findDisjointWitnessName(name: string): string {
  const used = new Set(name.toLowerCase().replace(/[^a-z]/g, ""));
  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  const free = [...alphabet].filter((c) => !used.has(c));
  if (free.length < 2) {
    throw new Error("not enough free letters — should not happen");
  }
  return free[0].toUpperCase() + free[1];
}

test("plays the full clause ladder and renders the ending contract", async ({
  page,
}) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (err) => pageErrors.push(err.message));

  await page.goto("/");

  await expect(page.locator(".pile-header a")).toHaveText(/The Pile/);
  await expect(page.locator("h1")).toHaveText(/Terms/);

  const todayRoman = toRoman(new Date().getDate());
  const finalName = findWinningName(todayRoman);

  // Typing a name that already satisfies clauses 1, 2, 3, 4, 6, 7 and 14
  // lets the ladder cascade on its own; only the interactive clauses (5, 8,
  // 9, 10, 11, 12, 13) need real UI interaction below.
  await page.fill("#full-name", finalName);

  await expect(page.locator("#clause-5")).toBeVisible();

  // Clause 5 is now a 4-page appendix: scroll each page to the bottom and
  // advance, except the last, which sets scrolledToBottom directly.
  const scrollBox = page.locator("#scroll-box");
  for (let i = 0; i < 4; i++) {
    await scrollBox.evaluate((el) => {
      el.scrollTop = el.scrollHeight;
      el.dispatchEvent(new Event("scroll"));
    });
    if (i < 3) {
      await page.locator("#next-page-button").click();
    }
  }
  await page.locator("#read-47-checkbox").check();

  await expect(page.locator("#clause-7")).toHaveClass(/satisfied/);
  await expect(page.locator("#clause-8")).toBeVisible();

  const notARobot = page.locator("#not-a-robot-button");
  await notARobot.click();
  await notARobot.click();
  await notARobot.click();

  await expect(page.locator("#clause-9")).toBeVisible();
  await expect(page.locator("#clause-10")).toBeVisible();

  await page.fill("#witness-name", findDisjointWitnessName(finalName));

  await expect(page.locator("#clause-11")).toBeVisible();

  // The pad is rotated via CSS, so its axis-aligned bounding box corners
  // fall outside the actual rotated rectangle — aim near the
  // (rotation-invariant) center instead. The path below covers enough
  // distance and reverses direction once, satisfying the "more than a
  // single flick" requirement.
  const signaturePad: Locator = page.locator("#signature-pad");
  await signaturePad.scrollIntoViewIfNeeded();
  const box = (await signaturePad.boundingBox())!;
  const centerX = box.x + box.width / 2;
  const centerY = box.y + box.height / 2;
  await page.mouse.move(centerX - 40, centerY);
  await page.mouse.down();
  await page.mouse.move(centerX + 40, centerY);
  await page.mouse.move(centerX - 10, centerY - 15);
  await page.mouse.up();

  await expect(page.locator("#clause-12")).toBeVisible();

  const disputeToggle = page.locator("#dispute-toggle");
  await disputeToggle.check();
  await page.fill("#dispute-justification", "Wegen § 4.2b.");
  await disputeToggle.uncheck();

  await expect(page.locator("#clause-13")).toBeVisible();

  await page.evaluate(() => {
    const el = document.getElementById("hidden-clause-text")!;
    const range = document.createRange();
    range.selectNodeContents(el);
    const selection = window.getSelection()!;
    selection.removeAllRanges();
    selection.addRange(range);
    document.dispatchEvent(new Event("selectionchange"));
  });
  await page.locator("#clause-13-checkbox").check();

  await expect(page.locator("#clause-14")).toHaveClass(/satisfied/);

  await page.locator("#accept-checkbox").check();

  const shareButton = page.locator("#share-button");
  await expect(shareButton).toBeEnabled();
  await expect(page.locator("#contract-section")).toBeVisible();

  await shareButton.click();
  await expect(page.locator("#share-card")).toBeVisible();

  await expect(page.locator('.pile-footer a[href="/impressum"]')).toBeVisible();
  await expect(
    page.locator('.pile-footer a[href="/datenschutz"]'),
  ).toBeVisible();

  expect(pageErrors).toEqual([]);
});

test("mobile viewport renders without horizontal overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/");
  const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
  const viewportWidth = await page.evaluate(() => window.innerWidth);
  expect(bodyWidth).toBeLessThanOrEqual(viewportWidth);
});

// A shared link that renders as a bare URL gets no clicks, and the whole growth
// model is strangers clicking shared links — so this is a shipping requirement,
// not a nice-to-have. og:image has to be absolute; crawlers do not resolve
// relative paths.
test("has the share metadata a link preview needs", async ({ page }) => {
  await page.goto("/");

  const content = async (selector: string) =>
    await page.locator(selector).getAttribute("content");

  expect(await content('meta[property="og:title"]')).toBeTruthy();
  expect(await content('meta[property="og:description"]')).toBeTruthy();
  expect(await content('meta[name="twitter:card"]')).toBe(
    "summary_large_image",
  );

  const image = await content('meta[property="og:image"]');
  expect(image).toBe("https://sebis.net/games/terms/og.png");

  const canonical = await page
    .locator('link[rel="canonical"]')
    .getAttribute("href");
  expect(canonical).toBe("https://sebis.net/games/terms/");

  // The image itself must actually exist and be served.
  const response = await page.request.get("/og.png");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("image/png");
});

// Filenames here are unversioned and there is no build step to hash them, so
// "immutable" would leave the edge serving old bytes after a deploy — which
// once silently served a stale analytics.js for a year's worth of TTL, and
// would make an emergency fix to a shipped game undeliverable.
test("does not cache unversioned assets as immutable", async ({ page }) => {
  for (const path of ["/terms.js", "/terms.css", "/analytics.js"]) {
    const response = await page.request.get(path);
    expect(response.status()).toBe(200);
    const cacheControl = response.headers()["cache-control"] ?? "";
    expect(cacheControl, `${path} must not be immutable`).not.toContain(
      "immutable",
    );
    expect(cacheControl, `${path} must be revalidated`).toContain(
      "must-revalidate",
    );
  }
});

// assets.directory is the game directory itself, so anything not excluded by
// .assetsignore ships publicly. test.spec.ts spells out the entire clause
// ladder — serving it would hand over the solution.
test("does not serve its own source or config", async ({ page }) => {
  for (const path of [
    "/test.spec.ts",
    "/wrangler.jsonc",
    "/worker.js",
    "/.assetsignore",
  ]) {
    const response = await page.request.get(path);
    expect(response.status(), `${path} must not be public`).toBe(404);
  }
});

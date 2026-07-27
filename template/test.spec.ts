import { test, expect } from "@playwright/test";

test("shell renders and share flow works", async ({ page }) => {
  // Uncaught exceptions only — a failed request to the placeholder analytics
  // host is expected (analytics.js swallows it) and shows up as a benign
  // browser-logged console error, not a page error.
  const pageErrors: string[] = [];
  page.on("pageerror", (err) => pageErrors.push(err.message));

  await page.goto("/");

  await expect(page.locator(".pile-header a")).toHaveText(/The Pile/);
  await expect(page.locator(".pile-header a")).toHaveAttribute("href", "/");

  await expect(page.locator("h1")).toBeVisible();

  const shareButton = page.locator("#share-button");
  await expect(shareButton).toBeVisible();
  await shareButton.click();
  await expect(page.locator("#share-card")).toBeVisible();

  await expect(page.locator('.pile-footer a[href="/impressum"]')).toBeVisible();
  await expect(
    page.locator('.pile-footer a[href="/datenschutz"]'),
  ).toBeVisible();

  // TODO (per game): play through the actual core loop here and assert the
  // real ending renders, per .claude/rules/new-game.md.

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
// relative paths. Keep this test; do not weaken it per game.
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
  expect(image).toBe("https://sebis.net/games/GAME_SLUG/og.png");

  const canonical = await page
    .locator('link[rel="canonical"]')
    .getAttribute("href");
  expect(canonical).toBe("https://sebis.net/games/GAME_SLUG/");

  // The image itself must actually exist and be served. Generate it with:
  //   node tools/make-og-image.mjs games/GAME_SLUG "GAME_TITLE" "result text"
  const response = await page.request.get("/og.png");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("image/png");
});

// Filenames here are unversioned and there is no build step to hash them, so
// "immutable" would leave the edge serving old bytes after a deploy — which
// once silently served a stale analytics.js for a year's worth of TTL, and
// would make an emergency fix to a shipped game undeliverable.
test("does not cache unversioned assets as immutable", async ({ page }) => {
  for (const path of ["/analytics.js", "/shell.css"]) {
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
// .assetsignore ships publicly — including this file, which spells out the
// game's solution. Never delete this test.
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

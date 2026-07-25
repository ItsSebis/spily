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

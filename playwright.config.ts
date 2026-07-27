import { defineConfig } from "@playwright/test";

const gameDir = process.env.GAME_DIR;
if (!gameDir) {
  throw new Error(
    "GAME_DIR env var is required, e.g. GAME_DIR=games/terms-and-conditions npx playwright test",
  );
}

const port = 8788;

export default defineConfig({
  testDir: gameDir,
  use: {
    baseURL: `http://localhost:${port}`,
  },
  webServer: {
    command: `npx wrangler dev --config ${gameDir}/wrangler.jsonc --port ${port}`,
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env.CI,
    // A cold CI runner has to fetch the workerd binary before `wrangler dev`
    // can listen, which does not fit in Playwright's 60s default. Locally this
    // takes ~13s, so the extra headroom costs nothing when it is not needed.
    timeout: 180_000,
    // Without these, a startup failure surfaces only as "Timed out waiting
    // 60000ms" with wrangler's actual error thrown away.
    stdout: "pipe",
    stderr: "pipe",
  },
});

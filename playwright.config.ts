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
  },
});

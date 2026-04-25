import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: "http://localhost:1234",
    headless: true,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    viewport: { width: 1440, height: 1200 },
  },
  webServer: {
    command: "bun run setup:api && bun run dev:full",
    url: "http://localhost:1234",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});

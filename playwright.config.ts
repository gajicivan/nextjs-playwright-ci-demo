import { defineConfig, devices } from "@playwright/test";

const PORT = 3000;

// When BASE_URL is set (e.g. a live Vercel deployment) we test that URL and do
// NOT start a local server. Otherwise we run against a local Next.js server.
const liveURL = process.env.BASE_URL;
const baseURL = liveURL ?? `http://localhost:${PORT}`;

// In CI we test the production build (`next start`); locally we use `next dev`
// and reuse an already-running server if you have one open.
const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 1 : undefined,
  reporter: isCI ? [["html", { open: "never" }], ["list"]] : "list",

  use: {
    baseURL,
    trace: "on-first-retry",
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],

  // No local server when testing a live deployment.
  webServer: liveURL
    ? undefined
    : {
        command: isCI ? "npm run start" : "npm run dev",
        url: baseURL,
        reuseExistingServer: !isCI,
        timeout: 120_000,
      },
});

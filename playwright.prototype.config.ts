import { defineConfig } from "@playwright/test";

const port = process.env.PORT ?? "3000";
const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? `http://localhost:${port}`;

function assertLoopbackUrl(name: string, value: string | undefined) {
  let parsed: URL;
  try {
    if (!value) throw new Error("missing URL");
    parsed = new URL(value);
  } catch {
    throw new Error(`${name} must be set to a loopback URL before running prototype auth E2E.`);
  }

  const loopbackHosts = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);
  if (parsed.protocol !== "http:" || !loopbackHosts.has(parsed.hostname)) {
    throw new Error(`${name} must use HTTP on a loopback host before running prototype auth E2E.`);
  }
}

assertLoopbackUrl("PLAYWRIGHT_BASE_URL", baseURL);
assertLoopbackUrl("MAILPIT_URL", process.env.MAILPIT_URL ?? "http://127.0.0.1:54324");

/** Isolated browser regression coverage for the local, data-only /prototype route. */
export default defineConfig({
  testDir: "./e2e",
  testMatch: "prototype.spec.ts",
  timeout: 30_000,
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: "list",
  use: {
    baseURL,
    browserName: "chromium",
    channel: "chrome",
    locale: "th-TH",
    timezoneId: "Asia/Bangkok",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "prototype-390", use: { viewport: { width: 390, height: 844 } } },
    { name: "prototype-768", use: { viewport: { width: 768, height: 1024 } } },
    { name: "prototype-1440", use: { viewport: { width: 1440, height: 1000 } } },
  ],
  webServer: {
    command: `pnpm dev -p ${port}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});

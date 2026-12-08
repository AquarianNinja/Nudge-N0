import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests/e2e",
  globalTeardown: "./tests/e2e/teardown.ts",
  workers: 1,
  retries: 0,
  reporter: "dot",
  timeout: 30_000,
});

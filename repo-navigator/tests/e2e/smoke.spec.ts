import { expect, test } from "./fixtures.js";

test("extension loads, worker answers PING, content script runs on a fixture page", async ({
  env,
  page,
}) => {
  await page.goto("https://github.com/octocat/hello-world");
  await expect(page).toHaveTitle("octocat/hello-world");

  await expect(page.locator("html")).toHaveAttribute(
    "data-repo-navigator-content-script",
    "loaded",
    { timeout: 20_000 },
  );

  await page.goto(`chrome-extension://${env.extensionId}/options/options.html`);
  const ping = await page.evaluate(async () => {
    const response = await chrome.runtime.sendMessage({ type: "PING" });
    return response as { ok: boolean; from: string };
  });
  expect(ping).toEqual({ ok: true, from: "service-worker" });
});

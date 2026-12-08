import { expect, test } from "./fixtures";

test("content script requests a repository tree through the worker", async ({ page }) => {
  await page.goto("https://github.com/octocat/hello-world");
  const root = page.locator("html");
  await expect(root).toHaveAttribute("data-repo-navigator-tree", /^ok:\d+$/, { timeout: 20_000 });
  await expect(root).toHaveAttribute("data-repo-navigator-content-script", "loaded");
});

test("worker answers GET_STATUS with the Result envelope", async ({ env }) => {
  const optionsPage = await env.context.newPage();
  await optionsPage.goto(`chrome-extension://${env.extensionId}/options/options.html`);
  const status = await optionsPage.evaluate(() =>
    chrome.runtime.sendMessage({ type: "GET_STATUS" }),
  );
  expect(status.ok).toBe(true);
  expect(status.value).toHaveProperty("tokenConfigured");
  expect(status.value).toHaveProperty("rateLimit");
  await optionsPage.close();
});

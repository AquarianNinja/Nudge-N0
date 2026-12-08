import type { Page } from "@playwright/test";

import { expect, test } from "./fixtures.js";

const BASE = "https://github.com/octocat/hello-world";

const html = (page: Page) => page.locator("html");

async function expectRoute(page: Page, routeKey: string): Promise<void> {
  await expect(html(page)).toHaveAttribute("data-repo-navigator-route", routeKey, {
    timeout: 20_000,
  });
}

async function navigateFixture(page: Page, path: string): Promise<void> {
  await page.evaluate((target) => {
    (window as unknown as { __fixtureNavigate: (href: string) => void }).__fixtureNavigate(target);
  }, path);
}

test("extension reload with the tab open cleans up orphaned UI", async ({ env, page }) => {
  await page.goto(BASE);
  await expect(html(page)).toHaveAttribute("data-repo-navigator-tree", /^ok:/, {
    timeout: 20_000,
  });
  await expectRoute(page, "repo-root:octocat/hello-world");

  const optionsPage = await env.context.newPage();
  await optionsPage.goto(`chrome-extension://${env.extensionId}/options/options.html`);
  await optionsPage.evaluate(() => chrome.runtime.reload()).catch(() => undefined);

  await navigateFixture(page, "/octocat/hello-world/tree/main/src");

  await expect(html(page)).not.toHaveAttribute("data-repo-navigator-route", /.+/, {
    timeout: 20_000,
  });
  await expect(html(page)).not.toHaveAttribute("data-repo-navigator-tree", /.+/);
  await optionsPage.close().catch(() => undefined);
});

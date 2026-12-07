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

test("client-side navigation remounts features per routeKey", async ({ page }) => {
  await page.goto(BASE);
  await expectRoute(page, "repo-root:octocat/hello-world");

  await page.click('a[data-fixture-nav][href="/octocat/hello-world/tree/main/src"]');
  await expectRoute(page, "tree:octocat/hello-world/main/src");
  await expect(page.locator('[data-fixture="page-kind"]')).toHaveText("tree");

  await page.click('a[data-fixture-nav][href="/octocat/hello-world/blob/main/README.md"]');
  await expectRoute(page, "blob:octocat/hello-world/main/README.md");
  await expect(page.locator('[data-fixture="page-kind"]')).toHaveText("blob");

  await expect(html(page)).toHaveAttribute("data-repo-navigator-mounts", "3");
});

test("back and forward remount the previous routes", async ({ page }) => {
  await page.goto(BASE);
  await expectRoute(page, "repo-root:octocat/hello-world");
  await navigateFixture(page, "/octocat/hello-world/tree/main/src");
  await expectRoute(page, "tree:octocat/hello-world/main/src");
  await navigateFixture(page, "/octocat/hello-world/blob/main/README.md");
  await expectRoute(page, "blob:octocat/hello-world/main/README.md");

  await page.goBack();
  await expectRoute(page, "tree:octocat/hello-world/main/src");
  await page.goForward();
  await expectRoute(page, "blob:octocat/hello-world/main/README.md");

  await expect(html(page)).toHaveAttribute("data-repo-navigator-mounts", "5");
});

test("repository to pull request and back remounts both", async ({ page }) => {
  await page.goto(BASE);
  await expectRoute(page, "repo-root:octocat/hello-world");

  await page.click('a[data-fixture-nav][href="/octocat/hello-world/pull/42"]');
  await expectRoute(page, "pull-request:octocat/hello-world/42");

  await page.click('a[data-fixture-nav][href="/octocat/hello-world"]');
  await expectRoute(page, "repo-root:octocat/hello-world");

  await expect(html(page)).toHaveAttribute("data-repo-navigator-mounts", "3");
});

test("50 navigations produce one mount per route and no duplicates", async ({ page }) => {
  await page.goto(BASE);
  await expectRoute(page, "repo-root:octocat/hello-world");
  await expect(html(page)).toHaveAttribute("data-repo-navigator-mounts", "1");

  await page.evaluate(async () => {
    const navigate = (window as unknown as { __fixtureNavigate: (href: string) => void })
      .__fixtureNavigate;
    for (let i = 0; i < 50; i++) {
      navigate(`/octocat/hello-world/tree/main/dir${i}`);
      await new Promise((resolve) => setTimeout(resolve, 150));
    }
  });

  await expectRoute(page, "tree:octocat/hello-world/main/dir49");
  await expect(html(page)).toHaveAttribute("data-repo-navigator-mounts", "51");
  await expect(html(page)).toHaveAttribute("data-repo-navigator-content-script", "loaded");
});

test("startup on an already-open file page mounts once and fetches the tree", async ({ page }) => {
  await page.goto(`${BASE}/blob/main/README.md`);
  await expectRoute(page, "blob:octocat/hello-world/main/README.md");
  await expect(html(page)).toHaveAttribute("data-repo-navigator-mounts", "1");
  await expect(html(page)).toHaveAttribute("data-repo-navigator-tree", /^ok:\d+$/, {
    timeout: 20_000,
  });
});

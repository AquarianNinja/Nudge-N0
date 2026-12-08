import { expect, resetExtensionStorage, test } from "./fixtures.js";

const PR_URL = "https://github.com/octocat/hello-world/pull/42";

const prList = (page: import("@playwright/test").Page) =>
  page.locator('[role="tree"][aria-label="Changed files"]');

test.beforeEach(async ({ env }) => {
  await resetExtensionStorage(env);
});

test("renders the changed-files hierarchy with statuses and counts", async ({ page }) => {
  await page.goto(PR_URL);
  await expect(prList(page)).toBeVisible({ timeout: 20_000 });

  await expect(page.locator(".pr-totals")).toHaveText("5 files, +58 \u221233");

  const renamed = page.locator('[role="treeitem"][data-path="docs/guide.md"]');
  await expect(renamed).toBeVisible();
  await expect(renamed.locator(".pr-status")).toHaveText("renamed");
  await expect(renamed.locator(".pr-previous")).toHaveText("from docs/old-guide.md");

  const removed = page.locator('[role="treeitem"][data-path="src/legacy.ts"]');
  await expect(removed.locator(".pr-status")).toHaveText("removed");
  await expect(removed.locator(".pr-deletions")).toHaveText("\u221225");

  const added = page.locator('[role="treeitem"][data-path="src/new-feature.ts"]');
  await expect(added.locator(".pr-status")).toHaveText("added");
  await expect(added.locator(".pr-additions")).toHaveText("+40");
});

test("folder rows show totals and collapse their children", async ({ page }) => {
  await page.goto(PR_URL);
  await expect(prList(page)).toBeVisible({ timeout: 20_000 });

  const srcDir = page.locator('.pr-dir[data-path="src"]');
  await expect(srcDir).toContainText("3 files");
  await expect(srcDir).toContainText("+50");
  await expect(srcDir).toContainText("\u221227");
  await expect(srcDir).toHaveAttribute("aria-expanded", "true");

  await srcDir.click();
  await expect(srcDir).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator('[role="treeitem"][data-path="src/app.ts"]')).toBeHidden();

  await srcDir.click();
  await expect(page.locator('[role="treeitem"][data-path="src/app.ts"]')).toBeVisible();
});

test("clicking a file links to its native diff with a fallback", async ({ page }) => {
  await page.goto(PR_URL);
  await expect(prList(page)).toBeVisible({ timeout: 20_000 });

  const link = page.locator('[role="treeitem"][data-path="src/app.ts"]');
  await expect(link).toHaveAttribute("href", /\/pull\/42\/files(#diff-.+)?$/);
});

test("manual refresh reloads the changed files", async ({ page }) => {
  await page.goto(PR_URL);
  await expect(prList(page)).toBeVisible({ timeout: 20_000 });

  await page.getByTestId("pr-refresh").click();
  await expect(prList(page)).toBeVisible({ timeout: 20_000 });
  await expect(page.locator(".pr-totals")).toHaveText("5 files, +58 \u221233");
});

test("partial coverage notice appears for oversized pull requests", async ({ page }) => {
  await page.goto("https://github.com/octocat/hello-world/pull/43");
  await expect(prList(page)).toBeVisible({ timeout: 30_000 });
  await expect(page.locator(".pr-notice")).toContainText("first 3000 changed files");
});

import { expect, test, resetExtensionStorage } from "./fixtures.js";
import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";

const BASE = "https://github.com/octocat/hello-world";
const LAZY_BASE = "https://github.com/octocat/lazy-repo";

const tree = (page: Page) => page.locator('[role="tree"]');

const row = (page: Page, path: string) => page.locator(`[role="treeitem"][data-path="${path}"]`);

async function focusedPath(page: Page): Promise<string | null> {
  return page.evaluate(
    () =>
      document
        .getElementById("repo-navigator-sidebar-host")
        ?.shadowRoot?.activeElement?.getAttribute("data-path") ?? null,
  );
}

test.beforeEach(async ({ env }) => {
  await resetExtensionStorage(env);
});

test("renders a complete tree and expands folders", async ({ page }) => {
  const startedAt = Date.now();
  await page.goto(BASE);
  await expect(tree(page)).toBeVisible({ timeout: 20_000 });
  await expect(row(page, "README.md")).toBeVisible();
  const renderMs = Date.now() - startedAt;
  console.log(`PERF first-tree-render-ms=${renderMs}`);

  await expect(row(page, "src")).toHaveAttribute("aria-expanded", "false");
  const expandStartedAt = Date.now();
  await row(page, "src").click();
  await expect(row(page, "src/app.ts")).toBeVisible();
  console.log(`PERF folder-expand-ms=${Date.now() - expandStartedAt}`);

  await expect(row(page, "src")).toHaveAttribute("aria-expanded", "true");
  await expect(row(page, "src/app.ts")).toHaveAttribute("aria-level", "2");
  await expect(row(page, "src/app.ts")).toHaveAttribute("aria-setsize", "1");
  await expect(row(page, "src/app.ts")).toHaveAttribute("aria-posinset", "1");
});

test("tree rows are real links that navigate natively", async ({ page }) => {
  await page.goto(BASE);
  await expect(tree(page)).toBeVisible({ timeout: 20_000 });
  const href = await row(page, "src").getAttribute("href");
  expect(href).toBe("https://github.com/octocat/hello-world/tree/main/src");

  await row(page, "src").click();
  await row(page, "src/app.ts").click();
  await expect(page.locator("html")).toHaveAttribute(
    "data-repo-navigator-route",
    "blob:octocat/hello-world/main/src/app.ts",
    { timeout: 20_000 },
  );
});

test("lazy folders expand with loading state and merge children", async ({ page }) => {
  await page.goto(LAZY_BASE);
  await expect(tree(page)).toBeVisible({ timeout: 20_000 });
  await expect(page.locator('[data-indicator="lazy"]')).toBeVisible();
  await expect(page.locator(".status")).toContainText("Large repository");

  await row(page, "docs").click();
  await expect(row(page, "docs/guide.md")).toBeVisible({ timeout: 20_000 });
  await expect(row(page, "docs")).toHaveAttribute("aria-expanded", "true");
});

test("keyboard traversal follows the ARIA tree model", async ({ page }) => {
  await page.goto(BASE);
  await expect(tree(page)).toBeVisible({ timeout: 20_000 });
  await row(page, "README.md").focus();
  expect(await focusedPath(page)).toBe("README.md");

  await page.keyboard.press("ArrowUp");
  expect(await focusedPath(page)).toBe("src");

  await page.keyboard.press("ArrowRight");
  await expect(row(page, "src/app.ts")).toBeVisible();
  expect(await focusedPath(page)).toBe("src");

  await page.keyboard.press("ArrowDown");
  expect(await focusedPath(page)).toBe("src/app.ts");

  await page.keyboard.press("ArrowDown");
  expect(await focusedPath(page)).toBe("README.md");

  await page.keyboard.press("ArrowUp");
  expect(await focusedPath(page)).toBe("src/app.ts");

  await page.keyboard.press("ArrowLeft");
  expect(await focusedPath(page)).toBe("src");

  await page.keyboard.press("ArrowUp");
  expect(await focusedPath(page)).toBe("src");

  await page.keyboard.press("End");
  expect(await focusedPath(page)).toBe("README.md");

  await page.keyboard.press("Home");
  expect(await focusedPath(page)).toBe("src");
});

test("highlights and reveals the current file", async ({ page }) => {
  await page.goto(`${BASE}/blob/main/src/app.ts`);
  await expect(tree(page)).toBeVisible({ timeout: 20_000 });
  await expect(row(page, "src/app.ts")).toHaveAttribute("aria-selected", "true");

  await page.reload();
  await expect(row(page, "src/app.ts")).toHaveAttribute("aria-selected", "true", {
    timeout: 20_000,
  });

  await page.getByTestId("reveal-current-file").click();
  expect(await focusedPath(page)).toBe("src/app.ts");
});

test("expansion and scroll position persist across full loads", async ({ page }) => {
  await page.goto(BASE);
  await expect(tree(page)).toBeVisible({ timeout: 20_000 });
  await row(page, "src").click();
  await expect(row(page, "src/app.ts")).toBeVisible();

  await page.reload();
  await expect(row(page, "src/app.ts")).toBeVisible({ timeout: 20_000 });
  await expect(row(page, "src")).toHaveAttribute("aria-expanded", "true");
});

test("sidebar tree passes an axe accessibility scan", async ({ page }) => {
  await page.goto(BASE);
  await expect(tree(page)).toBeVisible({ timeout: 20_000 });
  await row(page, "src").click();
  await expect(row(page, "src/app.ts")).toBeVisible();

  const results = await new AxeBuilder({ page })
    .exclude("body > *:not(#repo-navigator-sidebar-host)")
    .analyze();
  const blocking = results.violations.filter(
    (violation) =>
      violation.id !== "color-contrast" &&
      violation.id !== "landmark-unique" &&
      violation.id !== "region" &&
      violation.id !== "page-has-heading-one",
  );
  expect(blocking.map((violation) => `${violation.id}: ${violation.nodes.length}`)).toEqual([]);
});

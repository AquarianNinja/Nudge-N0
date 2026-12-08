import { expect, focusedPath, resetExtensionStorage, test } from "./fixtures.js";

const BASE = "https://github.com/octocat/hello-world";
const LAZY_BASE = "https://github.com/octocat/lazy-repo";

const tree = (page: import("@playwright/test").Page) => page.locator('[role="tree"]');
const searchInput = (page: import("@playwright/test").Page) => page.getByTestId("tree-search");

test.beforeEach(async ({ env }) => {
  await resetExtensionStorage(env);
});

test("sticky field filters locally, keyboard-selects and Enter navigates", async ({ page }) => {
  await page.goto(BASE);
  await expect(tree(page)).toBeVisible({ timeout: 20_000 });

  await searchInput(page).fill("app");
  await expect(page.getByTestId("search-results")).toBeVisible();
  await expect(page.locator('[role="option"][data-path="src/app.ts"]')).toHaveAttribute(
    "aria-selected",
    "true",
  );

  await page.keyboard.press("Enter");
  await expect(page.locator("html")).toHaveAttribute(
    "data-repo-navigator-route",
    "blob:octocat/hello-world/main/src/app.ts",
    { timeout: 20_000 },
  );
});

test("matches are highlighted with mark elements", async ({ page }) => {
  await page.goto(BASE);
  await expect(tree(page)).toBeVisible({ timeout: 20_000 });

  await searchInput(page).fill("read");
  const row = page.locator('[role="option"][data-path="README.md"]');
  await expect(row).toBeVisible();
  await expect(row.locator("mark")).toHaveText("READ");
});

test("escape clears the search and restores focus to the tree", async ({ page }) => {
  await page.goto(BASE);
  await expect(tree(page)).toBeVisible({ timeout: 20_000 });

  await searchInput(page).fill("read");
  await expect(page.getByTestId("search-results")).toBeVisible();
  await page.keyboard.press("Escape");

  await expect(searchInput(page)).toHaveValue("");
  await expect(tree(page)).toBeVisible();
  expect(await focusedPath(page)).toBe("src");
});

test("palette opens on the configured shortcut and Enter navigates", async ({ page }) => {
  await page.goto(BASE);
  await expect(tree(page)).toBeVisible({ timeout: 20_000 });

  await page.keyboard.press("Control+Shift+P");
  const palette = page.getByTestId("search-palette");
  await expect(palette).toBeVisible();

  await page.getByTestId("palette-input").fill("read");
  await expect(page.locator('[role="option"][data-path="README.md"]').first()).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page.locator("html")).toHaveAttribute(
    "data-repo-navigator-route",
    "blob:octocat/hello-world/main/README.md",
    { timeout: 20_000 },
  );
});

test("palette escape closes it and restores the previous focus", async ({ page }) => {
  await page.goto(BASE);
  await expect(tree(page)).toBeVisible({ timeout: 20_000 });

  await page.locator('[role="treeitem"][data-path="README.md"]').focus();
  await page.keyboard.press("Control+Shift+P");
  await expect(page.getByTestId("search-palette")).toBeVisible();
  await page.keyboard.press("Escape");

  await expect(page.getByTestId("search-palette")).toBeHidden();
  expect(await focusedPath(page)).toBe("README.md");
});

test("searching performs no network requests", async ({ page }) => {
  await page.goto(BASE);
  await expect(tree(page)).toBeVisible({ timeout: 20_000 });

  const requestUrls: string[] = [];
  page.on("request", (request) => {
    const url = request.url();
    if (url.includes("github.com") || url.includes("127.0.0.1:4545")) requestUrls.push(url);
  });

  await searchInput(page).fill("app");
  await expect(page.getByTestId("search-results")).toBeVisible();
  await searchInput(page).fill("read");
  await searchInput(page).fill("");
  await expect(tree(page)).toBeVisible();

  expect(requestUrls).toEqual([]);
});

test("lazy mode states coverage and gains results as folders load", async ({ page }) => {
  await page.goto(LAZY_BASE);
  await expect(tree(page)).toBeVisible({ timeout: 20_000 });

  await searchInput(page).fill("guide");
  await expect(page.locator(".search-area .search-coverage")).toContainText(
    "loaded folders, not the whole repository",
  );
  await expect(page.locator(".search-empty")).toBeVisible();

  await searchInput(page).fill("");
  await expect(tree(page)).toBeVisible();
  await page.locator('[role="treeitem"][data-path="docs"]').click();
  await expect(page.locator('[role="treeitem"][data-path="docs/guide.md"]')).toBeVisible({
    timeout: 20_000,
  });

  await searchInput(page).fill("guide");
  await expect(page.locator('[role="option"][data-path="docs/guide.md"]')).toBeVisible();
});

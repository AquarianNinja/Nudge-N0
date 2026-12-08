import { expect, resetExtensionStorage, test, type Page, type TestEnv } from "./fixtures.js";

const BASE = "https://github.com/octocat/generated-repo";

const shadow = (page: Page) => page.locator("#repo-navigator-sidebar-host");

const row = (page: Page, path: string) =>
  shadow(page).locator(`[role="treeitem"][data-path="${path}"]`);

const notice = (page: Page) => shadow(page).locator('[data-testid="generated-hidden-notice"]');

async function openOptions(env: TestEnv): Promise<Page> {
  const optionsPage = await env.context.newPage();
  await optionsPage.goto(`chrome-extension://${env.extensionId}/options/options.html`);
  await optionsPage.waitForSelector("[data-testid=hide-generated-paths]");
  return optionsPage;
}

test.beforeEach(async ({ env }) => {
  await resetExtensionStorage(env);
});

test.afterEach(async ({ env }) => {
  const optionsPage = await openOptions(env);
  await optionsPage.evaluate(() => chrome.storage.local.remove(["settings"]));
  await optionsPage.close();
});

test("generated paths are visible by default with no hidden notice", async ({ page }) => {
  await page.goto(BASE);
  await expect(row(page, "README.md")).toBeVisible({ timeout: 20_000 });
  for (const path of [
    "node_modules",
    "dist",
    "build",
    "vendor",
    "package-lock.json",
    "yarn.lock",
  ]) {
    await expect(row(page, path)).toBeVisible();
  }
  await row(page, "src").click();
  await expect(row(page, "src/app.ts")).toBeVisible();
  await expect(notice(page)).toHaveText("");
  await expect(notice(page)).toBeHidden();
});

test("enabling the option hides generated paths, shows a count, and filters search", async ({
  env,
  page,
}) => {
  await page.goto(BASE);
  await expect(row(page, "README.md")).toBeVisible({ timeout: 20_000 });
  await row(page, "src").click();
  await expect(row(page, "src/app.ts")).toBeVisible();
  await expect(row(page, "node_modules")).toBeVisible();

  const optionsPage = await openOptions(env);
  await optionsPage.getByTestId("hide-generated-paths").check();

  await expect(row(page, "src/app.ts")).toBeVisible();
  for (const path of [
    "node_modules",
    "dist",
    "build",
    "vendor",
    "package-lock.json",
    "yarn.lock",
  ]) {
    await expect(row(page, path)).toHaveCount(0);
  }
  await expect(notice(page)).toBeVisible();
  await expect(notice(page)).toHaveText("6 generated paths hidden");

  const searchInput = shadow(page).locator('[data-testid="tree-search"]');
  await searchInput.fill("left-pad");
  await expect(shadow(page).locator(".search-empty")).toHaveText("No matches in loaded folders");
  await searchInput.fill("app");
  await expect(shadow(page).locator("[role='option']").first()).toHaveAttribute(
    "data-path",
    "src/app.ts",
  );
  await searchInput.press("Escape");

  await optionsPage.getByTestId("hide-generated-paths").uncheck();
  await expect(row(page, "node_modules")).toBeVisible();
  await expect(row(page, "yarn.lock")).toBeVisible();
  await expect(notice(page)).toBeHidden();
});

test("hidden generated files do not reach the search index after lazy loads", async ({
  env,
  page,
}) => {
  await page.goto(BASE);
  await expect(row(page, "README.md")).toBeVisible({ timeout: 20_000 });
  await row(page, "src").click();
  await expect(row(page, "src/app.ts")).toBeVisible();

  const optionsPage = await openOptions(env);
  await optionsPage.getByTestId("hide-generated-paths").check();

  await expect(row(page, "src/app.ts")).toBeVisible();
  await expect(notice(page)).toHaveText("6 generated paths hidden");

  const searchInput = shadow(page).locator('[data-testid="tree-search"]');
  await searchInput.fill("bundle");
  await expect(shadow(page).locator(".search-empty")).toHaveText("No matches in loaded folders");
});

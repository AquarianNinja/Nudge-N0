import { expect, test } from "./fixtures.js";

const BLOB_URL = "https://github.com/octocat/hello-world/blob/main/README.md";
const COMMIT_SHA = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";

test.beforeEach(async ({ env }) => {
  await env.context.grantPermissions(["clipboard-read", "clipboard-write"], {
    origin: "https://github.com",
  });
});

test.afterEach(async ({ env }) => {
  const optionsPage = await env.context.newPage();
  await optionsPage.goto(`chrome-extension://${env.extensionId}/options/options.html`);
  await optionsPage.evaluate(() => chrome.storage.local.remove(["recentFiles", "settings"]));
  await optionsPage.close();
});

async function sidebar(page: import("@playwright/test").Page) {
  await page.goto(BLOB_URL);
  await expect(page.locator(".tree-spacer")).toBeAttached({ timeout: 20_000 });
}

test("copy path puts the repository-relative path on the clipboard", async ({ page }) => {
  await sidebar(page);
  await page.getByTestId("copy-path").click();
  const clipboard = await page.evaluate(() => navigator.clipboard.readText());
  expect(clipboard).toBe("README.md");
});

test("copy permalink uses the resolved commit SHA", async ({ page }) => {
  await sidebar(page);
  await page.getByTestId("copy-permalink").click();
  const clipboard = await page.evaluate(() => navigator.clipboard.readText());
  expect(clipboard).toBe(`https://github.com/octocat/hello-world/blob/${COMMIT_SHA}/README.md`);
});

test("raw, blame, and history links use the verified URL forms", async ({ page }) => {
  await sidebar(page);
  await expect(page.getByTestId("open-raw")).toHaveAttribute(
    "href",
    "https://github.com/octocat/hello-world/raw/main/README.md",
  );
  await expect(page.getByTestId("open-blame")).toHaveAttribute(
    "href",
    "https://github.com/octocat/hello-world/blame/main/README.md",
  );
  await expect(page.getByTestId("open-history")).toHaveAttribute(
    "href",
    "https://github.com/octocat/hello-world/commits/main/README.md",
  );
});

test("viewing a file records it under recent files", async ({ page }) => {
  await sidebar(page);
  const recent = page.getByTestId("recent-files");
  await expect(recent).toBeVisible();
  await expect(recent.locator("a", { hasText: "README.md" }).first()).toBeAttached();

  await page.getByTestId("copy-path").click();
  await expect(page.locator(".announcer")).toHaveText("Copied path README.md");
});

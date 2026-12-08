import { expect, test } from "./fixtures.js";

const BASE = "https://github.com/octocat/hello-world";

const host = (page: import("@playwright/test").Page) =>
  page.locator("#repo-navigator-sidebar-host");

const resizeHandle = (page: import("@playwright/test").Page) =>
  page.locator('[role="separator"][aria-label="Resize sidebar"]');

async function sidebarWidth(page: import("@playwright/test").Page): Promise<number> {
  const box = await host(page).boundingBox();
  return box?.width ?? 0;
}

test("mounts exactly one sidebar with header and indicators", async ({ page }) => {
  await page.goto(BASE);
  await expect(host(page)).toHaveCount(1);
  await expect(page.locator('[data-testid="sidebar-panel"]')).toBeVisible();
  await expect(page.locator('[data-testid="sidebar-header"]')).toBeVisible();
  await expect(page.locator('[data-indicator="auth"]')).toHaveText("public");
  await expect(host(page)).toHaveAttribute("data-open", "true");
});

test("toggle via button and shortcut persists across reload", async ({ page }) => {
  await page.goto(BASE);
  await expect(host(page)).toHaveAttribute("data-open", "true");

  await page.getByRole("button", { name: "Collapse sidebar" }).click();
  await expect(host(page)).toHaveAttribute("data-open", "false");
  await page.reload();
  await expect(host(page)).toHaveAttribute("data-open", "false", { timeout: 20_000 });

  await page.keyboard.press("Control+Shift+E");
  await expect(host(page)).toHaveAttribute("data-open", "true");
  await page.reload();
  await expect(host(page)).toHaveAttribute("data-open", "true", { timeout: 20_000 });
});

test("resize with the keyboard persists across reload", async ({ page }) => {
  await page.goto(BASE);
  await expect(page.locator('[data-testid="sidebar-panel"]')).toBeVisible();

  await resizeHandle(page).focus();
  await page.keyboard.press("Home");
  await expect.poll(() => sidebarWidth(page)).toBe(180);

  await page.reload();
  await expect(page.locator('[data-testid="sidebar-panel"]')).toBeVisible({ timeout: 20_000 });
  await expect.poll(() => sidebarWidth(page), { timeout: 20_000 }).toBe(180);

  await resizeHandle(page).focus();
  await page.keyboard.press("End");
  await expect.poll(() => sidebarWidth(page)).toBe(640);
});

test("follows theme changes without reload", async ({ page }) => {
  await page.goto(BASE);
  const panel = page.locator('[data-testid="sidebar-panel"]');
  await expect(panel).toBeVisible();
  const before = await panel.evaluate((element) => getComputedStyle(element).backgroundColor);

  await page.click('[data-fixture="theme-toggle"]');
  const after = await panel.evaluate((element) => getComputedStyle(element).backgroundColor);
  expect(before).not.toBe(after);

  await page.click('[data-fixture="theme-toggle"]');
  const restored = await panel.evaluate((element) => getComputedStyle(element).backgroundColor);
  expect(restored).toBe(before);
});

test("stays usable at minimum width", async ({ page }) => {
  await page.goto(BASE);
  await expect(page.locator('[data-testid="sidebar-panel"]')).toBeVisible();

  await resizeHandle(page).focus();
  await page.keyboard.press("Home");
  await expect.poll(() => sidebarWidth(page)).toBe(180);

  await expect(page.getByRole("button", { name: "Collapse sidebar" })).toBeVisible();
  await expect(page.locator('[data-indicator="auth"]')).toBeVisible();
  await page.getByRole("button", { name: "Collapse sidebar" }).click();
  await expect(host(page)).toHaveAttribute("data-open", "false");
});

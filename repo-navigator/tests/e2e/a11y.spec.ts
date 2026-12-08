import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./fixtures.js";

async function blockingViolations(
  page: import("@playwright/test").Page,
  options: { sidebarOnly?: boolean } = {},
): Promise<string[]> {
  let builder = new AxeBuilder({ page });
  if (options.sidebarOnly) builder = builder.exclude("body > *:not(#repo-navigator-sidebar-host)");
  const results = await builder.analyze();
  return results.violations
    .filter(
      (violation) =>
        violation.id !== "color-contrast" &&
        violation.id !== "landmark-unique" &&
        violation.id !== "region" &&
        violation.id !== "page-has-heading-one",
    )
    .map((violation) => `${violation.id}: ${violation.nodes.length}`);
}

test("options page passes axe in light and dark color schemes", async ({ env }) => {
  const optionsPage = await env.context.newPage();
  await optionsPage.goto(`chrome-extension://${env.extensionId}/options/options.html`);
  await optionsPage.waitForSelector("[data-testid=token-validate]");
  for (const scheme of ["light", "dark"] as const) {
    await optionsPage.emulateMedia({ colorScheme: scheme });
    const violations = await blockingViolations(optionsPage);
    expect(violations, `colorScheme=${scheme}`).toEqual([]);
  }
  await optionsPage.close();
});

test("PR changed-files tree passes axe in light and dark", async ({ page }) => {
  await page.goto("https://github.com/octocat/hello-world/pull/42");
  await expect(page.getByTestId("pr-refresh")).toBeAttached({ timeout: 20_000 });
  for (const scheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme: scheme });
    const violations = await blockingViolations(page, { sidebarOnly: true });
    expect(violations, `colorScheme=${scheme}`).toEqual([]);
  }
});

test("search results pass axe while open", async ({ page }) => {
  await page.goto("https://github.com/octocat/hello-world");
  await expect(page.locator(".tree-spacer")).toBeAttached({ timeout: 20_000 });
  await page.getByTestId("tree-search").fill("READ");
  await expect(page.locator(".search-results").first()).toBeVisible();
  expect(await blockingViolations(page, { sidebarOnly: true })).toEqual([]);
});

test("reduced motion disables sidebar transitions", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("https://github.com/octocat/hello-world");
  await expect(page.locator(".tree-spacer")).toBeAttached({ timeout: 20_000 });
  const durations = await page.evaluate(() => {
    const root = document.getElementById("repo-navigator-sidebar-host")?.shadowRoot;
    return Array.from(root?.querySelectorAll<HTMLElement>(".sidebar, .collapse, .retry") ?? []).map(
      (node) => getComputedStyle(node).transitionDuration,
    );
  });
  expect(durations.length).toBeGreaterThan(0);
  for (const duration of durations) expect(duration).toBe("0s");
});

test("sidebar controls stay usable at 200% zoom on the options page", async ({ env }) => {
  const optionsPage = await env.context.newPage();
  await optionsPage.goto(`chrome-extension://${env.extensionId}/options/options.html`);
  await optionsPage.waitForSelector("[data-testid=token-validate]");
  const cdp = await env.context.newCDPSession(optionsPage);
  await cdp.send("Emulation.setPageScaleFactor", { pageScaleFactor: 2 });
  await expect(optionsPage.getByTestId("token-input")).toBeVisible();
  await expect(optionsPage.getByTestId("token-save")).toBeVisible();
  await expect(optionsPage.getByTestId("cache-clear")).toBeVisible();
  await cdp.send("Emulation.setPageScaleFactor", { pageScaleFactor: 1 });
  await optionsPage.close();
});

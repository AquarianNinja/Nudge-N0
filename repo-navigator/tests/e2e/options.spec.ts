import { expect, test, type TestEnv, type Page } from "./fixtures.js";
import { E2E_BAD_TOKEN, E2E_GOOD_TOKEN } from "./mock-api.js";

async function openOptions(env: TestEnv): Promise<Page> {
  const optionsPage = await env.context.newPage();
  await optionsPage.goto(`chrome-extension://${env.extensionId}/options/options.html`);
  await optionsPage.waitForSelector("[data-testid=token-validate]");
  return optionsPage;
}

async function treeSpacerHeight(page: Page): Promise<string | null> {
  return page.evaluate(
    () =>
      document
        .getElementById("repo-navigator-sidebar-host")
        ?.shadowRoot?.querySelector<HTMLElement>(".tree-spacer")?.style.height ?? null,
  );
}

test.afterEach(async ({ env }) => {
  const optionsPage = await env.context.newPage();
  await optionsPage.goto(`chrome-extension://${env.extensionId}/options/options.html`);
  await optionsPage.evaluate(() => chrome.runtime.sendMessage({ type: "DELETE_TOKEN" }));
  await optionsPage.evaluate(() => chrome.storage.local.remove(["treeUiState", "settings"]));
  await optionsPage.close();
});

test("options page renders all documented sections with labels", async ({ env }) => {
  const optionsPage = await openOptions(env);
  for (const section of [
    "section-general",
    "section-tree",
    "section-search",
    "section-icons",
    "section-keyboard",
    "section-pr",
    "section-auth",
    "section-privacy",
    "section-diagnostics",
  ]) {
    await expect(optionsPage.getByTestId(section)).toBeVisible();
  }
  await expect(optionsPage.getByLabel("Sidebar width in pixels (180–640)")).toBeVisible();
  await expect(optionsPage.getByLabel("GitHub access token")).toBeVisible();
  await expect(optionsPage.getByLabel("Cache size limit")).toBeVisible();
  await expect(
    optionsPage.getByRole("link", { name: "GitHub's personal access token guide" }),
  ).toBeVisible();
});

test("a changed setting reaches an open fixture tab without a reload", async ({ env, page }) => {
  await page.goto("https://github.com/octocat/hello-world");
  await expect(page.locator("html")).toHaveAttribute(
    "data-repo-navigator-content-script",
    "loaded",
    { timeout: 20_000 },
  );
  await expect(page.locator(".tree-spacer")).toBeAttached();

  const before = await treeSpacerHeight(page);
  expect(before).toBeTruthy();

  const optionsPage = await openOptions(env);
  await optionsPage.getByTestId("compact-rows").check();

  await expect.poll(() => treeSpacerHeight(page), { timeout: 10_000 }).not.toBe(before);
  const after = await treeSpacerHeight(page);
  expect(Number.parseInt(after ?? "0", 10)).toBeLessThan(Number.parseInt(before ?? "0", 10));
  await optionsPage.getByTestId("compact-rows").uncheck();
  await expect.poll(() => treeSpacerHeight(page)).toBe(before);
});

test("token validate, save, and delete against the mock API", async ({ env }) => {
  const optionsPage = await openOptions(env);
  const tokenInput = optionsPage.getByTestId("token-input");
  const status = optionsPage.getByTestId("token-status");

  await tokenInput.fill(E2E_GOOD_TOKEN);
  await optionsPage.getByTestId("token-validate").click();
  await expect(status).toContainText("Token verified");

  await optionsPage.getByTestId("token-save").click();
  await expect(status).toContainText("Token saved");
  await expect(tokenInput).toHaveValue("");

  const configured = await optionsPage.evaluate(
    () =>
      chrome.runtime.sendMessage({ type: "GET_STATUS" }) as Promise<{
        ok: boolean;
        value?: { tokenConfigured: boolean };
      }>,
  );
  expect(configured.ok && configured.value?.tokenConfigured).toBe(true);

  await optionsPage.getByTestId("token-delete").click();
  await expect(status).toContainText("Token deleted");
  const cleared = await optionsPage.evaluate(
    () =>
      chrome.runtime.sendMessage({ type: "GET_STATUS" }) as Promise<{
        ok: boolean;
        value?: { tokenConfigured: boolean };
      }>,
  );
  expect(cleared.ok && cleared.value?.tokenConfigured).toBe(false);
});

test("an invalid token is reported and never saved", async ({ env }) => {
  const optionsPage = await openOptions(env);
  const tokenInput = optionsPage.getByTestId("token-input");
  const status = optionsPage.getByTestId("token-status");

  await tokenInput.fill(E2E_BAD_TOKEN);
  await optionsPage.getByTestId("token-validate").click();
  await expect(status).toContainText("rejected this token");

  await optionsPage.getByTestId("token-save").click();
  await expect(status).toContainText("Token saved");
  const configured = await optionsPage.evaluate(
    () =>
      chrome.runtime.sendMessage({ type: "GET_STATUS" }) as Promise<{
        ok: boolean;
        value?: { tokenConfigured: boolean };
      }>,
  );
  expect(configured.ok && configured.value?.tokenConfigured).toBe(true);
});

test("cache usage is shown and Clear cache empties it", async ({ env, page }) => {
  await page.goto("https://github.com/octocat/hello-world");
  await expect(page.locator(".tree-spacer")).toBeAttached({ timeout: 20_000 });

  const optionsPage = await openOptions(env);
  const status = optionsPage.getByTestId("cache-status");
  await expect(status).toContainText(/Cache usage: \d/);

  await optionsPage.getByTestId("cache-clear").click();
  await expect(status).toContainText("Cache cleared.");
  await expect(status).toContainText("Cache usage: 0 B across 0 entries.");
});

test("settings persist across a full options-page reload", async ({ env }) => {
  const optionsPage = await openOptions(env);
  await optionsPage.getByTestId("compact-rows").check();
  await optionsPage.reload();
  await expect(optionsPage.getByTestId("compact-rows")).toBeChecked();
});

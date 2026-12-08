import { expect, test } from "./fixtures.js";

test("page JavaScript on github.com has no access to extension messaging", async ({ page }) => {
  await page.goto("https://github.com/octocat/hello-world");
  await expect(page.locator(".tree-spacer")).toBeAttached({ timeout: 20_000 });
  const exposure = await page.evaluate(() => ({
    hasRuntime:
      typeof (globalThis as { chrome?: { runtime?: unknown } }).chrome?.runtime !== "undefined",
    pwned: (window as { __pwned?: boolean }).__pwned ?? false,
  }));
  expect(exposure.hasRuntime).toBe(false);
  expect(exposure.pwned).toBe(false);
});

test("extension-page guard holds at runtime: only pages can invoke token operations", async ({
  env,
}) => {
  const optionsPage = await env.context.newPage();
  await optionsPage.goto(`chrome-extension://${env.extensionId}/options/options.html`);
  const results = await optionsPage.evaluate(async () => {
    const send = (message: unknown) =>
      chrome.runtime.sendMessage(message) as Promise<{ ok?: boolean; error?: { code: string } }>;
    return {
      unknown: await send({ type: "NOT_A_REAL_TYPE" }),
      garbage: await send({ evil: true }),
      status: await send({ type: "GET_STATUS" }),
    };
  });
  expect(results.unknown.ok).toBe(false);
  expect(results.garbage.ok).toBe(false);
  expect(results.status.ok).toBe(true);
  await optionsPage.close();
});

test("a saved token never lands in settings or page-visible storage", async ({ env }) => {
  const optionsPage = await env.context.newPage();
  await optionsPage.goto(`chrome-extension://${env.extensionId}/options/options.html`);
  const token = "github_pat_11AAAAAAA0_abcdef1234567890abcdef1234567890abc";
  await optionsPage.getByTestId("token-input").fill(token);
  await optionsPage.getByTestId("token-save").click();
  await expect(optionsPage.getByTestId("token-status")).toContainText("Token saved");

  const storageJson = await optionsPage.evaluate(() =>
    JSON.stringify(chrome.storage.local.get(null)),
  );
  expect(storageJson).not.toContain(token);
  expect(await optionsPage.getByTestId("token-input").inputValue()).toBe("");
  await optionsPage.evaluate(() => chrome.runtime.sendMessage({ type: "DELETE_TOKEN" }));
  await optionsPage.close();
});

test("hostile file names render as inert text in the sidebar", async ({ page }) => {
  await page.goto("https://github.com/octocat/evil");
  await expect(page.locator(".tree-spacer")).toBeAttached({ timeout: 20_000 });

  const probe = await page.evaluate(() => {
    const root = document.getElementById("repo-navigator-sidebar-host")?.shadowRoot;
    return {
      images: root?.querySelectorAll("img").length ?? -1,
      scripts: root?.querySelectorAll("script").length ?? -1,
      pwned: (window as { __pwned?: boolean }).__pwned ?? false,
      names: Array.from(root?.querySelectorAll(".row-name") ?? []).map((node) => node.textContent),
    };
  });
  expect(probe.images).toBe(0);
  expect(probe.scripts).toBe(0);
  expect(probe.pwned).toBe(false);
  expect(probe.names).toContain("<img src=x onerror=window.__pwned=1>.ts");
  expect(probe.names).toContain("<script>alert(1).txt");
});

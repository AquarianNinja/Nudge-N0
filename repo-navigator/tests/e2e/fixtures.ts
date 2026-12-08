import { test as base, chromium, type BrowserContext, type Page } from "@playwright/test";
import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { startMockApi, type MockApi } from "./mock-api.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(here, "..", "..", "dist");
const fixtureDir = path.resolve(here, "..", "fixtures", "pages");
const MOCK_API_PORT = 4545;

export const MOCK_API_URL = `http://127.0.0.1:${MOCK_API_PORT}`;

function fixturePageFor(url: URL): string | null {
  if (url.pathname === "/__fixture-nav.js") return "__fixture-nav.js";
  const segments = url.pathname.split("/").filter(Boolean);
  if (segments.length === 0) return "repo-root.html";
  if (segments[2] === "blob") return "file.html";
  if (segments[2] === "tree") return "tree.html";
  if (segments[2] === "pull") return "pull.html";
  if (segments.length <= 2) return "repo-root.html";
  return null;
}

export async function serveFixturePages(context: BrowserContext): Promise<void> {
  await context.route("https://github.com/**", async (route) => {
    const url = new URL(route.request().url());
    const fixture = fixturePageFor(url);
    if (!fixture) {
      await route.fulfill({ status: 404, body: "no fixture" });
      return;
    }
    const html = await readFile(path.join(fixtureDir, fixture), "utf8");
    await route.fulfill({
      status: 200,
      contentType: fixture.endsWith(".js") ? "text/javascript" : "text/html; charset=utf-8",
      body: html,
    });
  });
}

export interface TestEnv {
  context: BrowserContext;
  extensionId: string;
  serviceWorker: { evaluate<T>(fn: () => T): Promise<T> };
  mockApi: MockApi;
}

let cached: Promise<TestEnv> | null = null;

/**
 * One persistent Chromium context for the whole run (workers: 1):
 * dist/ loaded as an unpacked extension, github.com served from synthetic
 * fixtures, and the worker pointed at the local mock API by the E2E build
 * flag (D9).
 */
export function getTestEnv(): Promise<TestEnv> {
  if (!cached) {
    cached = (async () => {
      const mockApi = await startMockApi(MOCK_API_PORT);
      if (!process.env.LD_LIBRARY_PATH) {
        process.env.LD_LIBRARY_PATH = path.join(
          process.env.HOME ?? "",
          ".local/chromium-libs/usr/lib/x86_64-linux-gnu",
        );
      }
      await ensureFontConfig();
      const context = await chromium.launchPersistentContext("", {
        channel: "chromium",
        headless: true,
        args: [
          `--disable-extensions-except=${distDir}`,
          `--load-extension=${distDir}`,
          `--host-resolver-rules=MAP api.github.com 127.0.0.1`,
          "--no-sandbox",
        ],
      });
      await serveFixturePages(context);
      let [serviceWorker] = context.serviceWorkers();
      if (!serviceWorker) {
        serviceWorker = await context.waitForEvent("serviceworker");
      }
      const extensionId = new URL(serviceWorker.url()).host;
      return { context, extensionId, serviceWorker, mockApi };
    })();
  }
  return cached;
}

/**
 * Environments without /etc/fonts render all text as zero-height boxes,
 * which makes real mouse clicks impossible. When that happens, register
 * user-local fonts (~/.fonts) through a minimal fontconfig file.
 */
async function ensureFontConfig(): Promise<void> {
  if (existsSync("/etc/fonts") || process.env.FONTCONFIG_FILE) return;
  const fontsDir = path.join(process.env.HOME ?? "", ".fonts");
  if (!existsSync(fontsDir)) return;
  const configFile = path.join(os.tmpdir(), "repo-navigator-fonts.conf");
  await writeFile(
    configFile,
    `<?xml version="1.0"?>\n<fontconfig>\n  <dir>${fontsDir}</dir>\n  <cachedir>${path.join(os.tmpdir(), "repo-navigator-fontconfig-cache")}</cachedir>\n</fontconfig>\n`,
  );
  process.env.FONTCONFIG_FILE = configFile;
}

export async function closeTestEnv(): Promise<void> {
  if (!cached) return;
  const env = await cached;
  cached = null;
  await env.context.close();
  await env.mockApi.close();
}

export const test = base.extend<{ env: TestEnv }>({
  env: async ({}, use) => {
    use(await getTestEnv());
  },
  page: async ({ env }, use) => {
    const page = await env.context.newPage();
    await use(page);
    await page.close();
  },
});

export async function focusedPath(page: Page): Promise<string | null> {
  return page.evaluate(
    () =>
      document
        .getElementById("repo-navigator-sidebar-host")
        ?.shadowRoot?.activeElement?.getAttribute("data-path") ?? null,
  );
}

export async function resetExtensionStorage(env: TestEnv): Promise<void> {
  const optionsPage = await env.context.newPage();
  await optionsPage.goto(`chrome-extension://${env.extensionId}/options/options.html`);
  await optionsPage.evaluate(() => chrome.storage.local.remove(["treeUiState", "settings"]));
  await optionsPage.close();
}

export type { Page };
export const expect = base.expect;

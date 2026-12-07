#!/usr/bin/env node
/**
 * First verify:package (P03): builds for production and proves the E2E test
 * flag and development hosts never appear in dist/. P18 extends this to check
 * the full manifest against docs/permissions.md and Web Store rules.
 */
import { build } from "esbuild";
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(rootDir, "dist");

const FORBIDDEN = [
  "REPO_NAVIGATOR_TEST_API_BASE",
  "localhost",
  "127.0.0.1",
  "0.0.0.0",
  "ghp_",
  "github_pat_",
];

async function collectFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectFiles(full)));
    } else {
      files.push(full);
    }
  }
  return files;
}

async function buildProduction() {
  await build({
    entryPoints: [
      "src/content/bootstrap.ts",
      "src/background/service-worker.ts",
      "src/options/options.ts",
    ],
    outdir: distDir,
    bundle: true,
    format: "esm",
    target: ["chrome110"],
    minify: true,
    sourcemap: false,
    logLevel: "warning",
    absWorkingDir: rootDir,
    define: { REPO_NAVIGATOR_TEST_API_BASE: "undefined" },
  });
  const manifestEntry = path.join(rootDir, "src", "manifest.ts");
  const tmp = path.join(rootDir, ".logs", "verify-manifest-tmp");
  await build({
    entryPoints: [manifestEntry],
    outdir: tmp,
    bundle: true,
    format: "esm",
    logLevel: "silent",
    absWorkingDir: rootDir,
    define: { REPO_NAVIGATOR_TEST_API_BASE: "undefined" },
  });
  const mod = await import(path.join(tmp, "manifest.js"));
  const pkg = JSON.parse(await readFile(path.join(rootDir, "package.json"), "utf8"));
  const { writeFile, mkdir, rm } = await import("node:fs/promises");
  await mkdir(distDir, { recursive: true });
  await writeFile(
    path.join(distDir, "manifest.json"),
    JSON.stringify(mod.buildManifest(pkg.version), null, 2),
  );
  await rm(tmp, { recursive: true, force: true });
}

async function main() {
  await buildProduction();
  const files = await collectFiles(distDir);
  const problems = [];
  for (const file of files) {
    const info = await stat(file);
    if (info.size > 5_000_000) continue;
    const text = await readFile(file, "utf8").catch(() => null);
    if (text === null) continue;
    for (const needle of FORBIDDEN) {
      if (text.includes(needle)) {
        problems.push(`${path.relative(rootDir, file)} contains forbidden string "${needle}"`);
      }
    }
  }
  if (problems.length > 0) {
    console.error("verify:package FAILED");
    for (const problem of problems) console.error(`- ${problem}`);
    process.exit(1);
  }
  console.log(`verify:package OK (${files.length} runtime files, no forbidden strings)`);
}

await main();

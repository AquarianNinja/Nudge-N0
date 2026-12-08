#!/usr/bin/env node
/**
 * First verify:package (P03): builds for production and proves the E2E test
 * flag and development hosts never appear in dist/. Final form (P18): every
 * manifest entry must have a row in docs/permissions.md, and when artifacts/
 * holds a package ZIP its contents must match dist/ exactly with no source
 * maps, no forbidden strings, and an identical manifest.
 */
import { build } from "esbuild";
import { readdir, readFile, rm, stat, mkdir } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(rootDir, "dist");
const artifactsDir = path.join(rootDir, "artifacts");
const logsDir = path.join(rootDir, ".logs");

const FORBIDDEN = [
  "REPO_NAVIGATOR_TEST_API_BASE",
  "localhost",
  "127.0.0.1",
  "0.0.0.0",
  "ghp_",
  "github_pat_",
];

const KNOWN_MANIFEST_KEYS = [
  "manifest_version",
  "name",
  "version",
  "description",
  "minimum_chrome_version",
  "permissions",
  "host_permissions",
  "background",
  "content_scripts",
  "options_page",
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
  const tmp = path.join(logsDir, "verify-manifest-tmp");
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
  const { writeFile } = await import("node:fs/promises");
  await mkdir(distDir, { recursive: true });
  await writeFile(
    path.join(distDir, "manifest.json"),
    JSON.stringify(mod.buildManifest(pkg.version), null, 2),
  );
  await rm(tmp, { recursive: true, force: true });
}

function checkManifestDocRows(manifest, docs, problems) {
  const requireRow = (label, needle) => {
    if (!docs.includes(needle)) {
      problems.push(
        `manifest entry ${label} has no row in docs/permissions.md (missing ${needle})`,
      );
    }
  };
  for (const key of ["manifest_version", "name", "version", "description"]) {
    if (key in manifest) requireRow(key, `\`${key}\``);
  }
  if (Array.isArray(manifest.permissions) && manifest.permissions.length > 0) {
    requireRow(
      `permissions: ${JSON.stringify(manifest.permissions)}`,
      `\`permissions: ${JSON.stringify(manifest.permissions)}\``,
    );
  }
  for (const host of manifest.host_permissions ?? []) {
    requireRow(`host_permissions pattern ${host}`, host);
  }
  if (manifest.background?.service_worker) {
    requireRow("background.service_worker", "`background.service_worker`");
  }
  for (const script of manifest.content_scripts ?? []) {
    requireRow("content_scripts", "`content_scripts");
    for (const match of script.matches ?? []) {
      requireRow(`content_scripts match ${match}`, match);
    }
  }
  if (manifest.options_page) {
    requireRow("options_page", "`options_page`");
  }
  for (const key of Object.keys(manifest)) {
    if (!KNOWN_MANIFEST_KEYS.includes(key)) {
      problems.push(
        `manifest key "${key}" is unknown to verify:package; add it to docs/permissions.md and this list`,
      );
    }
  }
}

async function scanForForbidden(files, baseDir, label, problems) {
  for (const file of files) {
    const info = await stat(file);
    if (info.size > 5_000_000) continue;
    const text = await readFile(file, "utf8").catch(() => null);
    if (text === null) continue;
    for (const needle of FORBIDDEN) {
      if (text.includes(needle)) {
        problems.push(
          `${label}:${path.relative(baseDir, file)} contains forbidden string "${needle}"`,
        );
      }
    }
  }
}

async function checkZip(distFiles, problems) {
  let zips = [];
  try {
    zips = (await readdir(artifactsDir)).filter((name) => name.endsWith(".zip"));
  } catch {
    zips = [];
  }
  if (zips.length === 0) {
    console.log(
      "verify:package note: no artifacts/*.zip found; ZIP checks skipped (run npm run package)",
    );
    return;
  }
  if (zips.length > 1) {
    problems.push(`expected at most one ZIP in artifacts/, found ${zips.length}`);
    return;
  }
  const zipPath = path.join(artifactsDir, zips[0]);
  const tmp = path.join(logsDir, "verify-zip-tmp");
  await rm(tmp, { recursive: true, force: true });
  await mkdir(tmp, { recursive: true });
  const unzip = spawnSync("unzip", ["-q", zipPath, "-d", tmp], { stdio: "ignore" });
  if (unzip.status !== 0) {
    problems.push(`could not unzip ${zips[0]} (exit ${unzip.status})`);
    return;
  }
  const zipFiles = await collectFiles(tmp);
  const distSet = new Set(distFiles.map((file) => path.relative(distDir, file)));
  const zipSet = new Set(zipFiles.map((file) => path.relative(tmp, file)));
  for (const name of zipSet) {
    if (!distSet.has(name)) problems.push(`ZIP contains file absent from dist/: ${name}`);
  }
  for (const name of distSet) {
    if (!zipSet.has(name)) problems.push(`ZIP is missing dist file: ${name}`);
  }
  for (const name of zipSet) {
    if (name.endsWith(".map")) problems.push(`ZIP contains a source map: ${name}`);
  }
  await scanForForbidden(zipFiles, tmp, `ZIP ${zips[0]}`, problems);
  const zipManifest = await readFile(path.join(tmp, "manifest.json"), "utf8");
  const distManifest = await readFile(path.join(distDir, "manifest.json"), "utf8");
  if (zipManifest !== distManifest) {
    problems.push("ZIP manifest.json differs from the freshly built dist/manifest.json");
  }
  await rm(tmp, { recursive: true, force: true });
}

async function main() {
  await buildProduction();
  const files = await collectFiles(distDir);
  const problems = [];
  await scanForForbidden(files, rootDir, "dist", problems);
  const manifest = JSON.parse(await readFile(path.join(distDir, "manifest.json"), "utf8"));
  const docs = await readFile(path.join(rootDir, "docs", "permissions.md"), "utf8");
  checkManifestDocRows(manifest, docs, problems);
  await checkZip(files, problems);
  if (problems.length > 0) {
    console.error("verify:package FAILED");
    for (const problem of problems) console.error(`- ${problem}`);
    process.exit(1);
  }
  console.log(
    `verify:package OK (${files.length} runtime files, manifest matches docs/permissions.md, no forbidden strings)`,
  );
}

await main();

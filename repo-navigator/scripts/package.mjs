#!/usr/bin/env node
/**
 * `package` (P18): production build, then a Web Store ZIP of runtime files
 * only in artifacts/. Source maps never ship (production builds don't emit
 * any); the ZIP is re-validated by `verify:package`.
 */
import { spawnSync } from "node:child_process";
import { mkdir, readdir, readFile, rm } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(rootDir, "dist");
const artifactsDir = path.join(rootDir, "artifacts");

async function collectFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await collectFiles(full)));
    else files.push(full);
  }
  return files;
}

const build = spawnSync("node", ["scripts/build.mjs", "--production"], {
  cwd: rootDir,
  stdio: "inherit",
});
if (build.status !== 0) process.exit(build.status ?? 1);

const files = await collectFiles(distDir);
const maps = files.filter((file) => file.endsWith(".map"));
if (maps.length > 0) {
  console.error("package FAILED: source maps present in dist/");
  for (const file of maps) console.error(`- ${path.relative(rootDir, file)}`);
  process.exit(1);
}

const pkg = JSON.parse(await readFile(path.join(rootDir, "package.json"), "utf8"));
await rm(artifactsDir, { recursive: true, force: true });
await mkdir(artifactsDir, { recursive: true });
const zipPath = path.join(artifactsDir, `repo-navigator-for-github-v${pkg.version}.zip`);

const zip = spawnSync("zip", ["-q", "-r", zipPath, "."], { cwd: distDir, stdio: "inherit" });
if (zip.status !== 0) {
  console.error("package FAILED: zip command returned", zip.status);
  process.exit(zip.status ?? 1);
}

console.log(`package OK -> ${path.relative(rootDir, zipPath)} (${files.length} files)`);

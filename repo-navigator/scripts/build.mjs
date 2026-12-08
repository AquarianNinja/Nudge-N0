import { build, context } from "esbuild";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const rootDir = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const distDir = path.join(rootDir, "dist");
const tmpDir = path.join(rootDir, ".logs", "build-tmp");

const production = process.argv.includes("--production");
const watch = process.argv.includes("--watch");
const e2e = process.argv.includes("--e2e");

const pkg = JSON.parse(await readFile(path.join(rootDir, "package.json"), "utf8"));

/**
 * Test-only API base (D9): the E2E build sets it to the local mock API origin.
 * Development builds leave it empty; production builds replace it with the
 * literal `undefined` so the flag string never ships (verify:package proves it).
 */
const testApiBaseDefine = {
  REPO_NAVIGATOR_TEST_API_BASE: e2e
    ? JSON.stringify("http://127.0.0.1:4545")
    : production
      ? "undefined"
      : '""',
};

const commonOptions = {
  bundle: true,
  sourcemap: production ? false : "inline",
  logLevel: "warning",
  target: ["chrome110"],
  define: testApiBaseDefine,
  absWorkingDir: rootDir,
};

const entryPoints = [
  { in: "src/content/bootstrap.ts", out: "content/content-script" },
  { in: "src/background/service-worker.ts", out: "background/service-worker" },
  { in: "src/options/options.ts", out: "options/options" },
];

async function writeManifest() {
  await mkdir(tmpDir, { recursive: true });
  await build({
    ...commonOptions,
    entryPoints: ["src/manifest.ts"],
    outdir: tmpDir,
    format: "esm",
    write: true,
  });
  const mod = await import(path.join(tmpDir, "manifest.js").replace(/^file:/, "file://"));
  const manifest = mod.buildManifest(pkg.version, { e2e });
  await mkdir(distDir, { recursive: true });
  await writeFile(path.join(distDir, "manifest.json"), JSON.stringify(manifest, null, 2));
  await rm(tmpDir, { recursive: true, force: true });
}

async function writeOptionsHtml() {
  const html = await readFile(path.join(rootDir, "src", "options", "options.html"), "utf8");
  await mkdir(path.join(distDir, "options"), { recursive: true });
  await writeFile(path.join(distDir, "options", "options.html"), html);
}

async function buildAll() {
  await rm(distDir, { recursive: true, force: true });
  await Promise.all([writeManifest(), writeOptionsHtml()]);
  await build({
    ...commonOptions,
    entryPoints,
    outdir: distDir,
    format: "esm",
    minify: production,
  });
}

if (watch) {
  const ctx = await context({
    ...commonOptions,
    entryPoints,
    outdir: distDir,
    format: "esm",
  });
  await ctx.watch(async () => {
    await writeManifest();
  });
  console.log("watching for changes…");
} else {
  await buildAll();
  console.log(`build complete (${production ? "production" : "development"}) → dist/`);
}

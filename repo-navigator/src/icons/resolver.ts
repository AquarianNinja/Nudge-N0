/**
 * Pure icon-key resolution per spec/05: basename, extension, relative path,
 * isDirectory and optional parent folder in, semantic icon key out. No DOM.
 */
export type IconKey =
  | "folder"
  | "folder-open"
  | "folder-github"
  | "folder-src"
  | "folder-test"
  | "folder-docs"
  | "file"
  | "js"
  | "ts"
  | "json"
  | "yaml"
  | "toml"
  | "xml"
  | "csv"
  | "html"
  | "css"
  | "markdown"
  | "text"
  | "image"
  | "svg"
  | "archive"
  | "lock"
  | "license"
  | "readme"
  | "git"
  | "config"
  | "dockerfile"
  | "makefile"
  | "ci"
  | "test"
  | "python"
  | "ruby"
  | "go"
  | "rust"
  | "java"
  | "c"
  | "csharp"
  | "php"
  | "shell"
  | "sql"
  | "graphql"
  | "vue"
  | "svelte"
  | "pdf";

export interface IconInput {
  name: string;
  path: string;
  isDirectory: boolean;
  /** Optional immediate parent folder name, when known. */
  parentFolder?: string | null;
}

const FOLDER_NAMES: Record<string, IconKey> = {
  ".github": "folder-github",
  src: "folder-src",
  source: "folder-src",
  lib: "folder-src",
  test: "folder-test",
  tests: "folder-test",
  spec: "folder-test",
  specs: "folder-test",
  __tests__: "folder-test",
  e2e: "folder-test",
  docs: "folder-docs",
  doc: "folder-docs",
  documentation: "folder-docs",
};

const EXACT_FILES: Record<string, IconKey> = {
  dockerfile: "dockerfile",
  makefile: "makefile",
  license: "license",
  licence: "license",
  "license.md": "license",
  "license.txt": "license",
  readme: "readme",
  "readme.md": "readme",
  "readme.txt": "readme",
  contributing: "readme",
  "contributing.md": "readme",
  changelog: "markdown",
  "changelog.md": "markdown",
  codeowners: "config",
  ".gitignore": "git",
  ".gitattributes": "git",
  ".gitmodules": "git",
  ".gitkeep": "git",
  ".editorconfig": "config",
  ".npmrc": "config",
  ".nvmrc": "config",
  ".eslintrc": "config",
  ".prettierrc": "config",
  ".babelrc": "config",
  "go.mod": "go",
  "go.sum": "lock",
  "cargo.lock": "lock",
  "package-lock.json": "lock",
  "yarn.lock": "lock",
  "pnpm-lock.yaml": "lock",
  "gemfile.lock": "lock",
  "poetry.lock": "lock",
  "composer.lock": "lock",
};

const EXTENSIONS: Record<string, IconKey> = {
  js: "js",
  mjs: "js",
  cjs: "js",
  jsx: "js",
  ts: "ts",
  tsx: "ts",
  mts: "ts",
  cts: "ts",
  json: "json",
  jsonc: "json",
  json5: "json",
  yml: "yaml",
  yaml: "yaml",
  toml: "toml",
  xml: "xml",
  csv: "csv",
  tsv: "csv",
  html: "html",
  htm: "html",
  css: "css",
  scss: "css",
  sass: "css",
  less: "css",
  md: "markdown",
  markdown: "markdown",
  mdx: "markdown",
  txt: "text",
  rtf: "text",
  log: "text",
  png: "image",
  jpg: "image",
  jpeg: "image",
  gif: "image",
  webp: "image",
  bmp: "image",
  ico: "image",
  tiff: "image",
  svg: "svg",
  zip: "archive",
  tar: "archive",
  gz: "archive",
  tgz: "archive",
  bz2: "archive",
  xz: "archive",
  "7z": "archive",
  rar: "archive",
  py: "python",
  pyi: "python",
  rb: "ruby",
  go: "go",
  rs: "rust",
  java: "java",
  c: "c",
  h: "c",
  cpp: "c",
  cc: "c",
  cxx: "c",
  hpp: "c",
  hh: "c",
  cs: "csharp",
  php: "php",
  sh: "shell",
  bash: "shell",
  zsh: "shell",
  fish: "shell",
  sql: "sql",
  graphql: "graphql",
  gql: "graphql",
  vue: "vue",
  svelte: "svelte",
  pdf: "pdf",
};

const TEST_DIR_SEGMENTS = new Set([
  "test",
  "tests",
  "spec",
  "specs",
  "__tests__",
  "e2e",
  "cypress",
]);
const TEST_NAME = /\.(test|spec)\.[^.]+$/;

/**
 * Lowercases for lookups; treats `.d.ts` and `.test.ts` as TypeScript-family
 * names, and lets exact file names and path patterns win over extensions.
 */
export function resolveIconKey(input: IconInput): IconKey {
  const name = input.name.trim();
  const lowerName = name.toLowerCase();
  const lowerPath = input.path.toLowerCase();

  if (input.isDirectory) {
    return FOLDER_NAMES[lowerName] ?? "folder";
  }

  const exact = EXACT_FILES[lowerName];
  if (exact) return exact;

  const segments = lowerPath.split("/");
  if (segments[0] === ".github") return "ci";
  if (segments.slice(0, -1).some((segment) => TEST_DIR_SEGMENTS.has(segment))) return "test";
  if (TEST_NAME.test(lowerName)) return "test";

  if (input.parentFolder && TEST_DIR_SEGMENTS.has(input.parentFolder.toLowerCase())) {
    return "test";
  }

  const dot = lowerName.lastIndexOf(".");
  if (dot > 0) {
    const extension = lowerName.slice(dot + 1);
    const byExtension = EXTENSIONS[extension];
    if (byExtension) return byExtension;
  }

  return "file";
}

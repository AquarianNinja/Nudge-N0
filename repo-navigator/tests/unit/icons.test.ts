import { describe, expect, it } from "vitest";
import { resolveIconKey } from "../../src/icons/resolver.js";
import { ICON_THEME } from "../../src/icons/theme.js";

function key(name: string, path: string, isDirectory = false): string {
  return resolveIconKey({ name, path, isDirectory });
}

describe("resolveIconKey", () => {
  it("resolves dotfiles by exact name", () => {
    expect(key(".gitignore", ".gitignore")).toBe("git");
    expect(key(".editorconfig", ".editorconfig")).toBe("config");
    expect(key(".gitmodules", ".gitmodules")).toBe("git");
    expect(key(".npmrc", ".npmrc")).toBe("config");
  });

  it("resolves multi-dot names by the real extension", () => {
    expect(key(".d.ts", "types/.d.ts")).toBe("ts");
    expect(key(".test.ts", "src/app.test.ts")).toBe("test");
    expect(key(".spec.js", "src/app.spec.js")).toBe("test");
    expect(key("app.d.ts", "app.d.ts")).toBe("ts");
  });

  it("is case-insensitive", () => {
    expect(key("README.MD", "README.MD")).toBe("readme");
    expect(key("App.TS", "src/App.TS")).toBe("ts");
    expect(key("DOCKERFILE", "DOCKERFILE")).toBe("dockerfile");
    expect(key("Makefile", "Makefile")).toBe("makefile");
    expect(key("LICENSE", "LICENSE")).toBe("license");
  });

  it("falls back to the generic file icon for unknown types", () => {
    expect(key("photo.xyz", "img/photo.xyz")).toBe("file");
    expect(key("data.bin", "data.bin")).toBe("file");
    expect(key("Makefile.txt", "Makefile.txt")).not.toBe("makefile");
  });

  it("resolves special folders", () => {
    expect(key("src", "src", true)).toBe("folder-src");
    expect(key("docs", "docs", true)).toBe("folder-docs");
    expect(key(".github", ".github", true)).toBe("folder-github");
    expect(key("tests", "tests", true)).toBe("folder-test");
    expect(key("__tests__", "__tests__", true)).toBe("folder-test");
    expect(key("components", "components", true)).toBe("folder");
  });

  it("applies path patterns for CI and test directories", () => {
    expect(key("ci.yml", ".github/workflows/ci.yml")).toBe("ci");
    expect(key("deploy.yaml", ".github/workflows/deploy.yaml")).toBe("ci");
    expect(key("helper.ts", "tests/helper.ts")).toBe("test");
    expect(key("login.spec.ts", "e2e/login.spec.ts")).toBe("test");
  });

  it("covers the main language and format families", () => {
    expect(key("index.js", "index.js")).toBe("js");
    expect(key("app.tsx", "app.tsx")).toBe("ts");
    expect(key("data.json", "data.json")).toBe("json");
    expect(key("ci.yml", "ci.yml")).toBe("yaml");
    expect(key("Cargo.toml", "Cargo.toml")).toBe("toml");
    expect(key("page.html", "page.html")).toBe("html");
    expect(key("style.scss", "style.scss")).toBe("css");
    expect(key("notes.md", "notes.md")).toBe("markdown");
    expect(key("logo.svg", "logo.svg")).toBe("svg");
    expect(key("photo.png", "photo.png")).toBe("image");
    expect(key("bundle.zip", "bundle.zip")).toBe("archive");
    expect(key("package-lock.json", "package-lock.json")).toBe("lock");
    expect(key("main.py", "main.py")).toBe("python");
    expect(key("main.go", "main.go")).toBe("go");
    expect(key("lib.rs", "lib.rs")).toBe("rust");
    expect(key("run.sh", "run.sh")).toBe("shell");
    expect(key("query.graphql", "query.graphql")).toBe("graphql");
    expect(key("doc.pdf", "doc.pdf")).toBe("pdf");
    expect(key("main.cpp", "main.cpp")).toBe("c");
  });

  it("has a theme glyph for every resolvable key", () => {
    expect(Object.keys(ICON_THEME).length).toBeGreaterThanOrEqual(40);
    expect(Object.keys(ICON_THEME).length).toBeLessThanOrEqual(60);
    for (const glyph of Object.values(ICON_THEME)) {
      expect(glyph.color).toMatch(/^#[0-9a-f]{6}$/);
      const shapes =
        (glyph.fills?.length ?? 0) + (glyph.strokes?.length ?? 0) + (glyph.dots?.length ?? 0);
      expect(shapes).toBeGreaterThan(0);
    }
  });
});

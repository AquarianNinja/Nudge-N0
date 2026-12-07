import { describe, expect, it } from "vitest";
import { BRAND } from "../../src/shared/brand.js";
import { buildManifest } from "../../src/manifest.js";

describe("manifest", () => {
  it("contains only the baseline manifest entries", () => {
    const manifest = buildManifest("1.2.3");
    expect(manifest.manifest_version).toBe(3);
    expect(manifest.version).toBe("1.2.3");
    expect(manifest.permissions).toEqual(["storage"]);
    expect(manifest.host_permissions).toEqual(["https://api.github.com/*"]);
    expect(manifest.content_scripts[0]?.matches).toEqual(["https://github.com/*"]);
    expect(manifest.background.type).toBe("module");
    expect(manifest.name).toBe(BRAND.name);
  });
});

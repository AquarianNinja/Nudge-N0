import { BRAND } from "./shared/brand.js";

/**
 * Manifest source of truth. `scripts/build.mjs` writes dist/manifest.json from
 * this file, taking the version from package.json. Baseline permissions only —
 * anything more needs user approval (spec/07) and a row in docs/permissions.md.
 */
export interface Manifest {
  manifest_version: 3;
  name: string;
  version: string;
  description: string;
  minimum_chrome_version?: string;
  permissions: string[];
  host_permissions: string[];
  background: { service_worker: string; type: "module" };
  content_scripts: { matches: string[]; js: string[]; run_at: "document_idle" }[];
  options_page: string;
}

export interface ManifestOptions {
  /** E2E builds only: grants the local mock API origin (D9). Never shipped. */
  e2e?: boolean;
}

export function buildManifest(version: string, options: ManifestOptions = {}): Manifest {
  const hostPermissions = ["https://api.github.com/*"];
  if (options.e2e) hostPermissions.push("http://127.0.0.1:4545/*");
  return {
    manifest_version: 3,
    name: BRAND.name,
    version,
    description: BRAND.description,
    permissions: ["storage"],
    host_permissions: hostPermissions,
    background: {
      service_worker: "background/service-worker.js",
      type: "module",
    },
    content_scripts: [
      {
        matches: ["https://github.com/*"],
        js: ["content/content-script.js"],
        run_at: "document_idle",
      },
    ],
    options_page: "options/options.html",
  };
}

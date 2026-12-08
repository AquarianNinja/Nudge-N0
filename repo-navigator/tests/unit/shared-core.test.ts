import { describe, expect, it } from "vitest";

import { isSerializedError, serializeError } from "../../src/shared/errors";
import { validateRequest } from "../../src/shared/messages";
import { err, isErr, isOk, ok } from "../../src/shared/result";
import {
  DEFAULT_SETTINGS,
  SETTINGS_SCHEMA_VERSION,
  isFailureEnvelope,
  isPullRequestFileStatus,
  isResolvedRef,
  isResultEnvelope,
  migrateSettings,
} from "../../src/shared/settings";

describe("message validators", () => {
  it("accepts a valid RESOLVE_REF request", () => {
    expect(
      validateRequest({
        type: "RESOLVE_REF",
        host: "github.com",
        owner: "octocat",
        repo: "hello-world",
        refText: "feature/foo",
      }),
    ).toEqual({
      type: "RESOLVE_REF",
      host: "github.com",
      owner: "octocat",
      repo: "hello-world",
      refText: "feature/foo",
    });
  });

  it("accepts a GET_STATUS request with no other fields", () => {
    expect(validateRequest({ type: "GET_STATUS" })).toEqual({ type: "GET_STATUS" });
  });

  it("accepts a null refText", () => {
    const request = validateRequest({
      type: "RESOLVE_REF",
      host: "github.com",
      owner: "octocat",
      repo: "hello-world",
      refText: null,
    });
    expect(request).not.toBeNull();
    expect(request && request.type === "RESOLVE_REF" ? request.refText : undefined).toBeNull();
  });

  it("rejects unknown message types", () => {
    expect(validateRequest({ type: "STEAL_TOKEN", host: "github.com" })).toBeNull();
  });

  it("rejects malformed requests", () => {
    expect(
      validateRequest({ type: "RESOLVE_REF", host: "", owner: "octocat", repo: "hello-world" }),
    ).toBeNull();
    expect(
      validateRequest({
        type: "GET_PULL_REQUEST_FILES",
        host: "github.com",
        owner: "octocat",
        repo: "hello-world",
        pullNumber: -1,
      }),
    ).toBeNull();
    expect(
      validateRequest({
        type: "GET_PULL_REQUEST_FILES",
        host: "github.com",
        owner: "octocat",
        repo: "hello-world",
        pullNumber: 1.5,
      }),
    ).toBeNull();
    expect(validateRequest(null)).toBeNull();
    expect(validateRequest("PING")).toBeNull();
  });

  it("accepts a GET_DIRECTORY_TREE request with slashed branch and SHAs", () => {
    const request = validateRequest({
      type: "GET_DIRECTORY_TREE",
      host: "github.com",
      owner: "octocat",
      repo: "hello-world",
      treeSha: "aabbccddeeff00112233445566778899aabbccdd",
      ref: {
        kind: "branch",
        name: "feature/foo",
        commitSha: "1234567890abcdef1234567890abcdef12345678",
        treeSha: "aabbccddeeff00112233445566778899aabbccdd",
      },
    });
    expect(request).not.toBeNull();
    expect(request?.type).toBe("GET_DIRECTORY_TREE");
  });
});

describe("error taxonomy", () => {
  it("round-trips a serialized rate-limit error", () => {
    const error = serializeError("rate_limited", "limit reached", {
      resetAt: "2026-12-07T13:00:00Z",
      httpStatus: 429,
    });
    expect(isSerializedError(error)).toBe(true);
    expect(error.code).toBe("rate_limited");
    expect(error.resetAt).toBe("2026-12-07T13:00:00Z");
    expect(error.httpStatus).toBe(429);
  });

  it("rejects unknown codes and non-objects", () => {
    expect(isSerializedError({ code: "not_a_code", message: "x" })).toBe(false);
    expect(isSerializedError(null)).toBe(false);
    expect(isSerializedError("rate_limited")).toBe(false);
  });
});

describe("result helpers", () => {
  it("narrows ok and err", () => {
    const success = ok(42);
    expect(isOk(success)).toBe(true);
    expect(isErr(success)).toBe(false);
    const failure = err(new Error("boom"));
    expect(isErr(failure)).toBe(true);
    expect(isOk(failure)).toBe(false);
  });
});

describe("envelope and payload validators", () => {
  it("detects result envelopes", () => {
    expect(isResultEnvelope({ ok: true })).toBe(true);
    expect(isResultEnvelope({ ok: false })).toBe(true);
    expect(isResultEnvelope({})).toBe(false);
    expect(isResultEnvelope(null)).toBe(false);
  });

  it("detects failure envelopes", () => {
    expect(
      isFailureEnvelope({
        ok: false,
        error: { code: "not_found_or_no_access", message: "missing" },
      }),
    ).toBe(true);
    expect(
      isFailureEnvelope({
        ok: true,
        error: { code: "not_found_or_no_access", message: "missing" },
      }),
    ).toBe(false);
    expect(isFailureEnvelope({ ok: false, error: {} })).toBe(false);
  });

  it("detects resolved refs", () => {
    expect(
      isResolvedRef({ kind: "branch", name: "main", commitSha: "1234567", treeSha: "abcdef1" }),
    ).toBe(true);
    expect(isResolvedRef({ kind: "release", name: "main" })).toBe(false);
    expect(isResolvedRef(null)).toBe(false);
  });

  it("detects PR file statuses", () => {
    expect(isPullRequestFileStatus("copied")).toBe(true);
    expect(isPullRequestFileStatus("changed")).toBe(true);
    expect(isPullRequestFileStatus("unchanged")).toBe(true);
    expect(isPullRequestFileStatus("moved")).toBe(false);
  });
});

describe("settings migration", () => {
  it("keeps defaults stable", () => {
    expect(migrateSettings(structuredClone(DEFAULT_SETTINGS))).toEqual(DEFAULT_SETTINGS);
  });

  it("falls back to defaults for unusable input", () => {
    expect(migrateSettings(undefined)).toEqual(DEFAULT_SETTINGS);
    expect(migrateSettings("garbage")).toEqual(DEFAULT_SETTINGS);
    expect(migrateSettings({ schemaVersion: SETTINGS_SCHEMA_VERSION + 1 })).toEqual(
      DEFAULT_SETTINGS,
    );
  });

  it("migrates a legacy shape and clamps out-of-range values", () => {
    const migrated = migrateSettings({
      schemaVersion: 0,
      sidebarWidth: 99999,
      cacheSizeBytes: 1,
      showDotFiles: "yes",
      compactRows: true,
      keyboardShortcuts: { toggleSidebar: "" },
    });
    expect(migrated.schemaVersion).toBe(SETTINGS_SCHEMA_VERSION);
    expect(migrated.sidebarWidth).toBe(640);
    expect(migrated.cacheSizeBytes).toBeGreaterThanOrEqual(16 * 1024 * 1024);
    expect(migrated.showDotFiles).toBe(DEFAULT_SETTINGS.showDotFiles);
    expect(migrated.compactRows).toBe(true);
    expect(migrated.keyboardShortcuts.toggleSidebar).toBe(
      DEFAULT_SETTINGS.keyboardShortcuts.toggleSidebar,
    );
  });
});

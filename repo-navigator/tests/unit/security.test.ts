import { describe, expect, it } from "vitest";

import { el } from "../../src/content/dom";
import { safeExternalUrl } from "../../src/content/tree/urls";
import { redactText } from "../../src/background/api/redact";

describe("URL-scheme injection guard", () => {
  const fallback = "https://github.com/octocat/hello-world/tree/main/sub";

  it("keeps https github.com URLs from API data", () => {
    expect(safeExternalUrl("https://github.com/octo/repo", fallback)).toBe(
      "https://github.com/octo/repo",
    );
  });

  it("rejects javascript:, data:, http:, and foreign hosts", () => {
    expect(safeExternalUrl("javascript:alert(1)", fallback)).toBe(fallback);
    expect(safeExternalUrl("JAVASCRIPT:alert(1)", fallback)).toBe(fallback);
    expect(safeExternalUrl("data:text/html,<script>alert(1)</script>", fallback)).toBe(fallback);
    expect(safeExternalUrl("http://github.com/octo/repo", fallback)).toBe(fallback);
    expect(safeExternalUrl("https://evil.example/octo/repo", fallback)).toBe(fallback);
  });

  it("rejects garbage input", () => {
    expect(safeExternalUrl("not a url", fallback)).toBe(fallback);
    expect(safeExternalUrl("", fallback)).toBe(fallback);
  });
});

describe("hostile names never become markup", () => {
  it("renders children as text nodes, never HTML", () => {
    const hostile = "<img src=x onerror=window.__pwned=1>";
    const anchor = el("a", { href: "https://github.com/octocat/hello-world" }, [hostile]);
    expect(anchor.querySelector("img")).toBeNull();
    expect(anchor.childNodes).toHaveLength(1);
    expect(anchor.childNodes[0]?.nodeType).toBe(Node.TEXT_NODE);
    expect(anchor.textContent).toBe(hostile);
  });

  it("does not parse entities in text children", () => {
    const anchor = el("span", {}, ["&lt;script&gt;alert(1)&lt;/script&gt;"]);
    expect(anchor.querySelector("script")).toBeNull();
    expect(anchor.textContent).toBe("&lt;script&gt;alert(1)&lt;/script&gt;");
  });

  it("keeps attribute-injected values inert (setAttribute never executes)", () => {
    const anchor = el("a", {
      "data-path": '" onmouseover="alert(1)',
      href: "https://github.com/octocat/hello-world",
    });
    expect(anchor.getAttribute("data-path")).toBe('" onmouseover="alert(1)');
    expect(anchor.getAttribute("onmouseover")).toBeNull();
  });
});

describe("token material never reaches logs", () => {
  it("redacts token-shaped strings in text", () => {
    const redacted = redactText("Authorization: Bearer ghp_1234567890abcdefABCDEF12 done");
    expect(redacted).not.toContain("ghp_1234567890abcdefABCDEF12");
  });

  it("redacts a raw fine-grained token", () => {
    const token = "github_pat_11AAAAAAA0_abcdef1234567890abcdef1234567890abc";
    expect(redactText(`token=${token}`)).not.toContain(token);
  });
});

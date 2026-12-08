import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  isTypingTarget,
  matchesShortcut,
  parseShortcut,
} from "../../src/content/sidebar/shortcuts.js";
import {
  createSidebarShell,
  SIDEBAR_HOST_ID,
  type SidebarShell,
} from "../../src/content/sidebar/shell.js";
import { SIDEBAR_WIDTH_MAX, SIDEBAR_WIDTH_MIN } from "../../src/shared/settings.js";

describe("shortcut parsing", () => {
  it("parses modifier combinations", () => {
    expect(parseShortcut("Ctrl+Shift+E")).toEqual({
      key: "e",
      ctrl: true,
      shift: true,
      alt: false,
      meta: false,
    });
    expect(parseShortcut("meta+p")).toEqual({
      key: "p",
      ctrl: false,
      shift: false,
      alt: false,
      meta: true,
    });
    expect(parseShortcut("Escape")).toEqual({
      key: "escape",
      ctrl: false,
      shift: false,
      alt: false,
      meta: false,
    });
  });

  it("rejects empty and malformed shortcuts", () => {
    expect(parseShortcut("")).toBeNull();
    expect(parseShortcut("Ctrl")).toBeNull();
    expect(parseShortcut("Ctrl+X+A")).toBeNull();
  });

  it("matches key events including case", () => {
    const shortcut = parseShortcut("Ctrl+Shift+E")!;
    expect(
      matchesShortcut(
        new KeyboardEvent("keydown", { key: "E", ctrlKey: true, shiftKey: true }),
        shortcut,
      ),
    ).toBe(true);
    expect(
      matchesShortcut(
        new KeyboardEvent("keydown", { key: "e", ctrlKey: true, shiftKey: true }),
        shortcut,
      ),
    ).toBe(true);
    expect(
      matchesShortcut(new KeyboardEvent("keydown", { key: "e", ctrlKey: true }), shortcut),
    ).toBe(false);
  });

  it("detects typing targets", () => {
    document.body.innerHTML = "";
    const input = document.createElement("input");
    const textArea = document.createElement("textarea");
    const div = document.createElement("div");
    expect(isTypingTarget(input)).toBe(true);
    expect(isTypingTarget(textArea)).toBe(true);
    expect(isTypingTarget(div)).toBe(false);
    div.contentEditable = "true";
    expect(isTypingTarget(div)).toBe(true);
  });
});

describe("sidebar shell", () => {
  let shell: SidebarShell;
  const widthChanges: number[] = [];
  const toggles: boolean[] = [];

  beforeEach(() => {
    document.body.innerHTML = "";
    widthChanges.length = 0;
    toggles.length = 0;
    shell = createSidebarShell({
      initialWidth: 320,
      initialOpen: true,
      onWidthChange: (width) => widthChanges.push(width),
      onToggle: (open) => toggles.push(open),
    });
    document.body.append(shell.host);
  });

  it("mounts a single host with a shadow root", () => {
    expect(document.querySelectorAll(`[id="${SIDEBAR_HOST_ID}"]`)).toHaveLength(1);
    expect(shell.host.shadowRoot).not.toBeNull();
    expect(shell.isOpen()).toBe(true);
  });

  it("clamps widths to the configured bounds", () => {
    shell.setWidth(10, { persist: false });
    expect(shell.host.style.width).toBe(`${SIDEBAR_WIDTH_MIN}px`);
    shell.setWidth(10_000, { persist: false });
    expect(shell.host.style.width).toBe(`${SIDEBAR_WIDTH_MAX}px`);
    shell.setWidth(400, { persist: false });
    expect(shell.host.style.width).toBe("400px");
  });

  it("resizes with arrow keys and persists through the callback", () => {
    const handle = shell.host.shadowRoot!.querySelector('[role="separator"]') as HTMLElement;
    handle.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true }));
    expect(widthChanges).toEqual([320 - 16]);
    handle.dispatchEvent(new KeyboardEvent("keydown", { key: "Home", bubbles: true }));
    expect(widthChanges.at(-1)).toBe(SIDEBAR_WIDTH_MIN);
  });

  it("toggles open state and reports it", () => {
    expect(shell.toggle()).toBe(false);
    expect(toggles).toEqual([false]);
    expect(shell.host.dataset.open).toBe("false");
    expect(shell.toggle()).toBe(true);
    expect(toggles).toEqual([false, true]);
  });

  it("updates header and indicator visibility", () => {
    shell.setHeader("octocat/hello-world", "main");
    const panel = shell.host.shadowRoot!;
    expect(panel.querySelector(".repo")!.textContent).toBe("octocat/hello-world");
    expect(panel.querySelector(".ref")!.textContent).toBe("ref: main");
    shell.setIndicators({ authText: "public", rateLimitText: "API 4990/5000", lazy: true });
    expect(panel.querySelector('[data-indicator="lazy"]')!.className).toContain("visible");
    expect(panel.querySelector('[data-indicator="auth"]')!.textContent).toBe("public");
  });

  it("shows states with retry and announces politely", () => {
    const retry = vi.fn();
    shell.setState("error", "Failed to load", retry);
    const status = shell.host.shadowRoot!.querySelector(".status") as HTMLElement;
    expect(status.textContent).toContain("Failed to load");
    const button = status.querySelector("button")!;
    button.dispatchEvent(new Event("click"));
    expect(retry).toHaveBeenCalledOnce();
    shell.setState("ready");
    expect(status.hidden).toBe(true);
    shell.announce("Sidebar ready");
    expect(shell.host.shadowRoot!.querySelector(".announcer")!.textContent).toBe("Sidebar ready");
  });

  it("dispose removes the host", () => {
    shell.dispose();
    expect(document.querySelectorAll(`[id="${SIDEBAR_HOST_ID}"]`)).toHaveLength(0);
  });
});

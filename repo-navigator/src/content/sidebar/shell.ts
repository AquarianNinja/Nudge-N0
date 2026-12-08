import { el } from "../dom.js";
import { SIDEBAR_CSS } from "./theme.js";
import { SIDEBAR_WIDTH_MAX, SIDEBAR_WIDTH_MIN } from "../../shared/settings.js";

export const SIDEBAR_HOST_ID = "repo-navigator-sidebar-host";

export type SidebarStateKind = "loading" | "empty" | "error" | "partial" | "ready";

export interface SidebarIndicators {
  lazy?: boolean;
  rateLimitText?: string | null;
  authText?: string | null;
}

export interface SidebarShellOptions {
  initialWidth: number;
  initialOpen: boolean;
  onWidthChange: (width: number) => void;
  onToggle: (open: boolean) => void;
}

export interface SidebarShell {
  host: HTMLElement;
  contentRoot: HTMLElement;
  isOpen(): boolean;
  setOpen(open: boolean): void;
  toggle(): boolean;
  setWidth(width: number, options?: { persist?: boolean }): void;
  setHeader(repo: string, ref: string | null): void;
  setIndicators(indicators: SidebarIndicators): void;
  setState(kind: SidebarStateKind, message?: string, onRetry?: () => void): void;
  announce(text: string): void;
  dispose(): void;
}

function clampWidth(width: number): number {
  if (!Number.isFinite(width)) return SIDEBAR_WIDTH_MIN;
  return Math.min(SIDEBAR_WIDTH_MAX, Math.max(SIDEBAR_WIDTH_MIN, Math.round(width)));
}

export function createSidebarShell(options: SidebarShellOptions): SidebarShell {
  let width = clampWidth(options.initialWidth);
  let open = options.initialOpen;
  let disposed = false;

  const announcer = el("div", { class: "announcer", "aria-live": "polite" });
  const repoName = el("span", { class: "repo" });
  const refName = el("span", { class: "ref" });
  const lazyIndicator = el("span", { class: "indicator", "data-indicator": "lazy" }, ["lazy"]);
  const rateIndicator = el("span", { class: "indicator", "data-indicator": "rate" });
  const authIndicator = el("span", { class: "indicator", "data-indicator": "auth" });

  const statusRegion = el("div", { class: "status", role: "status", "aria-live": "polite" });
  const contentRoot = el("div", { class: "content" });

  let retryButton: HTMLButtonElement | null = null;

  const collapseButton = el(
    "button",
    {
      type: "button",
      class: "collapse",
      "aria-label": "Collapse sidebar",
      "aria-expanded": open ? "true" : "false",
      onclick: () => toggle(),
    },
    ["\u2039"],
  );

  const header = el("div", { class: "header", "data-testid": "sidebar-header" }, [
    el("div", { class: "titles" }, [repoName, refName]),
    el("div", { class: "indicators" }, [lazyIndicator, rateIndicator, authIndicator]),
    collapseButton,
  ]);

  const resizeHandle = el("div", {
    class: "resize-handle",
    role: "separator",
    "aria-orientation": "vertical",
    "aria-label": "Resize sidebar",
    tabindex: "0",
  });

  const panel = el("div", { class: "sidebar", "data-testid": "sidebar-panel" }, [
    header,
    statusRegion,
    contentRoot,
  ]);

  const host = el("div", { id: SIDEBAR_HOST_ID, "data-repo-navigator-ui": "sidebar" });
  const shadow = host.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = SIDEBAR_CSS;
  shadow.append(style, panel, resizeHandle, announcer);

  function applyOpenState(): void {
    host.dataset.open = open ? "true" : "false";
    collapseButton.setAttribute("aria-expanded", open ? "true" : "false");
    collapseButton.setAttribute("aria-label", open ? "Collapse sidebar" : "Expand sidebar");
    collapseButton.textContent = open ? "\u2039" : "\u203a";
    applyPageOffset();
  }

  let previousMargin: string | null = null;
  function applyPageOffset(): void {
    const body = document.body;
    if (!body) return;
    if (previousMargin === null) previousMargin = body.style.marginRight ?? "";
    body.style.marginRight = open ? `${width}px` : previousMargin;
  }

  function applyWidth(): void {
    host.style.width = `${width}px`;
    resizeHandle.setAttribute("aria-valuenow", String(width));
    resizeHandle.setAttribute("aria-valuemin", String(SIDEBAR_WIDTH_MIN));
    resizeHandle.setAttribute("aria-valuemax", String(SIDEBAR_WIDTH_MAX));
    if (open) applyPageOffset();
  }

  function setWidth(next: number, persistOptions?: { persist?: boolean }): void {
    width = clampWidth(next);
    applyWidth();
    if (persistOptions?.persist !== false) options.onWidthChange(width);
  }

  function setOpen(next: boolean): void {
    open = next;
    applyOpenState();
    options.onToggle(open);
  }

  function toggle(): boolean {
    setOpen(!open);
    return open;
  }

  function setHeader(repo: string, ref: string | null): void {
    repoName.textContent = repo;
    refName.textContent = ref ? `ref: ${ref}` : "";
  }

  function setIndicators(indicators: SidebarIndicators): void {
    lazyIndicator.classList.toggle("visible", indicators.lazy === true);
    if (indicators.rateLimitText !== undefined) {
      rateIndicator.textContent = indicators.rateLimitText ?? "";
      rateIndicator.classList.toggle("visible", Boolean(indicators.rateLimitText));
    }
    if (indicators.authText !== undefined) {
      authIndicator.textContent = indicators.authText ?? "";
      authIndicator.classList.toggle("visible", Boolean(indicators.authText));
    }
  }

  function setState(kind: SidebarStateKind, message?: string, onRetry?: () => void): void {
    if (retryButton) {
      retryButton.remove();
      retryButton = null;
    }
    if (kind === "ready") {
      statusRegion.hidden = true;
      statusRegion.textContent = "";
      return;
    }
    statusRegion.hidden = false;
    statusRegion.className = `status ${kind === "error" ? "error" : ""}`.trim();
    statusRegion.textContent = message ?? "";
    if (kind === "error" && onRetry) {
      retryButton = el("button", { type: "button", class: "retry", onclick: () => onRetry() }, [
        "Retry",
      ]);
      statusRegion.append(retryButton);
    }
  }

  function announce(text: string): void {
    announcer.textContent = "";
    announcer.textContent = text;
  }

  function onPointerDown(event: PointerEvent): void {
    if (disposed || event.button !== 0) return;
    event.preventDefault();
    const startX = event.clientX;
    const startWidth = width;
    const move = (moveEvent: PointerEvent): void => {
      setWidth(startWidth + (startX - moveEvent.clientX), { persist: false });
    };
    const up = (): void => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      options.onWidthChange(width);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  }

  function onKeyDown(event: KeyboardEvent): void {
    if (disposed) return;
    let next: number | null = null;
    if (event.key === "ArrowLeft") next = width - 16;
    else if (event.key === "ArrowRight") next = width + 16;
    else if (event.key === "Home") next = SIDEBAR_WIDTH_MIN;
    else if (event.key === "End") next = SIDEBAR_WIDTH_MAX;
    if (next === null) return;
    event.preventDefault();
    setWidth(next);
  }

  resizeHandle.addEventListener("pointerdown", onPointerDown);
  resizeHandle.addEventListener("keydown", onKeyDown);

  host.dataset.open = open ? "true" : "false";
  applyWidth();
  applyOpenState();

  return {
    host,
    contentRoot,
    isOpen: () => open,
    setOpen,
    toggle,
    setWidth,
    setHeader,
    setIndicators,
    setState,
    announce,
    dispose(): void {
      disposed = true;
      resizeHandle.removeEventListener("pointerdown", onPointerDown);
      resizeHandle.removeEventListener("keydown", onKeyDown);
      if (document.body && previousMargin !== null) {
        document.body.style.marginRight = previousMargin;
        previousMargin = null;
      }
      host.remove();
    },
  };
}

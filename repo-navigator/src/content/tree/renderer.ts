import { el } from "../dom.js";
import { resolveIconKey, type IconKey } from "../../icons/resolver.js";
import { createIconElement } from "../../icons/renderer.js";
import type { FlatRow } from "./view-model.js";

export interface TreeRendererCallbacks {
  onToggle: (row: FlatRow) => void;
  onSelectionChange: (row: FlatRow) => void;
  onScroll: (scrollTop: number) => void;
}

export interface TreeRendererOptions {
  compactRows: boolean;
}

const ROW_HEIGHT = 28;
const COMPACT_ROW_HEIGHT = 22;
const OVERSCAN_ROWS = 8;

/**
 * Custom windowing per D6: a fixed row height, a spacer for the full height,
 * and a pool of absolutely-positioned anchor rows for the visible window.
 * Expanding a folder only patches the flat row list; the DOM is never fully
 * rebuilt.
 */
export class TreeRenderer {
  private readonly treeElement: HTMLElement;
  private readonly spacer: HTMLElement;
  private readonly callbacks: TreeRendererCallbacks;
  private rows: FlatRow[] = [];
  private rowHeight: number;
  private readonly rowPool = new Map<number, HTMLAnchorElement>();
  private focusedIndex = -1;
  private highlightedPath: string | null = null;
  private readonly folderStates = new Map<string, "loading" | "error">();
  private typeAheadBuffer = "";
  private typeAheadTimer: number | null = null;
  private disposed = false;

  constructor(
    container: HTMLElement,
    options: TreeRendererOptions,
    callbacks: TreeRendererCallbacks,
  ) {
    this.callbacks = callbacks;
    this.rowHeight = options.compactRows ? COMPACT_ROW_HEIGHT : ROW_HEIGHT;
    this.treeElement = el("div", {
      class: "tree",
      role: "tree",
      "aria-label": "Repository files",
    });
    this.spacer = el("div", { class: "tree-spacer" });
    this.treeElement.append(this.spacer);
    container.append(this.treeElement);
    this.treeElement.addEventListener("scroll", () => {
      this.renderWindow();
      this.callbacks.onScroll(this.treeElement.scrollTop);
    });
    this.treeElement.addEventListener("keydown", (event) => this.onKeyDown(event));
    this.treeElement.addEventListener("focusin", (event) => {
      const path = (event.target as HTMLElement).dataset?.path;
      if (!path) return;
      const index = this.rows.findIndex((row) => row.node.path === path);
      if (index >= 0) this.focusedIndex = index;
    });
  }

  setCompactRows(compact: boolean): void {
    this.rowHeight = compact ? COMPACT_ROW_HEIGHT : ROW_HEIGHT;
    this.setRows(this.rows, this.urlFor);
  }

  setRows(rows: FlatRow[], urlFor: (row: FlatRow) => string): void {
    this.urlFor = urlFor;
    const previousPath =
      this.focusedIndex >= 0 ? (this.rows[this.focusedIndex]?.node.path ?? null) : null;
    this.rows = rows;
    this.focusedIndex = previousPath ? rows.findIndex((row) => row.node.path === previousPath) : -1;
    this.spacer.style.height = `${rows.length * this.rowHeight}px`;
    this.renderWindow();
  }

  private urlFor: (row: FlatRow) => string = () => "#";

  setFolderState(path: string, state: "loading" | "error" | null): void {
    if (state === null) this.folderStates.delete(path);
    else this.folderStates.set(path, state);
    const index = this.rows.findIndex((row) => row.node.path === path);
    if (index >= 0) this.updateRow(index);
  }

  getHighlightedPath(): string | null {
    return this.highlightedPath;
  }

  getScrollTop(): number {
    return this.treeElement.scrollTop;
  }

  setScrollTop(top: number): void {
    this.treeElement.scrollTop = top;
    this.renderWindow();
  }

  highlight(path: string | null): void {
    this.highlightedPath = path;
    for (const [index, row] of this.rowPool) {
      const flatRow = this.rows[index];
      if (flatRow) {
        row.setAttribute("aria-selected", flatRow.node.path === path ? "true" : "false");
      }
    }
  }

  scrollToRow(path: string): void {
    const index = this.rows.findIndex((row) => row.node.path === path);
    if (index === -1) return;
    this.ensureVisible(index);
    this.focusIndex(index);
  }

  reveal(path: string): void {
    this.scrollToRow(path);
    const row = this.rowPool.get(this.rows.findIndex((candidate) => candidate.node.path === path));
    row?.scrollIntoView({ block: "nearest" });
  }

  focusTree(): void {
    this.focusIndex(this.focusedIndex >= 0 ? this.focusedIndex : 0);
  }

  private ensureVisible(index: number): void {
    const top = index * this.rowHeight;
    const bottom = top + this.rowHeight;
    if (top < this.treeElement.scrollTop) {
      this.treeElement.scrollTop = top;
    } else if (bottom > this.treeElement.scrollTop + this.treeElement.clientHeight) {
      this.treeElement.scrollTop = bottom - this.treeElement.clientHeight;
    }
  }

  private focusIndex(index: number): void {
    if (index < 0 || index >= this.rows.length) return;
    this.ensureVisible(index);
    this.renderWindow();
    const row = this.rowPool.get(index);
    if (row) {
      this.setTabindex(index);
      row.focus();
    }
    this.focusedIndex = index;
  }

  private setTabindex(focused: number): void {
    for (const [index, row] of this.rowPool) {
      row.tabIndex = index === focused ? 0 : -1;
    }
  }

  private readonly iconTemplates = new Map<string, SVGSVGElement>();

  private getIcon(key: IconKey, expanded: boolean): SVGSVGElement {
    const cacheKey = expanded && key === "folder" ? "folder-open" : key;
    let template = this.iconTemplates.get(cacheKey);
    if (!template) {
      template = createIconElement(cacheKey);
      this.iconTemplates.set(cacheKey, template);
    }
    return template.cloneNode(true) as SVGSVGElement;
  }

  private renderWindow(): void {
    if (this.disposed) return;
    const viewport = this.treeElement.clientHeight || 600;
    const scrollTop = this.treeElement.scrollTop;
    const first = Math.max(0, Math.floor(scrollTop / this.rowHeight) - OVERSCAN_ROWS);
    const last = Math.min(
      this.rows.length,
      Math.ceil((scrollTop + viewport) / this.rowHeight) + OVERSCAN_ROWS,
    );

    for (const [index, row] of this.rowPool) {
      if (index < first || index >= last) {
        row.remove();
        this.rowPool.delete(index);
      }
    }

    for (let index = first; index < last; index++) {
      if (this.rowPool.has(index)) {
        this.updateRow(index);
        continue;
      }
      const row = this.createRow(index);
      this.rowPool.set(index, row);
      this.spacer.append(row);
    }
    if (this.focusedIndex >= 0 && this.focusedIndex >= first && this.focusedIndex < last) {
      this.setTabindex(this.focusedIndex);
    }
  }

  private updateRow(index: number): void {
    const row = this.rowPool.get(index);
    const flatRow = this.rows[index];
    if (!row || !flatRow) return;
    row.style.top = `${index * this.rowHeight}px`;
    this.decorateRow(row, flatRow);
  }

  private createRow(index: number): HTMLAnchorElement {
    const flatRow = this.rows[index];
    if (!flatRow) return document.createElement("a");
    const row = el("a", {
      style: `top:${index * this.rowHeight}px`,
      class: "tree-row",
      role: "treeitem",
      href: this.urlFor(flatRow),
      "data-path": flatRow.node.path,
    });
    const toggle = el("span", { class: "row-toggle", "aria-hidden": "true" });
    const icon = el("span", { class: "row-icon", "data-icon": "" });
    const name = el("span", { class: "row-name" });
    const folderState = el("span", { class: "row-folder-state" });
    row.append(
      el("span", { class: "row-indent", style: `width:${flatRow.depth * 14}px` }),
      toggle,
      icon,
      name,
      folderState,
    );
    row.addEventListener("click", (event) => {
      if (flatRow.node.kind !== "directory") {
        this.callbacks.onSelectionChange(flatRow);
        return;
      }
      event.preventDefault();
      this.callbacks.onToggle(flatRow);
    });
    this.decorateRow(row, flatRow);
    return row;
  }

  private decorateRow(row: HTMLAnchorElement, flatRow: FlatRow): void {
    row.setAttribute("href", this.urlFor(flatRow));
    row.setAttribute("aria-level", String(flatRow.level));
    row.setAttribute("aria-setsize", String(flatRow.setSize));
    row.setAttribute("aria-posinset", String(flatRow.posInSet));
    if (flatRow.hasChildren) {
      row.setAttribute("aria-expanded", flatRow.expanded ? "true" : "false");
    } else {
      row.removeAttribute("aria-expanded");
    }
    row.setAttribute(
      "aria-selected",
      flatRow.node.path === this.highlightedPath ? "true" : "false",
    );
    const toggle = row.querySelector(".row-toggle") as HTMLElement;
    toggle.textContent = flatRow.expanded ? "\u25BE" : flatRow.hasChildren ? "\u25B8" : "";
    const icon = row.querySelector(".row-icon") as HTMLElement;
    const iconKey = resolveIconKey({
      name: flatRow.node.name,
      path: flatRow.node.path,
      isDirectory: flatRow.node.kind === "directory",
    });
    const expanded = flatRow.node.kind === "directory" && flatRow.expanded;
    icon.replaceChildren(this.getIcon(iconKey, expanded));
    icon.dataset.icon = iconKey;
    icon.dataset.kind = flatRow.node.kind;
    icon.dataset.expanded = flatRow.expanded ? "true" : "false";
    const name = row.querySelector(".row-name") as HTMLElement;
    name.textContent = flatRow.node.name;
    const folderState = row.querySelector(".row-folder-state") as HTMLElement;
    const state = this.folderStates.get(flatRow.node.path);
    folderState.textContent =
      state === "loading" ? "loading\u2026" : state === "error" ? "failed, retry with Enter" : "";
    row.dataset.path = flatRow.node.path;
    row.dataset.kind = flatRow.node.kind;
    if (flatRow.node.kind === "submodule") name.textContent += " (submodule)";
    row.tabIndex = -1;
  }

  private onKeyDown(event: KeyboardEvent): void {
    if (this.rows.length === 0) return;
    const currentIndex = this.focusedIndex >= 0 ? this.focusedIndex : 0;
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        this.focusIndex(Math.min(this.rows.length - 1, currentIndex + 1));
        return;
      case "ArrowUp":
        event.preventDefault();
        this.focusIndex(Math.max(0, currentIndex - 1));
        return;
      case "ArrowRight": {
        event.preventDefault();
        const row = this.rows[currentIndex];
        if (row?.hasChildren && !row.expanded) {
          this.callbacks.onToggle(row);
        } else if (row?.hasChildren) {
          this.focusIndex(currentIndex + 1);
        }
        return;
      }
      case "ArrowLeft": {
        event.preventDefault();
        const row = this.rows[currentIndex];
        if (row?.hasChildren && row.expanded) {
          this.callbacks.onToggle(row);
          return;
        }
        const parentPath = row?.node.path.includes("/")
          ? row.node.path.slice(0, row.node.path.lastIndexOf("/"))
          : "";
        const parentIndex = this.rows.findIndex((candidate) => candidate.node.path === parentPath);
        if (parentIndex >= 0) this.focusIndex(parentIndex);
        return;
      }
      case "Home":
        event.preventDefault();
        this.focusIndex(0);
        return;
      case "End":
        event.preventDefault();
        this.focusIndex(this.rows.length - 1);
        return;
      default:
        this.handleTypeAhead(event);
    }
  }

  private handleTypeAhead(event: KeyboardEvent): void {
    if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return;
    this.typeAheadBuffer += event.key.toLowerCase();
    if (this.typeAheadTimer !== null) clearTimeout(this.typeAheadTimer);
    this.typeAheadTimer = window.setTimeout(() => {
      this.typeAheadBuffer = "";
    }, 500);
    const match = this.rows.findIndex((row) =>
      row.node.name.toLowerCase().startsWith(this.typeAheadBuffer),
    );
    if (match >= 0) {
      event.preventDefault();
      this.focusIndex(match);
    }
  }

  dispose(): void {
    this.disposed = true;
    if (this.typeAheadTimer !== null) clearTimeout(this.typeAheadTimer);
    this.treeElement.remove();
    this.rowPool.clear();
  }
}

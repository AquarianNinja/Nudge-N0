import { el } from "../dom.js";
import type { SearchResult } from "./index.js";
import { SearchList } from "./ui.js";

export interface SearchPaletteCallbacks {
  onActivate: (result: SearchResult) => void;
  onQuery: (query: string) => SearchResult[];
}

/**
 * Compact command palette opened by the configurable search shortcut. Escape
 * closes it and restores focus to the previously focused element.
 */
export class SearchPalette {
  private readonly overlay: HTMLElement;
  private readonly input: HTMLInputElement;
  private readonly coverage: HTMLElement;
  private readonly list: SearchList;
  private previousFocus: Element | null = null;
  private open_ = false;

  constructor(
    container: HTMLElement,
    private readonly callbacks: SearchPaletteCallbacks,
  ) {
    this.overlay = el("div", {
      class: "search-palette",
      role: "dialog",
      "aria-label": "Search files",
      "data-testid": "search-palette",
    });
    this.input = el("input", {
      type: "text",
      class: "search-palette-input",
      placeholder: "Search loaded files\u2026",
      "aria-label": "Search files",
      "data-testid": "palette-input",
    }) as HTMLInputElement;
    this.coverage = el("div", { class: "search-coverage", role: "status" });
    const listContainer = el("div", { class: "search-palette-list" });
    this.overlay.append(this.input, this.coverage, listContainer);
    this.overlay.style.display = "none";
    container.append(this.overlay);

    this.list = new SearchList(
      listContainer,
      "Palette results",
      {
        onActivate: (result) => {
          this.close();
          this.callbacks.onActivate(result);
        },
      },
      "palette-results",
    );

    this.input.addEventListener("input", () => this.runQuery());
    this.input.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        this.list.move(1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        this.list.move(-1);
      } else if (event.key === "Enter") {
        event.preventDefault();
        this.list.activateCurrent();
      } else if (event.key === "Escape") {
        event.preventDefault();
        this.close();
      }
    });
  }

  get isOpen(): boolean {
    return this.open_;
  }

  open(coverageText: string): void {
    if (this.open_) return;
    this.open_ = true;
    const root = this.overlay.getRootNode();
    this.previousFocus = root instanceof ShadowRoot ? root.activeElement : document.activeElement;
    this.coverage.textContent = coverageText;
    this.overlay.style.display = "";
    this.input.value = "";
    this.list.clear();
    this.input.focus();
  }

  close(): void {
    if (!this.open_) return;
    this.open_ = false;
    this.overlay.style.display = "none";
    this.list.clear();
    const focusTarget = this.previousFocus;
    this.previousFocus = null;
    if (focusTarget instanceof HTMLElement) focusTarget.focus();
  }

  private runQuery(): void {
    this.list.setResults(this.callbacks.onQuery(this.input.value));
  }
}

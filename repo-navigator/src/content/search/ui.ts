import { el } from "../dom.js";
import type { SearchResult } from "./index.js";

export interface SearchListCallbacks {
  onActivate: (result: SearchResult) => void;
}

/** Result list with <mark> range highlighting, roving selection, Enter to open. */
export class SearchList {
  private readonly listElement: HTMLElement;
  private results: SearchResult[] = [];
  private selected = -1;

  constructor(
    container: HTMLElement,
    label: string,
    private readonly callbacks: SearchListCallbacks,
    testId = "search-results",
  ) {
    this.listElement = el("div", {
      class: "search-results",
      role: "listbox",
      "aria-label": label,
      "data-testid": testId,
    });
    container.append(this.listElement);
  }

  get current(): SearchResult | null {
    return this.results[this.selected] ?? null;
  }

  setResults(results: SearchResult[]): void {
    this.results = results;
    this.selected = results.length > 0 ? 0 : -1;
    this.listElement.textContent = "";
    results.forEach((result, index) => {
      const row = el("a", {
        class: "search-row",
        role: "option",
        href: "#",
        "data-path": result.path,
      });
      row.append(...highlightedNodes(result.text, result.ranges));
      row.setAttribute("aria-selected", index === this.selected ? "true" : "false");
      row.addEventListener("click", (event) => {
        event.preventDefault();
        this.select(index);
        this.callbacks.onActivate(result);
      });
      this.listElement.append(row);
    });
    this.listElement.append(
      results.length === 0
        ? el("div", { class: "search-empty", role: "status" }, ["No matches in loaded folders"])
        : el("span"),
    );
  }

  clear(): void {
    this.results = [];
    this.selected = -1;
    this.listElement.textContent = "";
  }

  move(delta: 1 | -1): void {
    if (this.results.length === 0) return;
    const next = Math.min(this.results.length - 1, Math.max(0, this.selected + delta));
    this.select(next);
  }

  activateCurrent(): void {
    const current = this.current;
    if (current) this.callbacks.onActivate(current);
  }

  private select(index: number): void {
    this.selected = index;
    for (const [position, row] of this.listElement
      .querySelectorAll<HTMLAnchorElement>(".search-row")
      .entries()) {
      row.setAttribute("aria-selected", position === index ? "true" : "false");
      row.classList.toggle("selected", position === index);
    }
    this.listElement.querySelector(".search-row.selected")?.scrollIntoView({ block: "nearest" });
  }
}

function highlightedNodes(text: string, ranges: Array<[number, number]>): Node[] {
  const nodes: Node[] = [];
  let cursor = 0;
  for (const [start, end] of ranges) {
    if (start > cursor) nodes.push(document.createTextNode(text.slice(cursor, start)));
    const mark = document.createElement("mark");
    mark.textContent = text.slice(start, end);
    nodes.push(mark);
    cursor = end;
  }
  if (cursor < text.length) nodes.push(document.createTextNode(text.slice(cursor)));
  return nodes;
}

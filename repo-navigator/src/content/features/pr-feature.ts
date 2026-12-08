import type { Feature, FeatureContext } from "../route-lifecycle.js";
import { getSidebarShell, whenSidebarShell } from "./sidebar-feature.js";
import { el } from "../dom.js";
import { sendRequest } from "../../shared/messages.js";
import type { PullRequestFile } from "../../shared/models.js";
import { buildPrTree, type PrRow } from "../pr/view-model.js";
import { pullRequestDiffUrl, pullRequestFilesUrl } from "../github/dom-adapter.js";
import type { RepositoryIdentity } from "../../shared/models.js";

const DOCUMENTED_MAX_FILES = 3000;

function statSpans(additions: number, deletions: number): HTMLElement[] {
  return [
    el("span", { class: "pr-additions" }, [`+${additions}`]),
    el("span", { class: "pr-deletions" }, [`\u2212${deletions}`]),
  ];
}

function renderRow(
  row: PrRow,
  depth: number,
  identity: RepositoryIdentity,
  pullNumber: number,
  filesUrl: string,
  container: HTMLElement,
): void {
  if (row.kind === "directory") {
    const children = el("div", { class: "pr-children", role: "group" });
    for (const child of row.children) {
      renderRow(child, depth + 1, identity, pullNumber, filesUrl, children);
    }
    const head = el(
      "div",
      {
        class: "pr-row pr-dir",
        role: "treeitem",
        "aria-expanded": "true",
        "aria-level": String(depth + 1),
        "data-path": row.path,
        tabindex: "0",
      },
      [
        el("span", { class: "row-toggle", "aria-hidden": "true" }, ["\u25BE"]),
        el("span", { class: "pr-name" }, [row.name]),
        el("span", { class: "pr-count" }, [`${row.fileCount} files`]),
        ...statSpans(row.additions, row.deletions),
      ],
    );
    const toggle = (): void => {
      const expanded = head.getAttribute("aria-expanded") === "true";
      head.setAttribute("aria-expanded", expanded ? "false" : "true");
      children.style.display = expanded ? "none" : "";
    };
    head.addEventListener("click", toggle);
    head.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle();
      }
    });
    container.append(head, children);
    return;
  }

  const link = el("a", {
    class: "pr-row pr-file",
    role: "treeitem",
    "aria-level": String(depth + 1),
    "data-path": row.path,
    "data-status": row.status,
    href: filesUrl,
  }) as HTMLAnchorElement;
  void pullRequestDiffUrl(identity, pullNumber, row.path)
    .then((url) => {
      link.setAttribute("href", url);
    })
    .catch(() => undefined);
  const label = el("span", { class: "pr-name" }, [row.name]);
  const status = el("span", { class: "pr-status", "data-status": row.status }, [row.status]);
  link.append(status, label);
  if (row.previousPath) {
    link.append(el("span", { class: "pr-previous" }, [`from ${row.previousPath}`]));
  }
  link.append(...statSpans(row.additions, row.deletions));
  container.append(link);
}

async function mountPr(ctx: FeatureContext): Promise<void> {
  const shell = await whenSidebarShell();
  if (ctx.signal.aborted) return;
  const route = ctx.route;
  if (route.kind !== "pull-request") return;
  const pullNumber = route.pullNumber;
  if (pullNumber === null) return;
  const identity = route.identity;

  const load = async (): Promise<void> => {
    shell.setState("loading", "Loading changed files\u2026");
    const response = await sendRequest({
      type: "GET_PULL_REQUEST_FILES",
      host: identity.host,
      owner: identity.owner,
      repo: identity.repo,
      pullNumber,
    });
    if (ctx.signal.aborted) return;
    if (!response.ok) {
      shell.setState("error", `Couldn't load changed files (${response.error.message}).`, () => {
        void load();
      });
      return;
    }

    const files: PullRequestFile[] = response.value.files;
    const prTree = buildPrTree(files);
    const filesUrl = pullRequestFilesUrl(identity, pullNumber);

    shell.contentRoot.textContent = "";
    const header = el("div", { class: "pr-header" });
    header.append(
      el("span", { class: "pr-totals", role: "status" }, [
        `${prTree.totals.files} files, +${prTree.totals.additions} \u2212${prTree.totals.deletions}`,
      ]),
      el("button", { type: "button", "data-testid": "pr-refresh", onclick: () => void load() }, [
        "Refresh",
      ]),
    );
    const list = el("div", { class: "pr-list", role: "tree", "aria-label": "Changed files" });
    shell.contentRoot.append(header, list);

    if (response.value.truncated) {
      shell.contentRoot.append(
        el("div", { class: "pr-notice", role: "status" }, [
          `Showing the first ${DOCUMENTED_MAX_FILES} changed files; this pull request has more.`,
        ]),
      );
    }

    for (const child of prTree.root.children) {
      renderRow(child, 1, identity, pullNumber, filesUrl, list);
    }
    shell.setIndicators({ lazy: false });
    shell.setState("ready");
    shell.announce(
      `${prTree.totals.files} changed files loaded${response.value.truncated ? " (partial)" : ""}`,
    );
  };

  await load();
}

export const prFeature: Feature = {
  id: "pr-files",
  isApplicable(route) {
    return route.kind === "pull-request";
  },
  mount(ctx) {
    void mountPr(ctx);
    ctx.signal.addEventListener("abort", () => {
      if (getSidebarShell()) {
        const contentRoot = getSidebarShell()?.contentRoot;
        if (contentRoot) contentRoot.textContent = "";
      }
    });
  },
};

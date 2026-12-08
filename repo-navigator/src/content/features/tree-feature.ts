import type { Feature, FeatureContext } from "../route-lifecycle.js";
import { getSidebarShell, whenSidebarShell } from "./sidebar-feature.js";
import { el } from "../dom.js";
import { sendRequest } from "../../shared/messages.js";
import type { DirectoryNode, ResolvedRef, TreeNode } from "../../shared/models.js";
import { loadSettings, subscribeToSettings } from "../settings-reader.js";
import {
  buildTree,
  flattenVisible,
  markLazy,
  mergeLazyChildren,
  type FlatRow,
} from "../tree/view-model.js";
import { blobUrl, currentFilePath, subtreeUrl } from "../tree/urls.js";
import { TreeRenderer } from "../tree/renderer.js";
import { loadTreeUiState, saveTreeUiState } from "../tree/ui-state.js";

interface ActiveTree {
  identity: { host: string; owner: string; repo: string };
  ref: ResolvedRef;
  refText: string | null;
  root: DirectoryNode;
  lazyMode: boolean;
  expanded: Set<string>;
  renderer: TreeRenderer;
  uiStateKey: string;
  signal: AbortSignal;
}

let active: ActiveTree | null = null;
let removeSettingsSubscription: (() => void) | null = null;

function urlForNode(tree: ActiveTree, node: TreeNode): string {
  const refName = tree.ref.name;
  if (node.kind === "directory") return subtreeUrl(tree.identity, refName, node.path);
  if (node.kind === "submodule") {
    return node.url ?? subtreeUrl(tree.identity, refName, node.path);
  }
  return blobUrl(tree.identity, refName, node.path);
}

function refreshRows(tree: ActiveTree): void {
  tree.renderer.setRows(
    flattenVisible(tree.root, { showDotFiles: true, expanded: tree.expanded }),
    (row) => urlForNode(tree, row.node),
  );
}

async function loadLazyDirectory(tree: ActiveTree, row: FlatRow): Promise<void> {
  const directory = row.node;
  if (directory.kind !== "directory") return;
  tree.renderer.setFolderState(directory.path, "loading");
  const response = await sendRequest({
    type: "GET_DIRECTORY_TREE",
    host: tree.identity.host,
    owner: tree.identity.owner,
    repo: tree.identity.repo,
    ref: tree.ref,
    treeSha: directory.treeSha ?? "",
  });
  if (tree.signal.aborted) return;
  if (!response.ok) {
    tree.renderer.setFolderState(directory.path, "error");
    getSidebarShell()?.announce("Folder failed to load");
    return;
  }
  mergeLazyChildren(
    tree.root,
    directory.path,
    response.value.entries,
    response.value.mode === "lazy",
  );
  tree.expanded.add(directory.path);
  tree.renderer.setFolderState(directory.path, null);
  refreshRows(tree);
}

function persistTreeState(tree: ActiveTree): void {
  void saveTreeUiState(tree.uiStateKey, {
    expanded: [...tree.expanded],
    scrollTop: tree.renderer.getScrollTop(),
  });
}

function onToggle(tree: ActiveTree, row: FlatRow): void {
  if (row.node.kind !== "directory") return;
  if (row.expanded) {
    tree.expanded.delete(row.node.path);
    refreshRows(tree);
    persistTreeState(tree);
    return;
  }
  if (row.node.lazy) {
    tree.expanded.add(row.node.path);
    refreshRows(tree);
    persistTreeState(tree);
    void loadLazyDirectory(tree, row);
    return;
  }
  tree.expanded.add(row.node.path);
  refreshRows(tree);
  persistTreeState(tree);
}

function revealPath(tree: ActiveTree, path: string, announce: boolean): void {
  const segments = path.split("/");
  for (let i = 1; i < segments.length; i++) {
    tree.expanded.add(segments.slice(0, i).join("/"));
  }
  refreshRows(tree);
  tree.renderer.reveal(path);
  if (announce) getSidebarShell()?.announce("Current file revealed");
}

async function mountTree(ctx: FeatureContext): Promise<void> {
  const shell = await whenSidebarShell();
  if (ctx.signal.aborted) return;
  const settings = await loadSettings();
  if (ctx.signal.aborted) return;
  shell.setState("loading", "Loading repository tree…");

  const response = await sendRequest({
    type: "GET_REPOSITORY_TREE",
    host: ctx.route.identity.host,
    owner: ctx.route.identity.owner,
    repo: ctx.route.identity.repo,
    refText: ctx.route.refText,
  });
  if (ctx.signal.aborted) return;
  if (!response.ok) {
    shell.setState("error", `Couldn't load the tree (${response.error.message}).`, () => {
      shell.setState("loading", "Loading repository tree…");
    });
    return;
  }

  const treeResponse = response.value;
  const root = buildTree(treeResponse.entries);
  const lazyMode = treeResponse.mode === "lazy";
  if (lazyMode) markLazy(root, new Set());

  shell.contentRoot.textContent = "";
  const container = el("div", { class: "tree-container" });
  const toolbar = el("div", { class: "toolbar" });
  shell.contentRoot.append(toolbar, container);

  const uiStateKey = `${ctx.route.identity.host}/${ctx.route.identity.owner}/${ctx.route.identity.repo}@${treeResponse.ref.name}`;
  const saved = await loadTreeUiState(uiStateKey);
  if (ctx.signal.aborted) return;

  const renderer = new TreeRenderer(
    container,
    { compactRows: settings.compactRows },
    {
      onToggle: (row) => {
        if (active) onToggle(active, row);
      },
      onSelectionChange: () => undefined,
      onScroll: (scrollTop) => {
        if (!active) return;
        void saveTreeUiState(active.uiStateKey, {
          expanded: [...active.expanded],
          scrollTop,
        });
      },
    },
  );

  active = {
    identity: ctx.route.identity,
    ref: treeResponse.ref,
    refText: ctx.route.refText,
    root,
    lazyMode,
    expanded: new Set(saved?.expanded ?? []),
    renderer,
    uiStateKey,
    signal: ctx.signal,
  };

  toolbar.append(
    el(
      "button",
      {
        type: "button",
        "data-testid": "reveal-current-file",
        onclick: () => {
          const current = active?.renderer.getHighlightedPath();
          if (current && active) revealPath(active, current, true);
        },
      },
      ["Reveal current file"],
    ),
  );

  refreshRows(active);
  if (saved?.scrollTop) renderer.setScrollTop(saved.scrollTop);

  shell.setIndicators({ lazy: lazyMode });
  if (lazyMode) {
    shell.setState(
      "partial",
      "Large repository: folders load on expand; search covers loaded folders only.",
    );
  } else {
    shell.setState("ready");
  }
  shell.announce(lazyMode ? "Tree loaded in lazy mode" : "Tree loaded");

  const filePath =
    ctx.route.kind === "blob" && ctx.route.refText
      ? currentFilePath(ctx.route.refText, treeResponse.ref.name)
      : null;
  if (filePath) {
    renderer.highlight(filePath);
    if (settings.autoRevealCurrentFile) revealPath(active, filePath, false);
  }

  if (!removeSettingsSubscription) {
    removeSettingsSubscription = subscribeToSettings((next) => {
      active?.renderer.setCompactRows(next.compactRows);
    });
  }
}

export const treeFeature: Feature = {
  id: "tree-view",
  isApplicable(route) {
    return route.kind === "repo-root" || route.kind === "tree" || route.kind === "blob";
  },
  mount(ctx) {
    void mountTree(ctx);
    ctx.signal.addEventListener("abort", () => {
      if (active && active.signal === ctx.signal) {
        void saveTreeUiState(active.uiStateKey, {
          expanded: [...active.expanded],
          scrollTop: active.renderer.getScrollTop(),
        });
        active.renderer.dispose();
        active = null;
      }
    });
  },
};

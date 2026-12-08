import type { Feature, FeatureContext } from "../route-lifecycle.js";
import { getSidebarShell, whenSidebarShell } from "./sidebar-feature.js";
import { el } from "../dom.js";
import { sendRequest } from "../../shared/messages.js";
import type {
  DirectoryNode,
  RepositoryIdentity,
  ResolvedRef,
  TreeNode,
} from "../../shared/models.js";
import { loadSettings, subscribeToSettings } from "../settings-reader.js";
import {
  buildTree,
  flattenVisible,
  markLazy,
  mergeLazyChildren,
  type FlatRow,
} from "../tree/view-model.js";
import { blobUrl, currentFilePath, safeExternalUrl, subtreeUrl } from "../tree/urls.js";
import { TreeRenderer } from "../tree/renderer.js";
import { loadTreeUiState, saveTreeUiState } from "../tree/ui-state.js";
import { SearchIndex, type SearchResult } from "../search/index.js";
import { countGeneratedPaths, isGeneratedPath } from "../../shared/generated-paths.js";
import { SearchList } from "../search/ui.js";
import { SearchPalette } from "../search/palette.js";
import { findNode } from "../tree/view-model.js";
import { installShortcut } from "../sidebar/shortcuts.js";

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
  searchIndex: SearchIndex | null;
  folderCount: number;
  hideGenerated: boolean;
  hiddenNotice: HTMLElement | null;
}

let active: ActiveTree | null = null;
let removeSettingsSubscription: (() => void) | null = null;
let removePaletteShortcut: (() => void) | null = null;

/**
 * What other feature modules may use once the tree for the current route is
 * rendered. Revealing and the toolbar are shared through this handle so each
 * module keeps its own id, predicate, mount, and cleanup.
 */
export interface TreeHandle {
  identity: RepositoryIdentity;
  ref: ResolvedRef;
  filePath: string | null;
  toolbar: HTMLElement;
  reveal(path: string, announce: boolean): void;
  highlightedPath(): string | null;
}

let currentHandle: TreeHandle | null = null;
const readyWaiters = new Set<(handle: TreeHandle | null) => void>();

function resolveWaiters(handle: TreeHandle | null): void {
  for (const waiter of readyWaiters) waiter(handle);
  readyWaiters.clear();
}

/** Resolves with the route's tree handle once rendered, or null on abort/error. */
export function whenTreeReady(signal: AbortSignal): Promise<TreeHandle | null> {
  if (currentHandle) return Promise.resolve(currentHandle);
  return new Promise((resolve) => {
    const onAbort = (): void => {
      readyWaiters.delete(waiter);
      resolve(null);
    };
    const waiter = (handle: TreeHandle | null): void => {
      signal.removeEventListener("abort", onAbort);
      resolve(handle);
    };
    signal.addEventListener("abort", onAbort, { once: true });
    readyWaiters.add(waiter);
  });
}

function collectPaths(node: TreeNode, into: string[]): void {
  into.push(node.path);
  if (node.kind === "directory") for (const child of node.children) collectPaths(child, into);
}

function countFolders(root: DirectoryNode): number {
  let count = 0;
  const walk = (node: TreeNode): void => {
    if (node.kind === "directory") {
      count += 1;
      for (const child of node.children) walk(child);
    }
  };
  walk(root);
  return count;
}

function urlForNode(tree: ActiveTree, node: TreeNode): string {
  const refName = tree.ref.name;
  if (node.kind === "directory") return subtreeUrl(tree.identity, refName, node.path);
  if (node.kind === "submodule") {
    return safeExternalUrl(node.url ?? "", subtreeUrl(tree.identity, refName, node.path));
  }
  return blobUrl(tree.identity, refName, node.path);
}

function refreshRows(tree: ActiveTree): void {
  tree.renderer.setRows(
    flattenVisible(tree.root, {
      showDotFiles: true,
      expanded: tree.expanded,
      hideGenerated: tree.hideGenerated,
    }),
    (row) => urlForNode(tree, row.node),
  );
  if (tree.hiddenNotice) {
    const count = tree.hideGenerated ? countGeneratedPaths(tree.root) : 0;
    tree.hiddenNotice.textContent = count > 0 ? `${count} generated paths hidden` : "";
  }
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
  const merged = findNode(tree.root, directory.path);
  if (merged && merged.kind === "directory" && tree.searchIndex) {
    const paths: string[] = [];
    collectPaths(merged, paths);
    for (const path of paths) tree.searchIndex.insert(path);
    tree.folderCount = countFolders(tree.root);
  }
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

function activateResult(tree: ActiveTree, result: SearchResult): void {
  const node = findNode(tree.root, result.path);
  const url = node ? urlForNode(tree, node) : blobUrl(tree.identity, tree.ref.name, result.path);
  window.location.href = url;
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
    resolveWaiters(null);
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
    searchIndex: null,
    folderCount: 0,
    hideGenerated: settings.hideGeneratedPaths,
    hiddenNotice: null,
  };

  const hiddenNotice = el("div", {
    class: "hidden-notice",
    role: "status",
    "data-testid": "generated-hidden-notice",
  });
  const searchIndex = new SearchIndex(settings.hideGeneratedPaths ? isGeneratedPath : undefined);
  searchIndex.rebuildFrom(root);
  const folderCount = countFolders(root);
  active.searchIndex = searchIndex;
  active.folderCount = folderCount;

  const searchInput = el("input", {
    type: "search",
    class: "search-input",
    placeholder: "Search loaded files\u2026",
    "aria-label": "Search loaded files",
    "data-testid": "tree-search",
  }) as HTMLInputElement;
  const searchContainer = el("div", { class: "search-area" });
  searchContainer.style.display = "none";
  const coverage = el("div", { class: "search-coverage", role: "status" });
  const searchList = new SearchList(searchContainer, "Search results", {
    onActivate: (result) => {
      if (active) activateResult(active, result);
    },
  });
  searchContainer.append(coverage);
  shell.contentRoot.append(hiddenNotice, searchInput, searchContainer);
  active.hiddenNotice = hiddenNotice;

  const showTree = (): void => {
    searchContainer.style.display = "none";
    container.style.display = "";
    searchList.clear();
  };
  const runSearch = (): void => {
    if (!active) return;
    const query = searchInput.value;
    if (query.trim().length === 0) {
      showTree();
      return;
    }
    container.style.display = "none";
    searchContainer.style.display = "";
    coverage.textContent =
      treeResponse.mode === "lazy"
        ? `Searching ${active.folderCount} loaded folders, not the whole repository.`
        : "";
    searchList.setResults(active.searchIndex?.search(query) ?? []);
  };
  searchInput.addEventListener("input", runSearch);
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      searchList.move(1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      searchList.move(-1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      searchList.activateCurrent();
    } else if (event.key === "Escape") {
      event.preventDefault();
      searchInput.value = "";
      showTree();
      active?.renderer.focusTree();
    }
  });

  const palette = new SearchPalette(shell.contentRoot, {
    onActivate: (result) => {
      if (active) activateResult(active, result);
    },
    onQuery: (query) => active?.searchIndex?.search(query) ?? [],
  });
  removePaletteShortcut?.();
  removePaletteShortcut = installShortcut(settings.keyboardShortcuts.openSearch, () => {
    if (!active) return;
    palette.open(
      treeResponse.mode === "lazy"
        ? `Searching ${active.folderCount} loaded folders, not the whole repository.`
        : "Searching loaded files.",
    );
  });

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
  }

  currentHandle = {
    identity: ctx.route.identity,
    ref: treeResponse.ref,
    filePath,
    toolbar,
    reveal: (path, announce) => {
      if (active) revealPath(active, path, announce);
    },
    highlightedPath: () => renderer.getHighlightedPath(),
  };
  resolveWaiters(currentHandle);

  if (!removeSettingsSubscription) {
    removeSettingsSubscription = subscribeToSettings((next) => {
      active?.renderer.setCompactRows(next.compactRows);
      if (active && active.hideGenerated !== next.hideGeneratedPaths) {
        active.hideGenerated = next.hideGeneratedPaths;
        active.searchIndex = new SearchIndex(next.hideGeneratedPaths ? isGeneratedPath : undefined);
        active.searchIndex.rebuildFrom(active.root);
        refreshRows(active);
      }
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
      removePaletteShortcut?.();
      removePaletteShortcut = null;
      if (currentHandle) {
        currentHandle = null;
        resolveWaiters(null);
      }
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

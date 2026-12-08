export const SIDEBAR_CSS = `
:host {
  all: initial;
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 999;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif;
  font-size: 14px;
  line-height: 1.45;
}
.sidebar {
  display: flex;
  flex-direction: column;
  height: 100%;
  box-sizing: border-box;
  background: var(--bgColor-default, #ffffff);
  color: var(--fgColor-default, #1f2328);
  border-left: 1px solid var(--borderColor-default, #d0d7de);
}
:host(:not([data-open="true"])) .sidebar { display: none; }
.header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-bottom: 1px solid var(--borderColor-default, #d0d7de);
  background: var(--bgColor-muted, #f6f8fa);
}
.header .titles {
  flex: 1 1 auto;
  min-width: 0;
}
.header .repo {
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.header .ref {
  font-size: 12px;
  color: var(--fgColor-muted, #59636e);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.indicators {
  display: flex;
  gap: 6px;
  align-items: center;
  flex-shrink: 0;
}
.indicator {
  display: none;
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 999px;
  border: 1px solid var(--borderColor-default, #d0d7de);
  color: var(--fgColor-muted, #59636e);
}
.indicator.visible { display: inline-block; }
.collapse {
  flex-shrink: 0;
  border: 1px solid var(--borderColor-default, #d0d7de);
  background: var(--bgColor-default, #ffffff);
  color: var(--fgColor-default, #1f2328);
  border-radius: 6px;
  width: 26px;
  height: 26px;
  cursor: pointer;
}
.collapse:hover { background: var(--bgColor-muted, #f6f8fa); }
.status {
  padding: 12px;
  margin: 0;
}
.status[hidden] { display: none; }
.status.error { color: var(--fgColor-danger, #cf222e); }
.retry {
  margin-top: 8px;
  border: 1px solid var(--borderColor-default, #d0d7de);
  background: var(--bgColor-muted, #f6f8fa);
  color: var(--fgColor-default, #1f2328);
  border-radius: 6px;
  padding: 4px 10px;
  cursor: pointer;
}
.announcer {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.content {
  flex: 1 1 auto;
  overflow: hidden;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.content > .tree {
  flex: 1 1 auto;
  min-height: 0;
}
.toolbar {
  display: flex;
  gap: 6px;
  padding: 6px 8px;
  border-bottom: 1px solid var(--borderColor-default, #d0d7de);
}
.toolbar button {
  border: 1px solid var(--borderColor-default, #d0d7de);
  background: var(--bgColor-default, #ffffff);
  color: var(--fgColor-default, #1f2328);
  border-radius: 6px;
  padding: 2px 8px;
  cursor: pointer;
  font-size: 12px;
}
.toolbar button:hover { background: var(--bgColor-muted, #f6f8fa); }
.toolbar button:focus-visible {
  outline: 2px solid var(--focus-outlineColor, #0969da);
  outline-offset: 1px;
}
.tree {
  position: relative;
  overflow: auto;
  height: 100%;
  padding: 4px 0;
  outline: none;
}
.tree-spacer {
  position: relative;
}
.tree-row {
  position: absolute;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0 8px;
  box-sizing: border-box;
  color: var(--fgColor-default, #1f2328);
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
}
.tree-row:hover { background: var(--bgColor-muted, #f6f8fa); }
.tree-row:focus-visible {
  outline: 2px solid var(--focus-outlineColor, #0969da);
  outline-offset: -2px;
}
.tree-row[aria-selected="true"] {
  background: var(--bgColor-accent-emphasis, #0969da);
  color: var(--fgColor-onEmphasis, #ffffff);
  font-weight: 600;
}
.row-toggle {
  flex: 0 0 12px;
  font-size: 10px;
  color: var(--fgColor-muted, #59636e);
}
.row-icon {
  flex: 0 0 14px;
  display: inline-flex;
}
.row-icon svg {
  display: block;
}
.row-name {
  overflow: hidden;
  text-overflow: ellipsis;
}
.search-input {
  width: 100%;
  box-sizing: border-box;
  margin: 4px 0;
  padding: 4px 8px;
  border: 1px solid var(--borderColor-default, #d1d9e0);
  border-radius: 6px;
  background: var(--bgColor-default, #ffffff);
  color: var(--fgColor-default, #1f2328);
  font: inherit;
}
.search-input:focus-visible {
  outline: 2px solid var(--focus-outlineColor, #0969da);
  outline-offset: -1px;
}
.search-results {
  display: flex;
  flex-direction: column;
}
.search-row {
  display: block;
  padding: 3px 8px;
  border-radius: 6px;
  color: var(--fgColor-default, #1f2328);
  text-decoration: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.search-row:hover { background: var(--bgColor-muted, #f6f8fa); }
.search-row.selected,
.search-row[aria-selected="true"] {
  background: var(--bgColor-accent-emphasis, #0969da);
  color: var(--fgColor-onEmphasis, #ffffff);
}
.search-row mark {
  background: transparent;
  color: inherit;
  font-weight: 700;
  text-decoration: underline;
}
.search-empty,
.search-coverage {
  padding: 4px 8px;
  font-size: 12px;
  color: var(--fgColor-muted, #59636e);
}
.hidden-notice {
  padding: 4px 8px;
  font-size: 12px;
  color: var(--fgColor-muted, #59636e);
  font-style: italic;
}
.hidden-notice:empty {
  display: none;
}
.search-palette {
  position: absolute;
  top: 40px;
  left: 12px;
  right: 12px;
  z-index: 20;
  box-sizing: border-box;
  max-height: 70%;
  overflow: auto;
  padding: 8px;
  border: 1px solid var(--borderColor-default, #d1d9e0);
  border-radius: 8px;
  background: var(--bgColor-default, #ffffff);
  box-shadow: 0 8px 24px rgba(31, 35, 40, 0.2);
}
.search-palette-input {
  width: 100%;
  box-sizing: border-box;
  padding: 5px 8px;
  border: 1px solid var(--borderColor-default, #d1d9e0);
  border-radius: 6px;
  background: var(--bgColor-inset, #f6f8fa);
  color: var(--fgColor-default, #1f2328);
  font: inherit;
}
.search-palette-list { margin-top: 4px; }
.row-folder-state {
  font-size: 11px;
  color: var(--fgColor-muted, #59636e);
}
.resize-handle {
  position: absolute;
  top: 0;
  left: -4px;
  width: 8px;
  height: 100%;
  cursor: ew-resize;
  touch-action: none;
}
.resize-handle:focus-visible {
  outline: 2px solid var(--focus-outlineColor, #0969da);
  outline-offset: -2px;
}
@media (prefers-reduced-motion: reduce) {
  .sidebar, .collapse, .retry { transition: none; }
}
.pr-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 4px 0;
}
.pr-totals {
  font-weight: 600;
  color: var(--fgColor-default, #1f2328);
}
.pr-list { display: flex; flex-direction: column; }
.pr-row {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 2px 8px;
  color: var(--fgColor-default, #1f2328);
  text-decoration: none;
  white-space: nowrap;
}
a.pr-row:hover { background: var(--bgColor-muted, #f6f8fa); }
.pr-row .pr-name { overflow: hidden; text-overflow: ellipsis; }
.pr-status {
  flex: 0 0 auto;
  padding: 0 6px;
  border-radius: 10px;
  border: 1px solid var(--borderColor-default, #d1d9e0);
  font-size: 11px;
  color: var(--fgColor-default, #1f2328);
}
.pr-status[data-status="added"] { border-color: #3f9268; color: #1a6b42; }
.pr-status[data-status="removed"] { border-color: #c14e4e; color: #a13030; }
.pr-status[data-status="modified"] { border-color: #b58a3c; color: #8a5f13; }
.pr-status[data-status="renamed"] { border-color: #4c7fd0; color: #2a5ca3; }
.pr-additions { color: #1a6b42; }
.pr-deletions { color: #a13030; }
.pr-previous {
  font-size: 11px;
  color: var(--fgColor-muted, #59636e);
}
.pr-notice {
  padding: 6px 8px;
  font-size: 12px;
  color: var(--fgColor-muted, #59636e);
}
.file-links {
  display: inline-flex;
  gap: 6px;
  align-items: center;
}
.file-links a {
  color: var(--fgColor-accent, #0969da);
  text-decoration: none;
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 6px;
  border: 1px solid var(--borderColor-default, #d0d7de);
}
.file-links a:hover { background: var(--bgColor-muted, #f6f8fa); }
.file-links a:focus-visible {
  outline: 2px solid var(--focus-outlineColor, #0969da);
  outline-offset: 1px;
}
.recent-files {
  padding: 6px 8px;
  border-bottom: 1px solid var(--borderColor-default, #d0d7de);
}
.recent-heading {
  font-size: 11px;
  font-weight: 600;
  color: var(--fgColor-muted, #59636e);
  margin-bottom: 2px;
}
.recent-list {
  list-style: none;
  margin: 0;
  padding: 0;
}
.recent-list a {
  display: block;
  color: var(--fgColor-accent, #0969da);
  text-decoration: none;
  font-size: 12px;
  padding: 1px 0;
  overflow-wrap: anywhere;
}
.recent-list a:hover { text-decoration: underline; }
.recent-list a:focus-visible {
  outline: 2px solid var(--focus-outlineColor, #0969da);
  outline-offset: 1px;
}`;

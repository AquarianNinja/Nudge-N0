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
  overflow: auto;
  min-height: 0;
}
.tree {
  padding: 4px 0;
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
`;

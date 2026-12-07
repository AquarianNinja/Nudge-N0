/**
 * Content-script entry point. No visible effect yet (P09/P10 mount the UI).
 * Must never import from src/background (enforced by ESLint).
 */
export {};

if (document.documentElement instanceof HTMLElement) {
  document.documentElement.dataset.repoNavigatorContentScript = "loaded";
}

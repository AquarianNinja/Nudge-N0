(() => {
  "use strict";

  const NAV_SELECTOR = "a[data-fixture-nav]";

  function segmentsOf(pathname) {
    return pathname.split("/").filter(Boolean);
  }

  function pageFor(url) {
    const s = segmentsOf(url.pathname);
    if (s[2] === "blob") return { kind: "blob", ref: s.slice(3).join("/") || "main" };
    if (s[2] === "tree") return { kind: "tree", ref: s.slice(3).join("/") || "main" };
    if (s[2] === "pull") return { kind: "pull-request", ref: null };
    return { kind: "repo-root", ref: "main" };
  }

  function applyDom(url) {
    const s = segmentsOf(url.pathname);
    const page = pageFor(url);
    document.title = s.length >= 2 ? s.slice(0, 2).join("/") : "github fixture";
    const repoName = document.querySelector('[data-fixture="repo-name"]');
    if (repoName) repoName.textContent = s.length >= 2 ? s.slice(0, 2).join("/") : "unknown";
    const refHint = document.querySelector('[data-fixture="ref-hint"]');
    if (refHint) refHint.textContent = page.ref ?? "main";
    const content = document.querySelector('[data-fixture="content"]');
    if (content) {
      content.textContent = "";
      const kind = document.createElement("p");
      kind.dataset.fixture = "page-kind";
      kind.textContent = page.kind;
      const path = document.createElement("p");
      path.dataset.fixture = "path";
      path.textContent = url.pathname;
      content.append(kind, path);
    }
    document.body.dataset.fixturePath = url.pathname;
  }

  function navigate(href) {
    const url = new URL(href, location.origin);
    history.pushState({ fixture: true }, "", `${url.pathname}${url.search}`);
    applyDom(url);
  }

  window.__fixtureNavigate = navigate;

  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target.closest(NAV_SELECTOR) : null;
    if (!target) return;
    event.preventDefault();
    navigate(target.href);
  });

  window.addEventListener("popstate", () => {
    applyDom(new URL(location.href));
  });
})();

document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (!target?.closest('[data-fixture="theme-toggle"]')) return;
  const root = document.documentElement;
  if (root.dataset.fixtureTheme === "dark") {
    root.style.removeProperty("--bgColor-default");
    root.style.removeProperty("--fgColor-default");
    delete root.dataset.fixtureTheme;
  } else {
    root.style.setProperty("--bgColor-default", "#0d1117");
    root.style.setProperty("--fgColor-default", "#f0f6fc");
    root.dataset.fixtureTheme = "dark";
  }
});

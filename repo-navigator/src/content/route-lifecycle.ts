import type { RouteContext } from "../shared/models.js";
import { parseRoute } from "./github/route-parser.js";

export interface FeatureContext {
  route: RouteContext;
  signal: AbortSignal;
}

export interface Feature {
  id: string;
  isApplicable(route: RouteContext): boolean;
  mount(ctx: FeatureContext): void;
}

export class FeatureRegistry {
  private readonly features: Feature[] = [];

  register(feature: Feature): void {
    this.features.push(feature);
  }

  /** Mounts every applicable feature with a shared per-route AbortSignal. */
  mountAll(route: RouteContext, signal: AbortSignal): void {
    for (const feature of this.features) {
      if (!feature.isApplicable(route)) continue;
      try {
        feature.mount({ route, signal });
      } catch {
        signal.dispatchEvent(new Event("abort"));
        return;
      }
    }
  }
}

const OBSERVER_DEBOUNCE_MS = 100;

export interface RouteLifecycleDeps {
  /** Injectable for unit tests; defaults to window.location.href. */
  href?: () => string;
  observe?: (target: Node) => void;
}

/**
 * One lifecycle manager for the whole content script: parses routes, remounts
 * only on routeKey changes, disposes old features through an AbortSignal, and
 * keeps exactly one debounced DOM observer however many navigations happen.
 */
export class RouteLifecycleManager {
  private readonly registry: FeatureRegistry;
  private readonly deps: RouteLifecycleDeps;
  private currentRoute: RouteContext | null = null;
  private currentController: AbortController | null = null;
  private observer: MutationObserver | null = null;
  private debounceTimer: number | null = null;
  private started = false;
  private disposed = false;
  private readonly onRouteChangeListeners = new Set<(route: RouteContext) => void>();
  private readonly navigationSignals: Array<() => void> = [];

  constructor(registry: FeatureRegistry, deps: RouteLifecycleDeps = {}) {
    this.registry = registry;
    this.deps = deps;
  }

  start(): void {
    if (this.started || this.disposed) return;
    this.started = true;
    this.checkRoute();
    this.installSignals();
  }

  /** Removes all UI and listeners; used on teardown and orphan cleanup. */
  dispose(): void {
    this.disposed = true;
    this.unmountCurrent();
    for (const remove of this.navigationSignals) remove();
    this.navigationSignals.length = 0;
    this.observer?.disconnect();
    this.observer = null;
    if (this.debounceTimer !== null) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
    this.onRouteChangeListeners.clear();
  }

  onRouteChange(listener: (route: RouteContext) => void): () => void {
    this.onRouteChangeListeners.add(listener);
    return () => this.onRouteChangeListeners.delete(listener);
  }

  get currentRouteKey(): string | null {
    return this.currentRoute?.routeKey ?? null;
  }

  private installSignals(): void {
    window.addEventListener("popstate", this.scheduleCheck);
    window.addEventListener("hashchange", this.scheduleCheck);
    this.navigationSignals.push(() => window.removeEventListener("popstate", this.scheduleCheck));
    this.navigationSignals.push(() => window.removeEventListener("hashchange", this.scheduleCheck));

    const navigationApi = (window as { navigation?: EventTarget }).navigation;
    if (navigationApi?.addEventListener) {
      const listener = (): void => this.scheduleCheck();
      navigationApi.addEventListener("currententrychange", listener);
      this.navigationSignals.push(() =>
        navigationApi.removeEventListener("currententrychange", listener),
      );
    }

    this.observer = new MutationObserver(this.scheduleCheck);
    const observe =
      this.deps.observe ??
      ((target: Node) => this.observer?.observe(target, { childList: true, subtree: true }));
    if (document.body) observe(document.body);
  }

  private readonly scheduleCheck = (): void => {
    if (this.disposed || this.debounceTimer !== null) return;
    this.debounceTimer = window.setTimeout(() => {
      this.debounceTimer = null;
      this.checkRoute();
    }, OBSERVER_DEBOUNCE_MS);
  };

  private checkRoute(): void {
    if (this.disposed) return;
    let url: URL;
    try {
      url = new URL(this.deps.href ? this.deps.href() : window.location.href);
    } catch {
      return;
    }
    const route = parseRoute(url);
    if (!route) return;
    if (this.currentRoute?.routeKey === route.routeKey) return;
    this.mount(route);
  }

  private mount(route: RouteContext): void {
    this.unmountCurrent();
    this.currentRoute = route;
    this.currentController = new AbortController();
    this.registry.mountAll(route, this.currentController.signal);
    for (const listener of this.onRouteChangeListeners) listener(route);
  }

  private unmountCurrent(): void {
    this.currentController?.abort();
    this.currentController = null;
    this.currentRoute = null;
  }
}

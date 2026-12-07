export interface HostRateState {
  limit: number | null;
  remaining: number | null;
  resetAtEpochSeconds: number | null;
  retryAfterSeconds: number | null;
  pausedUntil: number | null;
}

export interface HostRateSnapshot {
  limit: number | null;
  remaining: number | null;
  resetAtEpochSeconds: number | null;
  pausedForMs: number;
}

function headerNumber(value: string | null): number | null {
  if (value === null) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

/**
 * Per-host rate-limit state built only from documented response headers
 * (spec/03). A host whose primary limit is exhausted (or that answers with
 * `retry-after`) is paused: the client fails fast with `rate_limited` while
 * the pause lasts instead of looping.
 */
export class RateLimitController {
  private readonly states = new Map<string, HostRateState>();

  private stateFor(host: string): HostRateState {
    let state = this.states.get(host);
    if (!state) {
      state = {
        limit: null,
        remaining: null,
        resetAtEpochSeconds: null,
        retryAfterSeconds: null,
        pausedUntil: null,
      };
      this.states.set(host, state);
    }
    return state;
  }

  updateFromResponse(host: string, status: number, headers: Headers, now: number): void {
    const state = this.stateFor(host);
    state.limit = headerNumber(headers.get("x-ratelimit-limit"));
    state.remaining = headerNumber(headers.get("x-ratelimit-remaining"));
    state.resetAtEpochSeconds = headerNumber(headers.get("x-ratelimit-reset"));
    const retryAfter = headerNumber(headers.get("retry-after"));
    state.retryAfterSeconds = retryAfter;
    state.pausedUntil = null;
    if (retryAfter !== null && (status === 403 || status === 429)) {
      state.pausedUntil = now + retryAfter * 1000;
      return;
    }
    if (
      (status === 403 || status === 429) &&
      state.remaining === 0 &&
      state.resetAtEpochSeconds !== null
    ) {
      state.pausedUntil = state.resetAtEpochSeconds * 1000;
    }
  }

  pausedForMs(host: string, now: number): number {
    const state = this.states.get(host);
    if (!state?.pausedUntil) return 0;
    return Math.max(0, state.pausedUntil - now);
  }

  snapshot(host: string, now: number): HostRateSnapshot {
    const state = this.stateFor(host);
    return {
      limit: state.limit,
      remaining: state.remaining,
      resetAtEpochSeconds: state.resetAtEpochSeconds,
      pausedForMs: this.pausedForMs(host, now),
    };
  }

  clear(host: string): void {
    this.states.delete(host);
  }
}

export type MockStorageArea = {
  data: Map<string, unknown>;
  listeners: Set<
    (changes: Record<string, { oldValue?: unknown; newValue?: unknown }>, area: string) => void
  >;
};

export type StorageLike = {
  local: {
    get(keys: null, callback: (items: Record<string, unknown>) => void): void;
    set(items: Record<string, unknown>, callback: () => void): void;
  };
  onChanged: {
    addListener(
      listener: (
        changes: Record<string, { oldValue?: unknown; newValue?: unknown }>,
        area: string,
      ) => void,
    ): void;
    removeListener(
      listener: (
        changes: Record<string, { oldValue?: unknown; newValue?: unknown }>,
        area: string,
      ) => void,
    ): void;
  };
  __emit(area: string, changes: Record<string, { oldValue?: unknown; newValue?: unknown }>): void;
  __data: Map<string, unknown>;
};

export function installChromeStorageMock(): StorageLike {
  const data = new Map<string, unknown>();
  const listeners = new Set<
    (changes: Record<string, { oldValue?: unknown; newValue?: unknown }>, area: string) => void
  >();
  const storage = {
    local: {
      get(_keys: null, callback: (items: Record<string, unknown>) => void): void {
        callback(Object.fromEntries(data));
      },
      set(items: Record<string, unknown>, callback: () => void): void {
        const changes: Record<string, { oldValue?: unknown; newValue?: unknown }> = {};
        for (const [key, value] of Object.entries(items)) {
          changes[key] = { oldValue: data.get(key), newValue: value };
          data.set(key, value);
        }
        for (const listener of listeners) listener(changes, "local");
        callback();
      },
    },
    onChanged: {
      addListener(
        listener: (
          changes: Record<string, { oldValue?: unknown; newValue?: unknown }>,
          area: string,
        ) => void,
      ): void {
        listeners.add(listener);
      },
      removeListener(
        listener: (
          changes: Record<string, { oldValue?: unknown; newValue?: unknown }>,
          area: string,
        ) => void,
      ): void {
        listeners.delete(listener);
      },
    },
    __emit(
      area: string,
      changes: Record<string, { oldValue?: unknown; newValue?: unknown }>,
    ): void {
      for (const listener of listeners) listener(changes, area);
    },
    __data: data,
  };
  (globalThis as { chrome?: unknown }).chrome = {
    storage: storage,
    runtime: { lastError: undefined },
  };
  return storage;
}

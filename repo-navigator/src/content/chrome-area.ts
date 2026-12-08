type GetArea = {
  get(keys: string | string[]): Promise<Record<string, unknown> | undefined>;
  set(items: Record<string, unknown>): Promise<void>;
};

function wrapArea(): GetArea | null {
  if (typeof chrome === "undefined" || !chrome.storage?.local) return null;
  return {
    get: (keys) =>
      (chrome.storage.local.get as (keys: string | string[]) => Promise<Record<string, unknown>>)(
        keys,
      ),
    set: (items) => chrome.storage.local.set(items),
  };
}

export const chromeStorageArea: GetArea | null = wrapArea();

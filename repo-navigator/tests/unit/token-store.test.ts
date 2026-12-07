import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { IDBFactory } from "fake-indexeddb";

import { TokenStore } from "../../src/background/auth/token-store";

let purge: ReturnType<typeof vi.fn>;

beforeEach(() => {
  purge = vi.fn().mockResolvedValue(undefined);
});

afterEach(() => {
  vi.clearAllMocks();
});

function makeStore(): TokenStore {
  return new TokenStore(purge, { idbFactory: new IDBFactory() });
}

describe("token store", () => {
  it("starts empty", async () => {
    const store = makeStore();
    expect(await store.get()).toBeNull();
    expect(await store.has()).toBe(false);
  });

  it("saves a token and generates a credential slot id", async () => {
    const store = makeStore();
    const saved = await store.save("ghp_abc");
    expect(saved.token).toBe("ghp_abc");
    expect(saved.credentialSlotId).toMatch(/^[0-9a-f-]{36}$/);
    const loaded = await store.get();
    expect(loaded?.credentialSlotId).toBe(saved.credentialSlotId);
    expect(purge).not.toHaveBeenCalled();
  });

  it("generates a new slot id on replace and purges the old slot", async () => {
    const store = makeStore();
    const first = await store.save("ghp_first");
    const second = await store.save("ghp_second");
    expect(second.credentialSlotId).not.toBe(first.credentialSlotId);
    expect(purge).toHaveBeenCalledWith(first.credentialSlotId);
    expect(purge).toHaveBeenCalledTimes(1);
  });

  it("deletes the token and purges the credential slot", async () => {
    const store = makeStore();
    const saved = await store.save("ghp_abc");
    await store.delete();
    expect(await store.get()).toBeNull();
    expect(purge).toHaveBeenCalledWith(saved.credentialSlotId);
  });

  it("delete on an empty store does not purge", async () => {
    const store = makeStore();
    await store.delete();
    expect(purge).not.toHaveBeenCalled();
  });
});

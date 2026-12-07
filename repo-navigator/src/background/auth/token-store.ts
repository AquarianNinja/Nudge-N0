const DB_NAME = "repo-navigator-auth";
const DB_VERSION = 1;
const STORE = "credentials";
const KEY = "token";

export interface StoredToken {
  token: string;
  credentialSlotId: string;
  savedAt: number;
}

export interface OpenDbDeps {
  idbFactory?: IDBFactory;
}

function openAuthDb(deps: OpenDbDeps): Promise<IDBDatabase> {
  const factory = deps.idbFactory ?? indexedDB;
  return new Promise((resolve, reject) => {
    const request = factory.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("auth db open failed"));
  });
}

function requestToPromise<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("auth db request failed"));
  });
}

function withStore<T>(
  db: IDBDatabase,
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const transaction = db.transaction(STORE, mode);
  const result = run(transaction.objectStore(STORE));
  transaction.onabort = () => void 0;
  return requestToPromise(result);
}

/**
 * The GitHub token lives only in the extension-origin IndexedDB (D4): the
 * service worker and options page can read it, content scripts cannot.
 */
export class TokenStore {
  private readonly deps: OpenDbDeps;
  private readonly purgeCredentialSlot: (slotId: string) => Promise<void>;

  constructor(purgeCredentialSlot: (slotId: string) => Promise<void>, deps: OpenDbDeps = {}) {
    this.purgeCredentialSlot = purgeCredentialSlot;
    this.deps = deps;
  }

  async get(): Promise<StoredToken | null> {
    const db = await openAuthDb(this.deps);
    try {
      const stored = await withStore(db, "readonly", (store) => store.get(KEY));
      return (stored as StoredToken | undefined) ?? null;
    } finally {
      db.close();
    }
  }

  async has(): Promise<boolean> {
    return (await this.get()) !== null;
  }

  async save(token: string): Promise<StoredToken> {
    const db = await openAuthDb(this.deps);
    try {
      const previous = (await withStore(db, "readonly", (store) => store.get(KEY))) as
        StoredToken | undefined;
      const record: StoredToken = {
        token,
        credentialSlotId: crypto.randomUUID(),
        savedAt: Date.now(),
      };
      await withStore(db, "readwrite", (store) => store.put(record, KEY));
      if (previous && previous.credentialSlotId !== record.credentialSlotId) {
        await this.purgeCredentialSlot(previous.credentialSlotId);
      }
      return record;
    } finally {
      db.close();
    }
  }

  async delete(): Promise<void> {
    const db = await openAuthDb(this.deps);
    try {
      const previous = (await withStore(db, "readonly", (store) => store.get(KEY))) as
        StoredToken | undefined;
      await withStore(db, "readwrite", (store) => store.delete(KEY));
      if (previous) await this.purgeCredentialSlot(previous.credentialSlotId);
    } finally {
      db.close();
    }
  }
}

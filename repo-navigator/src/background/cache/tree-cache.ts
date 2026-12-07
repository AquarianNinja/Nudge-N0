import type { ResolvedRef, TreeResponse } from "../../shared/models.js";

export const CACHE_DB_VERSION = 1;
export const CACHE_SCHEMA_VERSION = 1;
export const REF_FRESHNESS_MS = 10 * 60 * 1000;

const DB_NAME = "repo-navigator-cache";
const TREES = "trees";
const REFS = "refs";

export interface TreeCacheRecord {
  cacheKey: string;
  repoKey: string;
  host: string;
  owner: string;
  repo: string;
  treeSha: string;
  schemaVersion: number;
  credentialSlotId: string | null;
  savedAt: number;
  lastUsedAt: number;
  bytes: number;
  response: TreeResponse;
}

export interface RefCacheRecord {
  refKey: string;
  repoKey: string;
  host: string;
  owner: string;
  repo: string;
  refName: string;
  kind: ResolvedRef["kind"];
  name: string;
  commitSha: string;
  treeSha: string;
  credentialSlotId: string | null;
  savedAt: number;
  lastUsedAt: number;
}

export interface CacheUsage {
  bytes: number;
  treeEntries: number;
}

export interface TreeCacheDeps {
  idbFactory?: IDBFactory;
  now?: () => number;
}

export function treeCacheKey(host: string, owner: string, repo: string, treeSha: string): string {
  return `${host}|${owner}|${repo}|${treeSha}|v${CACHE_SCHEMA_VERSION}`;
}

function repoKeyOf(host: string, owner: string, repo: string): string {
  return `${host}|${owner}|${repo}`;
}

function refKeyOf(host: string, owner: string, repo: string, refName: string): string {
  return `${repoKeyOf(host, owner, repo)}|${refName}`;
}

export function isRefFresh(entry: RefCacheRecord, now: number): boolean {
  return now - entry.savedAt <= REF_FRESHNESS_MS;
}

function openCacheDb(deps: TreeCacheDeps): Promise<IDBDatabase> {
  const factory = deps.idbFactory ?? indexedDB;
  return new Promise((resolve, reject) => {
    const request = factory.open(DB_NAME, CACHE_DB_VERSION);
    request.onupgradeneeded = (event) => {
      const db = request.result;
      const oldVersion = event.oldVersion;
      if (oldVersion < 1) {
        const trees = db.createObjectStore(TREES, { keyPath: "cacheKey" });
        trees.createIndex("repoKey", "repoKey", { unique: false });
        trees.createIndex("credentialSlotId", "credentialSlotId", { unique: false });
        trees.createIndex("lastUsedAt", "lastUsedAt", { unique: false });
        const refs = db.createObjectStore(REFS, { keyPath: "refKey" });
        refs.createIndex("repoKey", "repoKey", { unique: false });
        refs.createIndex("credentialSlotId", "credentialSlotId", { unique: false });
        refs.createIndex("lastUsedAt", "lastUsedAt", { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("cache db open failed"));
  });
}

function requestAsPromise<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("cache request failed"));
  });
}

interface TransactionHooks {
  onComplete: Promise<void>;
  store: IDBObjectStore;
}

function readwriteTx(db: IDBDatabase, storeName: string): TransactionHooks {
  const transaction = db.transaction(storeName, "readwrite");
  return { store: transaction.objectStore(storeName), onComplete: awaitTx(transaction) };
}

function readonlyTx(db: IDBDatabase, storeName: string): TransactionHooks {
  const transaction = db.transaction(storeName, "readonly");
  return { store: transaction.objectStore(storeName), onComplete: awaitTx(transaction) };
}

function awaitTx(transaction: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onabort = () => reject(transaction.error ?? new Error("cache tx aborted"));
    transaction.onerror = () => reject(transaction.error ?? new Error("cache tx failed"));
  });
}

export class TreeCache {
  private readonly deps: TreeCacheDeps;
  private readonly budgetBytes: () => number | Promise<number>;

  constructor(budgetBytes: () => number | Promise<number>, deps: TreeCacheDeps = {}) {
    this.budgetBytes = budgetBytes;
    this.deps = deps;
  }

  async getTree(
    host: string,
    owner: string,
    repo: string,
    treeSha: string,
  ): Promise<TreeCacheRecord | null> {
    const db = await openCacheDb(this.deps);
    try {
      const key = treeCacheKey(host, owner, repo, treeSha);
      const { store, onComplete } = readonlyTx(db, TREES);
      const record = (await requestAsPromise(store.get(key))) as TreeCacheRecord | undefined;
      await onComplete;
      if (!record) return null;
      await this.touch(TREES, key);
      return record;
    } finally {
      db.close();
    }
  }

  async putTree(
    record: Omit<
      TreeCacheRecord,
      "cacheKey" | "repoKey" | "schemaVersion" | "bytes" | "savedAt" | "lastUsedAt"
    >,
  ): Promise<void> {
    const db = await openCacheDb(this.deps);
    try {
      const now = this.deps.now?.() ?? Date.now();
      const cacheKey = treeCacheKey(record.host, record.owner, record.repo, record.treeSha);
      const bytes = JSON.stringify(record.response).length;
      const full: TreeCacheRecord = {
        ...record,
        cacheKey,
        repoKey: repoKeyOf(record.host, record.owner, record.repo),
        schemaVersion: CACHE_SCHEMA_VERSION,
        bytes,
        savedAt: now,
        lastUsedAt: now,
      };
      const { store, onComplete } = readwriteTx(db, TREES);
      store.put(full);
      const allReq = store.index("lastUsedAt").getAll();
      allReq.onsuccess = () => {
        void Promise.resolve(this.budgetBytes()).then((budget) => {
          let used = 0;
          for (const entry of allReq.result as TreeCacheRecord[]) used += entry.bytes;
          for (const entry of allReq.result as TreeCacheRecord[]) {
            if (used <= budget) break;
            if (entry.cacheKey === cacheKey) continue;
            used -= entry.bytes;
            store.delete(entry.cacheKey);
          }
        });
      };
      await onComplete;
    } finally {
      db.close();
    }
  }

  async getRef(
    host: string,
    owner: string,
    repo: string,
    refName: string,
  ): Promise<RefCacheRecord | null> {
    const db = await openCacheDb(this.deps);
    try {
      const { store, onComplete } = readonlyTx(db, REFS);
      const record = (await requestAsPromise(store.get(refKeyOf(host, owner, repo, refName)))) as
        RefCacheRecord | undefined;
      await onComplete;
      if (!record) return null;
      await this.touch(REFS, record.refKey);
      return record;
    } finally {
      db.close();
    }
  }

  async putRef(
    host: string,
    owner: string,
    repo: string,
    refName: string,
    ref: { kind: ResolvedRef["kind"]; name: string; commitSha: string; treeSha: string },
    credentialSlotId: string | null,
  ): Promise<void> {
    const db = await openCacheDb(this.deps);
    try {
      const now = this.deps.now?.() ?? Date.now();
      const full: RefCacheRecord = {
        refKey: refKeyOf(host, owner, repo, refName),
        repoKey: repoKeyOf(host, owner, repo),
        host,
        owner,
        repo,
        refName,
        kind: ref.kind,
        name: ref.name,
        commitSha: ref.commitSha,
        treeSha: ref.treeSha,
        credentialSlotId,
        savedAt: now,
        lastUsedAt: now,
      };
      const { store, onComplete } = readwriteTx(db, REFS);
      store.put(full);
      await onComplete;
    } finally {
      db.close();
    }
  }

  async clearAll(): Promise<void> {
    const db = await openCacheDb(this.deps);
    try {
      for (const storeName of [TREES, REFS]) {
        const { store, onComplete } = readwriteTx(db, storeName);
        store.clear();
        await onComplete;
      }
    } finally {
      db.close();
    }
  }

  async clearRepository(host: string, owner: string, repo: string): Promise<void> {
    const db = await openCacheDb(this.deps);
    try {
      const key = repoKeyOf(host, owner, repo);
      for (const storeName of [TREES, REFS]) {
        const { store, onComplete } = readwriteTx(db, storeName);
        const index = store.index("repoKey");
        const keysReq = index.getAllKeys(key);
        keysReq.onsuccess = () => {
          for (const primaryKey of keysReq.result) store.delete(primaryKey);
        };
        await onComplete;
      }
    } finally {
      db.close();
    }
  }

  async purgeCredentialSlot(slotId: string): Promise<void> {
    const db = await openCacheDb(this.deps);
    try {
      for (const storeName of [TREES, REFS]) {
        const { store, onComplete } = readwriteTx(db, storeName);
        const index = store.index("credentialSlotId");
        const keysReq = index.getAllKeys(slotId);
        keysReq.onsuccess = () => {
          for (const primaryKey of keysReq.result) store.delete(primaryKey);
        };
        await onComplete;
      }
    } finally {
      db.close();
    }
  }

  async usage(): Promise<CacheUsage> {
    const db = await openCacheDb(this.deps);
    try {
      const { store, onComplete } = readonlyTx(db, TREES);
      const allReq = store.getAll();
      const result = (await requestAsPromise(allReq)) as TreeCacheRecord[];
      await onComplete;
      return {
        bytes: result.reduce((sum, entry) => sum + entry.bytes, 0),
        treeEntries: result.length,
      };
    } finally {
      db.close();
    }
  }

  private async touch(storeName: string, primaryKey: string): Promise<void> {
    const db = await openCacheDb(this.deps);
    try {
      const { store, onComplete } = readwriteTx(db, storeName);
      const getReq = store.get(primaryKey);
      getReq.onsuccess = () => {
        const record = getReq.result as (TreeCacheRecord | RefCacheRecord) | undefined;
        if (record) {
          record.lastUsedAt = this.deps.now?.() ?? Date.now();
          store.put(record);
        }
      };
      await onComplete;
    } finally {
      db.close();
    }
  }
}

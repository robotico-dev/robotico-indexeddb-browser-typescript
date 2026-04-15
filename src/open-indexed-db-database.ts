import type { IOpenIndexedDbDatabaseParams } from "./i-open-indexed-db-database-params.js";

export function openIndexedDbDatabase(
  params: IOpenIndexedDbDatabaseParams,
): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(params.dbName, params.version);
    req.onerror = () => {
      reject(req.error ?? new Error("IndexedDB open failed"));
    };
    req.onsuccess = () => {
      resolve(req.result);
    };
    req.onupgradeneeded = (ev) => {
      const openReq = ev.target as IDBOpenDBRequest;
      const db = openReq.result;
      const tx = openReq.transaction;
      if (tx === null) {
        reject(new Error("IndexedDB upgrade missing transaction"));
        return;
      }
      let store: IDBObjectStore;
      if (!db.objectStoreNames.contains(params.storeName)) {
        store = db.createObjectStore(params.storeName, { keyPath: "id" });
      } else {
        store = tx.objectStore(params.storeName);
      }
      params.onObjectStoreEnsured?.({
        db,
        transaction: tx,
        store,
      });
    };
  });
}

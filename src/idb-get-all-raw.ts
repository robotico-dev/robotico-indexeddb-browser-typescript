import { idbRequestToPromise } from "./idb-request-to-promise.js";

export async function idbGetAllRaw(
  db: IDBDatabase,
  storeName: string,
): Promise<unknown[]> {
  const tx = db.transaction(storeName, "readonly");
  const store = tx.objectStore(storeName);
  const all = await idbRequestToPromise<unknown[]>(store.getAll());
  return all;
}

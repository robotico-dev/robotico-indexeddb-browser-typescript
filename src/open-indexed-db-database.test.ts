import { describe, expect, it } from "vitest";

import { idbGetAllRaw } from "./idb-get-all-raw.js";
import { openIndexedDbDatabase } from "./open-indexed-db-database.js";

describe("openIndexedDbDatabase", () => {
  it("creates object store and invokes onObjectStoreEnsured", async () => {
    const dbName = `idb-browser-${crypto.randomUUID()}`;
    let sawStore = false;
    const db = await openIndexedDbDatabase({
      dbName,
      storeName: "s",
      version: 1,
      onObjectStoreEnsured: ({ store }) => {
        sawStore = true;
        store.createIndex("ix", "n", { unique: false });
      },
    });
    expect(sawStore).toBe(true);
    const tx = db.transaction("s", "readwrite");
    const st = tx.objectStore("s");
    await new Promise<void>((resolve, reject) => {
      const p = st.put({ id: "a", n: 1 });
      p.onsuccess = () => resolve();
      p.onerror = () =>
        reject(
          p.error instanceof Error
            ? p.error
            : new Error(String(p.error ?? "put failed")),
        );
    });
    const all = await idbGetAllRaw(db, "s");
    expect(all).toHaveLength(1);
    db.close();
  });
});

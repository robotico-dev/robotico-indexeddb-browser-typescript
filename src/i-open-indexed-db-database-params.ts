import type { IIndexedDbObjectStoreMigrationContext } from "./i-indexed-db-object-store-migration-context.js";

export interface IOpenIndexedDbDatabaseParams {
  readonly dbName: string;
  readonly version: number;
  readonly storeName: string;
  /**
   * Runs inside `onupgradeneeded` after the object store with `keyPath: "id"` exists.
   * Use for indexes and other schema migrations.
   */
  readonly onObjectStoreEnsured?: (
    ctx: IIndexedDbObjectStoreMigrationContext,
  ) => void;
}

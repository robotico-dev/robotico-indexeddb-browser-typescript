/** Context passed to {@link IOpenIndexedDbDatabaseParams.onObjectStoreEnsured} during `versionchange`. */
export interface IIndexedDbObjectStoreMigrationContext {
  readonly db: IDBDatabase;
  readonly transaction: IDBTransaction;
  readonly store: IDBObjectStore;
}

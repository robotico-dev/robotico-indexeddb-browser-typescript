# @robotico-dev/indexeddb-browser

**Tech stack**

[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![ESM](https://img.shields.io/badge/module-ESM-FFCA28)](https://nodejs.org/api/esm.html)
[![Vitest](https://img.shields.io/badge/tests-Vitest-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev/)
[![ESLint](https://img.shields.io/badge/lint-ESLint-4B32C3?logo=eslint&logoColor=white)](https://eslint.org/)
[![Prettier](https://img.shields.io/badge/format-Prettier-F7B93E?logo=prettier&logoColor=black)](https://prettier.io/)
[![IndexedDB](https://img.shields.io/badge/API-IndexedDB-FF6B00)](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)
[![fake-indexeddb](https://img.shields.io/badge/test-fake--indexeddb-333333)](https://github.com/dumbmatter/fakeIndexedDB)
[![Typedoc](https://img.shields.io/badge/docs-Typedoc-3178C6)](https://typedoc.org/)
[![GitHub Packages](https://img.shields.io/badge/registry-GitHub%20Packages-24292e?logo=github)](https://github.com/orgs/robotico-dev/packages)

**Robotico ecosystem (published consumers on GitHub — roadmap):**  
[![@robotico-dev/repository-indexeddb](https://img.shields.io/badge/npm-repository--indexeddb-3178C6?logo=npm)](https://github.com/robotico-dev/robotico-repository-indexeddb-typescript)
[![@robotico-dev/outbox-indexeddb](https://img.shields.io/badge/npm-outbox--indexeddb-3178C6?logo=npm)](https://github.com/robotico-dev/robotico-outbox-indexeddb-typescript)

Shared **IndexedDB** helpers for Robotico browser packages: open a database, ensure an object store with `keyPath: "id"`, optional `onObjectStoreEnsured` for indexes/migrations, plus `idbGetAllRaw` / `idbRequestToPromise`.

## Used by

- [`@robotico-dev/repository-indexeddb`](https://github.com/robotico-dev/robotico-repository-indexeddb-typescript)
- [`@robotico-dev/outbox-indexeddb`](https://github.com/robotico-dev/robotico-outbox-indexeddb-typescript)

## License

MIT

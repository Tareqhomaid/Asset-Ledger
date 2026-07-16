---
name: Orval multipart upload needs DOM lib
description: Fix for typecheck failure when an OpenAPI spec has a multipart/form-data file upload endpoint and Orval generates Zod schemas.
---

When an OpenAPI spec defines a `multipart/form-data` request body with a `format: binary` file field, Orval's Zod generator emits `zod.instanceof(File)` (and sometimes `Blob`). If the zod-schema package's `tsconfig.json` targets a lib without `dom` (e.g. `["es2022"]` for a Node-only package), `File`/`Blob` aren't in scope and typecheck fails.

**Why:** Node-oriented shared packages (like a generated-zod-schemas lib) default to server libs only, but Orval's generated code assumes browser globals exist wherever the schema is imported.

**How to apply:** If a package that holds Orval-generated Zod schemas needs to support a file-upload endpoint, add `"dom"` to that package's `tsconfig.json` `compilerOptions.lib` array (e.g. `["es2022", "dom"]`).

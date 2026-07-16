Persistent memory index. See topic files for detail.

- [Orval multipart upload needs DOM lib](orval-multipart-dom-lib.md) — `lib/api-zod` tsconfig needs `"dom"` in `lib` or generated `File`/`Blob` schemas fail to typecheck.
- [CSS @import ordering in Tailwind v4 index.css](css-import-ordering.md) — `@import` (e.g. Google Fonts) must be the very first statements, before `@plugin`/`@theme`, or it's silently dropped.
- [SSE endpoints break Orval codegen hooks](sse-endpoints-orval.md) — streaming (`text/event-stream`) responses need hand-rolled fetch on the frontend; Orval can't generate a usable hook for them.

---
name: CSS @import ordering in Tailwind v4 index.css
description: Why a Google Fonts (or any) @import silently fails to apply in a Tailwind v4 CSS-first theme file.
---

CSS spec requires `@import` statements to appear before any other statement in a stylesheet (except `@charset`). In a Tailwind v4 CSS-first setup, `index.css` typically starts with `@import 'tailwindcss'` and `@import 'tw-animate-css'`, followed by `@plugin`, `@theme`, `@custom-variant`, etc. If a font `@import` (e.g. Google Fonts) is inserted after any of those non-import statements, the browser silently drops it — no console error, font just doesn't load.

**Why:** Vite/PostCSS pass the `@import` through mostly as-is; the browser (not the build tool) enforces import-ordering and fails silently.

**How to apply:** Always place every remote `url()` `@import` (e.g. Google Fonts) as the absolute first line(s) of the file — even before `@import 'tailwindcss'` itself. Tailwind v4's import resolver inlines its own content in a way that can push a later url-import deeper into the expanded output, re-triggering the ordering warning even when it looked correctly ordered in source.

---
name: SSE endpoints break Orval codegen hooks
description: How to handle a streaming (Server-Sent Events) API endpoint in an Orval + OpenAPI + React Query workspace.
---

Orval generates React Query hooks assuming a single JSON response. An endpoint whose response is `text/event-stream` (SSE) still gets a generated hook, but it's unusable — there's no way to consume a stream through a one-shot `useMutation`/`useQuery` hook.

**Why:** Orval has no concept of streaming responses; it typed the response body as `zod.unknown()` and generated a normal fetch-based hook that resolves once, discarding the stream.

**How to apply:** Keep the SSE endpoint in the OpenAPI spec for documentation/type purposes, but do not use its generated hook. On the frontend, hand-roll a `fetch()` call with a manual `ReadableStream`/`getReader()` loop (or `EventSource` if using GET), parse `data: {...}` frames, and manage state in a custom hook. Invalidate related React Query cache keys manually when the stream completes.

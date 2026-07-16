# LedgerIQ

AI-powered financial statement analyzer: upload a PDF/Excel/CSV statement and get an Arabic, RTL analysis with a health score, KPIs, charts, prioritized recommendations, and a scoped AI copilot chat.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server
- `pnpm --filter @workspace/ledgeriq run dev` — run the web frontend
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from `lib/api-spec/openapi.yaml`
- `pnpm --filter @workspace/db run generate` — generate a migration after DB schema changes
- Required env: `AI_INTEGRATIONS_OPENAI_API_KEY`, `AI_INTEGRATIONS_OPENAI_BASE_URL` (Replit AI Integrations OpenAI provider, no user key needed)
- Optional env: `DATABASE_URL` as a SQLite file path (defaults to `data/asset-ledger.sqlite`)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5 (`artifacts/api-server`)
- Frontend: React + Vite + wouter + TanStack Query + Tailwind v4 (`artifacts/ledgeriq`)
- DB: SQLite + Drizzle ORM (`better-sqlite3`), with migrations applied automatically at startup
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- AI: Replit AI Integrations OpenAI proxy via `@workspace/integrations-openai-ai-server`

## Where things live

- API contract (source of truth): `lib/api-spec/openapi.yaml`
- Generated Zod schemas: `lib/api-zod/src/generated/api.ts`
- Generated React Query hooks: `lib/api-client-react/src/generated/api.ts`
- DB schema: `lib/db/src/schema/` — `analyses`, `kpis`, `recommendations`, `monthly-metrics`, `radar-metrics`, `chat-messages`
- OpenAI client: `lib/integrations-openai-ai-server/src/client.ts`
- File extraction (PDF/Excel/CSV → text): `artifacts/api-server/src/lib/statement-extraction.ts`
- AI analysis prompt + call: `artifacts/api-server/src/lib/financial-analysis.ts`
- API routes: `artifacts/api-server/src/routes/analyses/` (upload+CRUD, chat), `routes/dashboard.ts`
- Frontend pages: `artifacts/ledgeriq/src/pages/` — landing (`/`), `upload.tsx`, `dashboard.tsx`, `analysis.tsx` (detail + copilot chat)
- Theme (dark navy + gold, Tajawal font, full RTL): `artifacts/ledgeriq/src/index.css`

## Architecture decisions

- Analysis creation (`POST /analyses`) is synchronous: the server extracts text and calls the AI model before responding (~10-20s). No background job/polling — accepted for MVP; frontend shows a dedicated loading state during upload.
- Chat send (`POST /analyses/:id/chat`) is SSE-only (`text/event-stream`), so no Orval hook exists for it. The frontend hand-rolls `fetch` + stream parsing in a custom `useChat` hook rather than using generated hooks.
- Chat is scoped per-analysis via a custom `chatMessages` table (not the generic integration-template `conversations`/`messages` schema) since there's no cross-analysis chat or voice feature.
- App is Arabic-first, full RTL (`dir="rtl"`) — a deliberate product choice carried from the original design direction, not a default.

## Product

- Landing page pitches the AI analyzer with a direct upload CTA.
- `/upload`: drag-and-drop PDF/Excel/CSV + optional free-text analysis goal, then a loading state while AI analysis runs synchronously.
- `/dashboard`: aggregate stats (total analyses, average health score) and a list of past analyses.
- `/analyses/:id`: health score gauge, categorized KPIs, monthly revenue/expense/profit chart, health radar chart, prioritized recommendations, and a sidebar AI copilot chat scoped to that analysis's data.

## User preferences

- Visual identity should evoke Bank Alinma (مصرف الإنماء): deep navy base, vivid violet-purple as the dominant brand/primary color, warm coral-pink as a secondary accent used sparingly. No gold/amber.

## Gotchas

- `lib/api-zod`'s `tsconfig.json` needs `"lib": ["es2022", "dom"]` — Orval's multipart upload schema references `File`/`Blob`, which aren't available under a DOM-less lib target.
- CSS `@import` statements (e.g. Google Fonts) must come before any other rule in `index.css`, including `@plugin`/`@theme` — browsers silently ignore imports placed later.
- After changing `lib/db/src/schema/`, run `pnpm --filter @workspace/db run generate` and commit the generated files in `lib/db/drizzle/`. Migrations are applied automatically when the API starts.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details

<!-- generated-by: gsd-doc-writer -->
<p align="center">
  <img src="attached_assets/image_1784131501773.png" alt="LedgerIQ" width="420">
</p>

# LedgerIQ

LedgerIQ is an AI-powered, Arabic-first financial statement analyzer for PDF, Excel, and CSV files, with a bilingual RTL/LTR interface, SQLite persistence, and streaming financial copilot chat.

## Features

- Upload PDF, XLSX, XLS, or CSV statements (up to 20 MB through the web UI).
- Generate a financial health score, categorized KPIs, charts, and prioritized recommendations.
- Tailor an analysis with an optional goal, such as loan preparation or profitability review.
- Ask questions about one statement or compare information across completed analyses.
- Stream assistant responses with Server-Sent Events (SSE).
- Open the browser print dialog for an analysis report.
- Store analyses and chat history in SQLite—no database server required.

## Quick start with Docker

The checked-in environment example targets LM Studio at `http://localhost:1234/v1` with the `openai/gpt-oss-20b` model and a dummy `lm-studio` API key.

1. Clone the repository:

   ```bash
   git clone https://github.com/Tareqhomaid/Asset-Ledger.git
   cd Asset-Ledger
   ```

2. Create the local environment file:

   macOS/Linux:

   ```bash
   cp .env.example .env
   ```

   PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

   When LedgerIQ runs in Docker while LM Studio runs on the host, change the base URL in `.env` to `http://host.docker.internal:1234/v1`. Keep `http://localhost:1234/v1` for a locally started API process.

3. Build the image:

   ```bash
   docker build -t ledgeriq .
   ```

4. Start LedgerIQ with a persistent SQLite volume:

   ```bash
   docker run --rm --name ledgeriq -p 8080:8080 --env-file .env --add-host=host.docker.internal:host-gateway --mount type=volume,source=ledgeriq-data,target=/data ledgeriq
   ```

Open [http://localhost:8080](http://localhost:8080). The health endpoint is [http://localhost:8080/api/healthz](http://localhost:8080/api/healthz).

The container stores SQLite at `/data/asset-ledger.sqlite`. The named `ledgeriq-data` volume keeps the database when the container is stopped or removed, and migrations run automatically at startup.

## Configuration

| Variable | Required | Description |
| --- | --- | --- |
| `AI_INTEGRATIONS_OPENAI_API_KEY` | Yes | Key for the configured OpenAI-compatible endpoint. |
| `AI_INTEGRATIONS_OPENAI_BASE_URL` | Yes | Base URL for the OpenAI-compatible endpoint. |
| `AI_INTEGRATIONS_OPENAI_MODEL` | No | Chat model identifier; defaults to `openai/gpt-oss-20b`. |
| `DATABASE_URL` | No | SQLite file path, or `:memory:`. Locally defaults to `data/asset-ledger.sqlite`; Docker sets `/data/asset-ledger.sqlite`. |
| `PORT` | Outside Docker | API port. Docker sets `8080`. |
| `BASE_PATH` | For web builds | Vite base path. Docker builds with `/`. |
| `LOG_LEVEL` | No | API log level; defaults to `info`. |

Keep `.env` out of version control; only `.env.example` should be committed. `DATABASE_URL` is a file path, not a PostgreSQL connection string.

## Use LedgerIQ

1. **Analyze a statement:** open `/upload`, select a supported file, optionally choose an analysis goal, and review the generated score, KPIs, charts, summary, and recommendations.
2. **Ask the copilot:** open an analysis for statement-scoped questions, or open `/assistant` to create sessions and compare completed analyses.
3. **Check the service:** run `curl http://localhost:8080/api/healthz`; a healthy server returns `{"status":"ok"}`.

## Architecture and API

| Area | Technology | Location |
| --- | --- | --- |
| Web | React 19, Vite 7, Tailwind CSS 4, TanStack Query, Recharts | `artifacts/ledgeriq` |
| API | Node.js 24, Express 5, Multer, PDF/Excel extraction | `artifacts/api-server` |
| Data | SQLite, `better-sqlite3`, Drizzle ORM | `lib/db` |
| Contracts | OpenAPI, Orval, Zod, generated React Query hooks | `lib/api-spec`, `lib/api-zod`, `lib/api-client-react` |
| AI | OpenAI-compatible client | `lib/integrations-openai-ai-server` |

The production Express process serves both the single-page application and `/api/*` from port `8080`. The multi-stage image runs as a non-root user and includes a health check.

Useful routes:

- `GET /api/healthz` — health check.
- `GET|POST /api/analyses` — list analyses or upload a statement.
- `GET|DELETE /api/analyses/:id` — read or delete an analysis.
- `GET|POST /api/analyses/:id/chat` — read chat history or stream a scoped reply.
- `GET /api/dashboard/summary` — aggregate statistics and score history.
- `GET|POST /api/dashboard/chat/sessions` — list or create cross-analysis chat sessions.

The API contract is `lib/api-spec/openapi.yaml`. The message-sending endpoints at `/api/analyses/:id/chat`, `/api/dashboard/chat`, and `/api/dashboard/chat/sessions/:sessionId/chat` return `text/event-stream`.

## Local setup and verification

Outside Docker, install Node.js 24 and activate the pnpm version used by the image:

```bash
corepack enable
corepack prepare pnpm@10.17.1 --activate
pnpm install --frozen-lockfile
```

The root preinstall script invokes `sh`; on Windows, run the pnpm install in an environment where `sh` is available.

The API start script reads the AI settings and port from the root `.env`. For a production-like local run, also export `PORT=8080`, `BASE_PATH=/`, and `NODE_ENV=production`, then run:

```bash
pnpm --filter @workspace/ledgeriq run build
pnpm --filter @workspace/api-server run build
pnpm --filter @workspace/api-server run start
```

The server uses `data/asset-ledger.sqlite` unless `DATABASE_URL` is set. After changing a schema in `lib/db/src/schema`, generate and commit a migration:

```bash
pnpm --filter @workspace/db run generate
```

Run the current repository checks:

```bash
pnpm run typecheck
PORT=8080 BASE_PATH=/ pnpm run build
```

PowerShell equivalent for the build:

```powershell
$env:PORT = "8080"
$env:BASE_PATH = "/"
$env:NODE_ENV = "production"
pnpm run build
```

There is currently no automated test suite in the repository.

## Project structure

```text
artifacts/
  ledgeriq/                         React web application
  api-server/                       Express API and document processing
lib/
  api-spec/                         OpenAPI source contract
  api-client-react/                 Generated API client and query hooks
  api-zod/                          Generated runtime validation schemas
  db/                               SQLite schema and migrations
  integrations-openai-ai-server/    OpenAI-compatible client
Dockerfile                          Production image
pnpm-workspace.yaml                 Monorepo workspace configuration
```

## Data handling

Uploads are parsed in memory. Extracted financial content is sent to the configured AI endpoint; filenames, generated analysis data, and chat history are stored in SQLite. Review your provider's security and retention policies before processing sensitive statements.

> [!WARNING]
> The API currently has no authentication layer and enables CORS globally. Add access control, HTTPS, and deployment-specific hardening before exposing it to the public internet.

## License

The root `package.json` declares the project under the MIT license. A standalone `LICENSE` file is not currently included.

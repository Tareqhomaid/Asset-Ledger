FROM node:24-bookworm-slim AS build

ENV PNPM_HOME=/pnpm
ENV PATH=$PNPM_HOME:$PATH

WORKDIR /app

RUN corepack enable \
    && corepack prepare pnpm@10.17.1 --activate

COPY pnpm-lock.yaml pnpm-workspace.yaml package.json .npmrc ./
RUN pnpm fetch --frozen-lockfile

COPY . .
RUN pnpm install --offline --frozen-lockfile

ENV NODE_ENV=production
ENV PORT=8080
ENV BASE_PATH=/

RUN pnpm run typecheck \
    && pnpm --filter @workspace/ledgeriq run build \
    && pnpm --filter @workspace/api-server run build \
    && pnpm --filter=@workspace/api-server deploy /prod/api-server --prod --legacy

FROM node:24-bookworm-slim AS runtime

ENV NODE_ENV=production
ENV PORT=8080
ENV DATABASE_URL=/data/asset-ledger.sqlite

WORKDIR /app

RUN mkdir /data && chown node:node /data

COPY --from=build --chown=node:node /app/artifacts/api-server/dist ./artifacts/api-server/dist
COPY --from=build --chown=node:node /prod/api-server/node_modules ./artifacts/api-server/node_modules
COPY --from=build --chown=node:node /app/artifacts/ledgeriq/dist/public ./artifacts/ledgeriq/dist/public
COPY --from=build --chown=node:node /app/lib/db/drizzle ./lib/db/drizzle

USER node

EXPOSE 8080
VOLUME ["/data"]

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + process.env.PORT + '/api/healthz').then((response) => { if (!response.ok) process.exit(1) }).catch(() => process.exit(1))"

CMD ["node", "--enable-source-maps", "artifacts/api-server/dist/index.mjs"]

import { mkdirSync } from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import * as schema from "./schema";

const defaultDatabasePath = path.resolve(
  import.meta.dirname,
  "../../../data/asset-ledger.sqlite",
);
const configuredDatabasePath =
  process.env.DATABASE_URL?.trim() || defaultDatabasePath;
export const databasePath =
  configuredDatabasePath === ":memory:"
    ? configuredDatabasePath
    : path.resolve(configuredDatabasePath);

if (databasePath !== ":memory:") {
  mkdirSync(path.dirname(databasePath), { recursive: true });
}

const sqlite = new Database(databasePath, { timeout: 5_000 });
sqlite.pragma("foreign_keys = ON");
sqlite.pragma("journal_mode = WAL");
sqlite.pragma("synchronous = NORMAL");

export const db = drizzle(sqlite, { schema });

const migrationsFolder =
  process.env.DATABASE_MIGRATIONS_PATH?.trim() ||
  path.resolve(import.meta.dirname, "../../../lib/db/drizzle");
migrate(db, { migrationsFolder });

export * from "./schema";

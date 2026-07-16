import { sql } from "drizzle-orm";
import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { chatSessionsTable } from "./chat-sessions";

export const dashboardChatMessagesTable = sqliteTable(
  "dashboard_chat_messages",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    sessionId: integer("session_id").references(() => chatSessionsTable.id, {
      onDelete: "cascade",
    }),
    role: text("role", { enum: ["user", "assistant"] }).notNull(),
    content: text("content").notNull(),
    createdAt: integer("created_at", { mode: "timestamp_ms" })
      .notNull()
      .default(
        sql`(cast((julianday('now') - 2440587.5) * 86400000 as integer))`,
      ),
  },
);

export const insertDashboardChatMessageSchema = createInsertSchema(
  dashboardChatMessagesTable,
).omit({ id: true, createdAt: true });
export type InsertDashboardChatMessage = z.infer<
  typeof insertDashboardChatMessageSchema
>;
export type DashboardChatMessage =
  typeof dashboardChatMessagesTable.$inferSelect;

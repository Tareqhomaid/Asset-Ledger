import { sql } from "drizzle-orm";
import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const analysesTable = sqliteTable("analyses", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  fileName: text("file_name").notNull(),
  status: text("status", { enum: ["processing", "completed", "failed"] })
    .notNull()
    .default("processing"),
  companyName: text("company_name"),
  periodLabel: text("period_label"),
  currency: text("currency"),
  healthScore: integer("health_score"),
  summary: text("summary"),
  errorMessage: text("error_message"),
  goal: text("goal"),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .default(sql`(cast((julianday('now') - 2440587.5) * 86400000 as integer))`),
});

export const insertAnalysisSchema = createInsertSchema(analysesTable).omit({
  id: true,
  createdAt: true,
});
export type InsertAnalysis = z.infer<typeof insertAnalysisSchema>;
export type Analysis = typeof analysesTable.$inferSelect;

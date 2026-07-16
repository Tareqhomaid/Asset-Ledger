import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { analysesTable } from "./analyses";

export const kpisTable = sqliteTable("kpis", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  analysisId: integer("analysis_id")
    .notNull()
    .references(() => analysesTable.id, { onDelete: "cascade" }),
  label: text("label").notNull(),
  value: text("value").notNull(),
  rawValue: real("raw_value"),
  delta: real("delta"),
  trend: text("trend", { enum: ["up", "down", "flat"] }).notNull(),
  category: text("category", {
    enum: ["profitability", "liquidity", "leverage", "efficiency"],
  }).notNull(),
});

export const insertKpiSchema = createInsertSchema(kpisTable).omit({
  id: true,
});
export type InsertKpi = z.infer<typeof insertKpiSchema>;
export type Kpi = typeof kpisTable.$inferSelect;

import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { analysesTable } from "./analyses";

export const monthlyMetricsTable = sqliteTable("monthly_metrics", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  analysisId: integer("analysis_id")
    .notNull()
    .references(() => analysesTable.id, { onDelete: "cascade" }),
  month: text("month").notNull(),
  revenue: real("revenue").notNull(),
  expenses: real("expenses").notNull(),
  profit: real("profit").notNull(),
});

export const insertMonthlyMetricSchema = createInsertSchema(
  monthlyMetricsTable,
).omit({ id: true });
export type InsertMonthlyMetric = z.infer<typeof insertMonthlyMetricSchema>;
export type MonthlyMetric = typeof monthlyMetricsTable.$inferSelect;

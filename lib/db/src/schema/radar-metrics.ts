import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { analysesTable } from "./analyses";

export const radarMetricsTable = sqliteTable("radar_metrics", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  analysisId: integer("analysis_id")
    .notNull()
    .references(() => analysesTable.id, { onDelete: "cascade" }),
  axis: text("axis", {
    enum: [
      "profitability",
      "liquidity",
      "leverage",
      "efficiency",
      "growth",
      "risk",
    ],
  }).notNull(),
  score: real("score").notNull(),
});

export const insertRadarMetricSchema = createInsertSchema(
  radarMetricsTable,
).omit({ id: true });
export type InsertRadarMetric = z.infer<typeof insertRadarMetricSchema>;
export type RadarMetric = typeof radarMetricsTable.$inferSelect;

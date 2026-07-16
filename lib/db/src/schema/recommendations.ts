import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { analysesTable } from "./analyses";

export const recommendationsTable = sqliteTable("recommendations", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  analysisId: integer("analysis_id")
    .notNull()
    .references(() => analysesTable.id, { onDelete: "cascade" }),
  priority: text("priority", { enum: ["high", "medium", "low"] }).notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  impact: text("impact"),
});

export const insertRecommendationSchema = createInsertSchema(
  recommendationsTable,
).omit({ id: true });
export type InsertRecommendation = z.infer<typeof insertRecommendationSchema>;
export type Recommendation = typeof recommendationsTable.$inferSelect;

import { Router, type IRouter } from "express";
import { desc, eq, sql } from "drizzle-orm";
import { db, analysesTable } from "@workspace/db";
import { GetDashboardSummaryResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/dashboard/summary", async (_req, res): Promise<void> => {
  const rows = await db
    .select()
    .from(analysesTable)
    .orderBy(desc(analysesTable.createdAt));

  const completed = rows.filter(
    (row) => row.status === "completed" && row.healthScore !== null,
  );

  const averageHealthScore =
    completed.length > 0
      ? completed.reduce((sum, row) => sum + (row.healthScore ?? 0), 0) /
        completed.length
      : null;

  const latestAnalysis = rows[0] ?? null;

  const healthScoreTrend = completed
    .slice(0, 12)
    .reverse()
    .map((row) => ({
      analysisId: row.id,
      label: row.periodLabel ?? row.fileName,
      healthScore: row.healthScore,
      createdAt: row.createdAt,
    }));

  res.json(
    GetDashboardSummaryResponse.parse({
      totalAnalyses: rows.length,
      averageHealthScore,
      latestAnalysis,
      healthScoreTrend,
    }),
  );
});

export default router;

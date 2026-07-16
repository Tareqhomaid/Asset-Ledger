import { Router, type IRouter } from "express";
import multer from "multer";
import { eq, desc } from "drizzle-orm";
import {
  db,
  analysesTable,
  kpisTable,
  recommendationsTable,
  monthlyMetricsTable,
  radarMetricsTable,
} from "@workspace/db";
import {
  ListAnalysesResponse,
  GetAnalysisParams,
  GetAnalysisResponse,
  DeleteAnalysisParams,
  CreateAnalysisResponse,
} from "@workspace/api-zod";
import { logger } from "../../lib/logger";
import { extractStatementText } from "../../lib/statement-extraction";
import { analyzeFinancialStatement } from "../../lib/financial-analysis";
import chatRouter from "./chat";

const router: IRouter = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 25 * 1024 * 1024 },
});

router.get("/analyses", async (_req, res): Promise<void> => {
  const rows = await db
    .select()
    .from(analysesTable)
    .orderBy(desc(analysesTable.createdAt));
  res.json(ListAnalysesResponse.parse(rows));
});

router.post(
  "/analyses",
  upload.single("file"),
  async (req, res): Promise<void> => {
    const file = req.file;
    if (!file) {
      res.status(400).json({ error: "A file is required" });
      return;
    }

    // multer/multipart parses non-ASCII filenames (e.g. Arabic) as latin1;
    // re-decode as UTF-8 so names like "تقرير.pdf" don't render as mojibake.
    file.originalname = Buffer.from(file.originalname, "latin1").toString(
      "utf8",
    );

    const goal =
      typeof req.body?.goal === "string" && req.body.goal.trim().length > 0
        ? req.body.goal.trim()
        : undefined;

    const [analysis] = await db
      .insert(analysesTable)
      .values({
        fileName: file.originalname,
        status: "processing",
        goal: goal ?? null,
      })
      .returning();

    try {
      const statementText = await extractStatementText(
        file.buffer,
        file.mimetype,
        file.originalname,
      );

      if (!statementText.trim()) {
        throw new Error(
          "Could not extract any text from the uploaded file. It may be scanned/image-based or empty.",
        );
      }

      const result = await analyzeFinancialStatement(statementText, goal);

      const [updated] = await db
        .update(analysesTable)
        .set({
          status: "completed",
          companyName: result.companyName,
          periodLabel: result.periodLabel,
          currency: result.currency,
          healthScore: Math.round(result.healthScore),
          summary: result.summary,
        })
        .where(eq(analysesTable.id, analysis.id))
        .returning();

      if (result.kpis.length > 0) {
        await db.insert(kpisTable).values(
          result.kpis.map((kpi: (typeof result.kpis)[number]) => ({
            analysisId: analysis.id,
            ...kpi,
          })),
        );
      }

      if (result.recommendations.length > 0) {
        await db.insert(recommendationsTable).values(
          result.recommendations.map(
            (rec: (typeof result.recommendations)[number]) => ({
              analysisId: analysis.id,
              ...rec,
            }),
          ),
        );
      }

      if (result.monthlyMetrics.length > 0) {
        await db.insert(monthlyMetricsTable).values(
          result.monthlyMetrics.map(
            (metric: (typeof result.monthlyMetrics)[number]) => ({
              analysisId: analysis.id,
              ...metric,
            }),
          ),
        );
      }

      if (result.radarMetrics.length > 0) {
        await db.insert(radarMetricsTable).values(
          result.radarMetrics.map(
            (metric: (typeof result.radarMetrics)[number]) => ({
              analysisId: analysis.id,
              ...metric,
            }),
          ),
        );
      }

      const [kpis, recommendations, monthlyMetrics, radarMetrics] =
        await Promise.all([
          db
            .select()
            .from(kpisTable)
            .where(eq(kpisTable.analysisId, analysis.id)),
          db
            .select()
            .from(recommendationsTable)
            .where(eq(recommendationsTable.analysisId, analysis.id)),
          db
            .select()
            .from(monthlyMetricsTable)
            .where(eq(monthlyMetricsTable.analysisId, analysis.id)),
          db
            .select()
            .from(radarMetricsTable)
            .where(eq(radarMetricsTable.analysisId, analysis.id)),
        ]);

      res.status(201).json(
        CreateAnalysisResponse.parse({
          ...updated,
          kpis,
          recommendations,
          monthlyMetrics,
          radarMetrics,
        }),
      );
    } catch (err) {
      req.log.error({ err }, "Failed to analyze financial statement");
      const message =
        err instanceof Error ? err.message : "Analysis failed unexpectedly";
      await db
        .update(analysesTable)
        .set({ status: "failed", errorMessage: message })
        .where(eq(analysesTable.id, analysis.id));

      res.status(400).json({ error: message });
    }
  },
);

router.get("/analyses/:id", async (req, res): Promise<void> => {
  const params = GetAnalysisParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [analysis] = await db
    .select()
    .from(analysesTable)
    .where(eq(analysesTable.id, params.data.id));

  if (!analysis) {
    res.status(404).json({ error: "Analysis not found" });
    return;
  }

  const [kpis, recommendations, monthlyMetrics, radarMetrics] =
    await Promise.all([
      db
        .select()
        .from(kpisTable)
        .where(eq(kpisTable.analysisId, analysis.id)),
      db
        .select()
        .from(recommendationsTable)
        .where(eq(recommendationsTable.analysisId, analysis.id)),
      db
        .select()
        .from(monthlyMetricsTable)
        .where(eq(monthlyMetricsTable.analysisId, analysis.id)),
      db
        .select()
        .from(radarMetricsTable)
        .where(eq(radarMetricsTable.analysisId, analysis.id)),
    ]);

  res.json(
    GetAnalysisResponse.parse({
      ...analysis,
      kpis,
      recommendations,
      monthlyMetrics,
      radarMetrics,
    }),
  );
});

router.delete("/analyses/:id", async (req, res): Promise<void> => {
  const params = DeleteAnalysisParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [deleted] = await db
    .delete(analysesTable)
    .where(eq(analysesTable.id, params.data.id))
    .returning();

  if (!deleted) {
    res.status(404).json({ error: "Analysis not found" });
    return;
  }

  res.sendStatus(204);
});

router.use(chatRouter);

export default router;

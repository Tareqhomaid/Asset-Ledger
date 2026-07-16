import { Router, type IRouter } from "express";
import { eq, asc } from "drizzle-orm";
import {
  db,
  analysesTable,
  chatMessagesTable,
  kpisTable,
  recommendationsTable,
  monthlyMetricsTable,
  radarMetricsTable,
} from "@workspace/db";
import {
  openai,
  openaiModel,
} from "@workspace/integrations-openai-ai-server";
import {
  ListChatMessagesParams,
  ListChatMessagesResponse,
  SendChatMessageParams,
  SendChatMessageBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/analyses/:id/chat", async (req, res): Promise<void> => {
  const params = ListChatMessagesParams.safeParse(req.params);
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

  const messages = await db
    .select()
    .from(chatMessagesTable)
    .where(eq(chatMessagesTable.analysisId, params.data.id))
    .orderBy(asc(chatMessagesTable.createdAt));

  res.json(ListChatMessagesResponse.parse(messages));
});

router.post("/analyses/:id/chat", async (req, res): Promise<void> => {
  const params = SendChatMessageParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const body = SendChatMessageBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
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

  const [kpis, recommendations, monthlyMetrics, radarMetrics, priorMessages] =
    await Promise.all([
      db.select().from(kpisTable).where(eq(kpisTable.analysisId, analysis.id)),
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
      db
        .select()
        .from(chatMessagesTable)
        .where(eq(chatMessagesTable.analysisId, analysis.id))
        .orderBy(asc(chatMessagesTable.createdAt)),
    ]);

  await db.insert(chatMessagesTable).values({
    analysisId: analysis.id,
    role: "user",
    content: body.data.content,
  });

  const contextBlock = JSON.stringify({
    fileName: analysis.fileName,
    companyName: analysis.companyName,
    periodLabel: analysis.periodLabel,
    currency: analysis.currency,
    healthScore: analysis.healthScore,
    userStatedGoal: analysis.goal,
    summary: analysis.summary,
    kpis,
    recommendations,
    monthlyOrQuarterlyBreakdown: monthlyMetrics,
    radarScoresByCategory: radarMetrics,
  });

  const systemPrompt = `You are the LedgerIQ AI copilot, an expert financial analyst. Answer the user's questions using ONLY the specific financial analysis data below, which was extracted from the file they uploaded (${analysis.fileName}). This is real, period-by-period data (see monthlyOrQuarterlyBreakdown) -- always use it to ground period-specific questions (e.g. "why did Q2 drop") instead of giving generic, speculative, or hedged answers. Be concise, concrete, and cite actual numbers from the data. Never claim the breakdown is unavailable if monthlyOrQuarterlyBreakdown has entries -- compute the answer from them (e.g. compare revenue/expenses/profit across periods). If something truly isn't derivable from the data, say so explicitly rather than guessing. CRITICAL LANGUAGE RULE: You MUST detect the language of the user's latest message and respond ONLY in that language — regardless of what language previous messages were in. If the user's latest message is in English, your entire response must be in English. If the user's latest message is in Arabic, your entire response must be in Arabic. Never mix languages.

Analysis data (JSON):
${contextBlock}`;

  const chatHistory = priorMessages.map((message) => ({
    role: message.role as "user" | "assistant",
    content: message.content,
  }));

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders?.();

  let fullResponse = "";

  try {
    const stream = await openai.chat.completions.create({
      model: openaiModel,
      max_completion_tokens: 8192,
      messages: [
        { role: "system", content: systemPrompt },
        ...chatHistory,
        { role: "user", content: body.data.content },
      ],
      stream: true,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) {
        fullResponse += content;
        res.write(`data: ${JSON.stringify({ content })}\n\n`);
      }
    }

    if (fullResponse.trim()) {
      await db.insert(chatMessagesTable).values({
        analysisId: analysis.id,
        role: "assistant",
        content: fullResponse,
      });
    }

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  } catch (err) {
    req.log.error({ err }, "Chat streaming failed");
    res.write(
      `data: ${JSON.stringify({ error: "تعذر إكمال الرد. حاول مرة أخرى." })}\n\n`,
    );
    res.end();
  }
});

export default router;

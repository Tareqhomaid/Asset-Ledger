import { Router, type IRouter } from "express";
import { asc, desc, eq } from "drizzle-orm";
import {
  db,
  analysesTable,
  kpisTable,
  recommendationsTable,
  dashboardChatMessagesTable,
} from "@workspace/db";
import {
  openai,
  openaiModel,
} from "@workspace/integrations-openai-ai-server";
import {
  ListDashboardChatMessagesResponse,
  SendDashboardChatMessageBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/dashboard/chat", async (_req, res): Promise<void> => {
  const messages = await db
    .select()
    .from(dashboardChatMessagesTable)
    .orderBy(asc(dashboardChatMessagesTable.createdAt));

  res.json(ListDashboardChatMessagesResponse.parse(messages));
});

router.post("/dashboard/chat", async (req, res): Promise<void> => {
  const body = SendDashboardChatMessageBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  const analyses = await db
    .select()
    .from(analysesTable)
    .where(eq(analysesTable.status, "completed"))
    .orderBy(desc(analysesTable.createdAt));

  const analysesWithDetails = await Promise.all(
    analyses.map(async (analysis) => {
      const [kpis, recommendations] = await Promise.all([
        db
          .select()
          .from(kpisTable)
          .where(eq(kpisTable.analysisId, analysis.id)),
        db
          .select()
          .from(recommendationsTable)
          .where(eq(recommendationsTable.analysisId, analysis.id)),
      ]);
      return {
        id: analysis.id,
        fileName: analysis.fileName,
        companyName: analysis.companyName,
        periodLabel: analysis.periodLabel,
        currency: analysis.currency,
        healthScore: analysis.healthScore,
        userStatedGoal: analysis.goal,
        summary: analysis.summary,
        kpis,
        recommendations,
      };
    }),
  );

  const priorMessages = await db
    .select()
    .from(dashboardChatMessagesTable)
    .orderBy(asc(dashboardChatMessagesTable.createdAt));

  await db.insert(dashboardChatMessagesTable).values({
    role: "user",
    content: body.data.content,
  });

  const contextBlock = JSON.stringify({
    totalAnalyses: analyses.length,
    analyses: analysesWithDetails,
  });

  const systemPrompt = `You are the LedgerIQ AI assistant, an expert financial analyst. You have access to ALL of the user's uploaded financial analyses below (not just one). Use this real data to answer general questions, compare companies/periods across analyses, and proactively suggest recommendations when asked. Be concise, concrete, and cite actual numbers. If the user asks about a specific company/analysis, look it up by name in the data. If there are no analyses yet, tell the user to upload a financial statement first. Never invent numbers not present in the data. Respond in Arabic.

All analyses data (JSON):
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
      await db.insert(dashboardChatMessagesTable).values({
        role: "assistant",
        content: fullResponse,
      });
    }

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  } catch (err) {
    req.log.error({ err }, "Dashboard chat streaming failed");
    res.write(
      `data: ${JSON.stringify({ error: "تعذر إكمال الرد. حاول مرة أخرى." })}\n\n`,
    );
    res.end();
  }
});

export default router;

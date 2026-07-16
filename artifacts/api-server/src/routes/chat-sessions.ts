import { Router, type IRouter } from "express";
import { asc, desc, eq } from "drizzle-orm";
import {
  db,
  analysesTable,
  kpisTable,
  recommendationsTable,
  dashboardChatMessagesTable,
  chatSessionsTable,
} from "@workspace/db";
import {
  openai,
  openaiModel,
} from "@workspace/integrations-openai-ai-server";
import { z } from "zod";

const router: IRouter = Router();

// List all sessions
router.get("/dashboard/chat/sessions", async (_req, res): Promise<void> => {
  const sessions = await db
    .select()
    .from(chatSessionsTable)
    .orderBy(desc(chatSessionsTable.createdAt));
  res.json(sessions);
});

// Create a new session
router.post("/dashboard/chat/sessions", async (_req, res): Promise<void> => {
  const [session] = await db
    .insert(chatSessionsTable)
    .values({ title: "محادثة جديدة" })
    .returning();
  res.status(201).json(session);
});

// Delete a session
router.delete("/dashboard/chat/sessions/:sessionId", async (req, res): Promise<void> => {
  const sessionId = Number(req.params.sessionId);
  if (isNaN(sessionId)) { res.status(400).json({ error: "Invalid sessionId" }); return; }
  await db.delete(chatSessionsTable).where(eq(chatSessionsTable.id, sessionId));
  res.status(204).send();
});

// List messages in a session
router.get("/dashboard/chat/sessions/:sessionId/messages", async (req, res): Promise<void> => {
  const sessionId = Number(req.params.sessionId);
  if (isNaN(sessionId)) { res.status(400).json({ error: "Invalid sessionId" }); return; }
  const messages = await db
    .select()
    .from(dashboardChatMessagesTable)
    .where(eq(dashboardChatMessagesTable.sessionId, sessionId))
    .orderBy(asc(dashboardChatMessagesTable.createdAt));
  res.json(messages);
});

// Send a message in a session (SSE)
router.post("/dashboard/chat/sessions/:sessionId/chat", async (req, res): Promise<void> => {
  const sessionId = Number(req.params.sessionId);
  if (isNaN(sessionId)) { res.status(400).json({ error: "Invalid sessionId" }); return; }

  const body = z.object({ content: z.string().min(1) }).safeParse(req.body);
  if (!body.success) { res.status(400).json({ error: body.error.message }); return; }

  const [session] = await db.select().from(chatSessionsTable).where(eq(chatSessionsTable.id, sessionId));
  if (!session) { res.status(404).json({ error: "Session not found" }); return; }

  const analyses = await db
    .select()
    .from(analysesTable)
    .where(eq(analysesTable.status, "completed"))
    .orderBy(desc(analysesTable.createdAt));

  const analysesWithDetails = await Promise.all(
    analyses.map(async (analysis) => {
      const [kpis, recommendations] = await Promise.all([
        db.select().from(kpisTable).where(eq(kpisTable.analysisId, analysis.id)),
        db.select().from(recommendationsTable).where(eq(recommendationsTable.analysisId, analysis.id)),
      ]);
      return {
        id: analysis.id,
        fileName: analysis.fileName,
        companyName: analysis.companyName,
        periodLabel: analysis.periodLabel,
        currency: analysis.currency,
        healthScore: analysis.healthScore,
        summary: analysis.summary,
        kpis,
        recommendations,
      };
    }),
  );

  const priorMessages = await db
    .select()
    .from(dashboardChatMessagesTable)
    .where(eq(dashboardChatMessagesTable.sessionId, sessionId))
    .orderBy(asc(dashboardChatMessagesTable.createdAt));

  // Insert user message
  await db.insert(dashboardChatMessagesTable).values({
    sessionId,
    role: "user",
    content: body.data.content,
  });

  // Auto-title the session from first user message
  if (priorMessages.length === 0 && session.title === "محادثة جديدة") {
    const autoTitle = body.data.content.slice(0, 50);
    await db.update(chatSessionsTable).set({ title: autoTitle }).where(eq(chatSessionsTable.id, sessionId));
  }

  const contextBlock = JSON.stringify({ totalAnalyses: analyses.length, analyses: analysesWithDetails });

  const systemPrompt = `You are the LedgerIQ AI assistant, an expert financial analyst. You have access to ALL of the user's uploaded financial analyses below. Use this real data to answer questions, compare companies/periods, and give recommendations. Be concise and cite actual numbers. If no analyses are uploaded yet, tell the user to upload first. Never invent numbers not in the data.
CRITICAL LANGUAGE RULE: You MUST detect the language of the user's latest message and respond ONLY in that language — regardless of what language previous messages were in. If the user's latest message is in English, your entire response must be in English. If the user's latest message is in Arabic, your entire response must be in Arabic.

All analyses data (JSON):
${contextBlock}`;

  const chatHistory = priorMessages.map((m) => ({
    role: m.role as "user" | "assistant",
    content: m.content,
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
        sessionId,
        role: "assistant",
        content: fullResponse,
      });
    }

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  } catch (err) {
    req.log.error({ err }, "Session chat streaming failed");
    res.write(`data: ${JSON.stringify({ error: "تعذر إكمال الرد. حاول مرة أخرى." })}\n\n`);
    res.end();
  }
});

export default router;

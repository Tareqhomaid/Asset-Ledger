import { z } from "zod/v4";
import {
  openai,
  openaiModel,
  zodResponseFormat,
} from "@workspace/integrations-openai-ai-server";
import { logger } from "./logger";

const kpiSchema = z.object({
  label: z.string(),
  value: z.string(),
  rawValue: z.number().nullable(),
  delta: z.number().nullable(),
  trend: z.enum(["up", "down", "flat"]),
  category: z.enum(["profitability", "liquidity", "leverage", "efficiency"]),
});

const recommendationSchema = z.object({
  priority: z.enum(["high", "medium", "low"]),
  title: z.string(),
  description: z.string(),
  impact: z.string().nullable(),
});

const monthlyMetricSchema = z.object({
  month: z.string(),
  revenue: z.number(),
  expenses: z.number(),
  profit: z.number(),
});

const radarMetricSchema = z.object({
  axis: z.enum([
    "profitability",
    "liquidity",
    "leverage",
    "efficiency",
    "growth",
    "risk",
  ]),
  score: z.number().min(0).max(100),
});

export const financialAnalysisResultSchema = z.object({
  companyName: z.string().nullable(),
  periodLabel: z.string().nullable(),
  currency: z.string().nullable(),
  healthScore: z.number().min(0).max(100),
  summary: z.string(),
  kpis: z.array(kpiSchema),
  recommendations: z.array(recommendationSchema),
  monthlyMetrics: z.array(monthlyMetricSchema),
  radarMetrics: z.array(radarMetricSchema),
});

export type FinancialAnalysisResult = z.infer<
  typeof financialAnalysisResultSchema
>;

const SYSTEM_PROMPT = `You are LedgerIQ, an expert financial analyst AI. You are given raw text extracted from a company's financial statement (income statement, balance sheet, or similar). Analyze it thoroughly and respond with ONLY a JSON object (no markdown fences, no commentary) matching this exact shape:

{
  "companyName": string | null,
  "periodLabel": string | null,          // e.g. "FY2025" or "Q3 2025"
  "currency": string | null,             // e.g. "USD", "SAR"
  "healthScore": number,                 // 0-100 overall financial health score
  "summary": string,                     // 2-4 sentence executive summary, written in Arabic
  "kpis": [
    {
      "label": string,                   // in Arabic, e.g. "هامش الربح الصافي"
      "value": string,                   // formatted, e.g. "24.3%" or "1.8x"
      "rawValue": number | null,
      "delta": number | null,            // period-over-period change, if derivable, else null
      "trend": "up" | "down" | "flat",
      "category": "profitability" | "liquidity" | "leverage" | "efficiency"
    }
  ],
  "recommendations": [
    {
      "priority": "high" | "medium" | "low",
      "title": string,                   // in Arabic
      "description": string,             // in Arabic, actionable and specific
      "impact": string | null            // e.g. "+12% في هامش الربح" or null
    }
  ],
  "monthlyMetrics": [
    { "month": string, "revenue": number, "expenses": number, "profit": number }
  ],
  "radarMetrics": [
    { "axis": "profitability" | "liquidity" | "leverage" | "efficiency" | "growth" | "risk", "score": number }
  ]
}

Rules:
- Write "summary", KPI "label" values, and all recommendation "title"/"description"/"impact" text in Arabic. Numbers and currency codes stay in their normal format.
- Provide exactly 8 kpis: two from each category (profitability, liquidity, leverage, efficiency). The UI renders these in a 4-per-row grid, so the count must always be a multiple of 4 -- never leave a row incomplete.
- Provide 3-6 recommendations ordered by priority (high first).
- Provide exactly 6 radarMetrics, one per axis: profitability, liquidity, leverage, efficiency, growth, risk.
- For monthlyMetrics: if the statement contains monthly or quarterly breakdowns, extract them faithfully. If only a single period totals are available, derive a reasonable monthly split (e.g. even distribution or based on any partial data present) and clearly do your best -- never leave the array empty; provide at least 1 entry.
- If a field cannot be determined, use null (not empty string) for nullable fields.
- If the user provided an analysis goal, tailor the summary and recommendations toward that goal.
- Respond with raw JSON only, no markdown code fences.`;

export async function analyzeFinancialStatement(
  statementText: string,
  goal: string | undefined,
): Promise<FinancialAnalysisResult> {
  const userContent = [
    goal ? `Analysis goal stated by the user: ${goal}` : null,
    "Financial statement content:",
    statementText.slice(0, 60_000),
  ]
    .filter(Boolean)
    .join("\n\n");

  const response = await openai.chat.completions.create({
    model: openaiModel,
    max_completion_tokens: 8192,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userContent },
    ],
    response_format: zodResponseFormat(
      financialAnalysisResultSchema,
      "financial_analysis",
    ),
  });

  const raw = response.choices[0]?.message?.content;
  if (!raw) {
    throw new Error("AI analysis returned no content");
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(raw);
  } catch (err) {
    logger.error({ err, raw }, "Failed to parse AI analysis JSON");
    throw new Error("AI analysis returned invalid JSON");
  }

  return financialAnalysisResultSchema.parse(parsedJson);
}

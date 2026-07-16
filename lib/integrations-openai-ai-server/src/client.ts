import OpenAI from "openai";

const baseURL = process.env.AI_INTEGRATIONS_OPENAI_BASE_URL?.trim();
const apiKey = process.env.AI_INTEGRATIONS_OPENAI_API_KEY?.trim();

if (!baseURL) {
  throw new Error(
    "AI_INTEGRATIONS_OPENAI_BASE_URL must be set in the environment.",
  );
}

if (!apiKey) {
  throw new Error(
    "AI_INTEGRATIONS_OPENAI_API_KEY must be set in the environment.",
  );
}

export const openaiModel =
  process.env.AI_INTEGRATIONS_OPENAI_MODEL?.trim() || "openai/gpt-oss-20b";

export const openai = new OpenAI({
  apiKey,
  baseURL,
});

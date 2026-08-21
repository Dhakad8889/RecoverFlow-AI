import Anthropic from "@anthropic-ai/sdk";
import { env } from "../config/env.js";

const anthropic = new Anthropic({ apiKey: env.anthropicApiKey });

// Used by diagnosisAgent + decisionAgent to get a structured verdict on a case.
export async function getRecoveryVerdict(caseContext) {
  const prompt = `You are a revenue recovery analyst. Given this case, return ONLY JSON with keys
"diagnosis" (short reasoning string), "recommendedAction" (one of retry_link, reminder, human_review, stop),
and "recoveryLikelihood" (low, medium, high).

Case:
${JSON.stringify(caseContext, null, 2)}`;

  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 300,
    messages: [{ role: "user", content: prompt }],
  });

  const text = response.content.map((c) => c.text || "").join("");
  return JSON.parse(text.replace(/```json|```/g, "").trim());
}

// backend/src/agent/llm.ts
import Groq from "groq-sdk";

const apiKey = process.env.GROQ_API_KEY;

if (!apiKey) {
  console.error("❌ GROQ_API_KEY is missing — LLM calls will fail.");
}

export const client = new Groq({
  apiKey,
});

export const MODEL =
  process.env.GROQ_MODEL || "llama-3.3-70b-versatile";

export async function callGroqChat(opts: {
  systemPrompt: string;
  userPrompt: string;
}) {
  const { systemPrompt, userPrompt } = opts;

  const resp = await client.chat.completions.create({
    model: MODEL,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    temperature: 0.2,
  });

  const text =
    resp.choices?.[0]?.message?.content?.toString().trim() ||
    "I couldn’t generate a response.";

  return text;
}
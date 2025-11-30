// backend/src/agent/orchestrator.ts
import { callGroqChat } from "./llm";
import { Dataset } from "../utils/types";

type AgentContext = {
  dataset: any[];
  columns: string[];
};

export async function runAgent(
  userPrompt: string,
  ctx: AgentContext
): Promise<{
  reply: string;
  charts: any[];
  trace: any;
}> {
  const { dataset, columns } = ctx;

  // 1) Build a compact natural context from the dataset
  const rowCount = dataset.length;
  const colCount = columns.length;
  const sampleRows = dataset.slice(0, 5); // first 5 rows preview

  const datasetContext =
    `You are a data analysis assistant similar to Formulabot. ` +
    `You receive a tabular dataset and a user question. ` +
    `Answer in clear, human-friendly language, use bullet points, emojis, and explain your reasoning step by step where useful.\n\n` +
    `Here is a description of the dataset:\n` +
    `- Rows: ${rowCount}\n` +
    `- Columns (${colCount}): ${columns.join(", ")}\n\n` +
    `Here are a few sample rows (JSON):\n` +
    "```json\n" +
    JSON.stringify(sampleRows, null, 2) +
    "\n```\n\n" +
    `Always base your answer on this dataset. If something is ambiguous, say so explicitly. ` +
    `Do NOT just list data types; give useful insights, summaries, and explanations.\n`;

  // 2) This is the system prompt
  const systemPrompt = datasetContext;

  // 3) Call Groq with system + user prompt
  const replyText = await callGroqChat({
    systemPrompt,
    userPrompt,
  });

  // 4) Return in the shape your frontend expects
  return {
    reply: replyText,
    charts: [], // later you can add chart suggestions here
    trace: {
      steps: [
        {
          tool: "llm",
          model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
        },
      ],
    },
  };
}
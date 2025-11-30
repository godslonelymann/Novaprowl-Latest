import { groq, GROQ_MODEL, GROQ_AVAILABLE } from "./groq";
import { tools } from "./tools";

const SYSTEM_PROMPT = `
You are a planning AI for a data analysis assistant.

You receive:
- The user's question.
- Dataset metadata (columns, row count).
- A list of available tools.

Your job:
- Decide which tools to call, in what order.
- Provide arguments for each tool.
- Output STRICT JSON, no extra text.

JSON format:
{
  "steps": [
    { "tool": "<tool-name>", "input": { ... } },
    ...
  ]
}

Only use these tools:
- ${Object.keys(tools).join(", ")}

Keep plans short and relevant (1-4 steps).
`.trim();

export async function plan(prompt: string, metadata: any) {
  if (!GROQ_AVAILABLE) {
    // Fallback simple plan if no Groq key
    return {
      steps: [
        { tool: "summarize", input: {} }
      ]
    };
  }

  const userContent = `
USER_QUESTION:
${prompt}

DATASET_METADATA:
${JSON.stringify(metadata, null, 2)}

Remember: output ONLY JSON.
`.trim();

  const resp = await groq.chat.completions.create({
    model: GROQ_MODEL,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userContent },
    ],
    temperature: 0,
    max_tokens: 400,
  });

  const content = resp.choices[0].message.content;
  if (!content) {
    return { steps: [{ tool: "summarize", input: {} }] };
  }

  let parsed: any;
  try {
    parsed = JSON.parse(content);
  } catch {
    // Try to extract JSON
    const start = content.indexOf("{");
    const end = content.lastIndexOf("}");
    if (start >= 0 && end >= 0 && end > start) {
      parsed = JSON.parse(content.slice(start, end + 1));
    } else {
      parsed = { steps: [{ tool: "summarize", input: {} }] };
    }
  }

  if (!parsed.steps || !Array.isArray(parsed.steps)) {
    parsed.steps = [{ tool: "summarize", input: {} }];
  }

  // Filter invalid tools
  parsed.steps = parsed.steps.filter((s: any) => tools[s.tool]);
  if (!parsed.steps.length) {
    parsed.steps = [{ tool: "summarize", input: {} }];
  }

  return parsed;
}

import { tools, ToolContext, ToolResult } from "./index";
import { callLLM } from "../../llm/callLLM";

tools["summarize"] = async (_input: any, ctx: ToolContext): Promise<ToolResult> => {
  const rows = ctx.dataset || [];
  const columns = ctx.columns || [];

  const prompt = `
You are an expert data analyst.

Write a natural, human-friendly, conversational explanation of the dataset.
NO templates.
NO bullet-point structures unless absolutely needed.
Use spacing, flow, and clarity.
Add light emojis only where helpful — not too many.

Here is the dataset info for reference:

• Number of rows: ${rows.length}
• Columns: ${columns.join(", ")}

Example row:
${JSON.stringify(rows[0] || {}, null, 2)}

Explain:
- What kind of dataset this appears to be
- What it might represent
- Any interesting first impressions
- Who might use such a dataset
- Any assumptions you can reasonably make based on the sample row

Speak like a real human explaining it calmly and clearly.
  `;

  const answer = await callLLM(prompt);

  return {
    type: "text",
    content: answer,
  };
};
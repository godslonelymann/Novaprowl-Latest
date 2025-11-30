
import { tools, ToolContext, ToolResult } from "./index";

tools["schema"] = async (_input: any, ctx: ToolContext): Promise<ToolResult> => {
  const sample = ctx.dataset[0] || {};
  const lines: string[] = [];

  lines.push("*Schema:*");
  ctx.columns.forEach((c) => {
    const v = sample[c];
    lines.push(`- **${c}**: \${v === null || v === undefined ? "unknown" : typeof v}\``);
  });

  return {
    type: "text",
    content: lines.join("\n"),
  };
};

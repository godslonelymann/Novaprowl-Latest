import { tools, ToolContext, ToolResult } from "./index";

function toNumberArray(values: any[]): number[] {
  return values
    .map((v) => {
      if (typeof v === "number") return v;
      if (typeof v === "string" && v.trim() !== "" && !isNaN(Number(v))) {
        return Number(v);
      }
      return null;
    })
    .filter((v) => v !== null) as number[];
}

tools["stats"] = async (input: any, ctx: ToolContext): Promise<ToolResult> => {
  const col: string = input.column;
  if (!col || !ctx.columns.includes(col)) {
    return {
      type: "text",
      content: `Column **${col}** not found in dataset.`,
    };
  }

  const rawValues = ctx.dataset.map((r) => r[col]);
  const values = toNumberArray(rawValues);

  if (!values.length) {
    return {
      type: "text",
      content: `Column **${col}** does not contain numeric data for statistics.`
    };
  }

  const min = Math.min(...values);
  const max = Math.max(...values);
  const mean = values.reduce((a, b) => a + b, 0) / values.length;

  const sorted = [...values].sort((a, b) => a - b);
  const p50 = sorted[Math.floor(sorted.length * 0.5)];
  const p90 = sorted[Math.floor(sorted.length * 0.9)];

  const text = `
*Statistics for \${col}\:*

- Count: *${values.length}*
- Min: *${min.toFixed(2)}*
- Max: *${max.toFixed(2)}*
- Mean: *${mean.toFixed(2)}*
- Median (p50): *${p50.toFixed(2)}*
- 90th percentile (p90): *${p90.toFixed(2)}*
`.trim();

  return {
    type: "text",
    content: text,
  };
};
import { tools, ToolContext, ToolResult } from "./index";

function numericOrRaw(values: any[]): any[] {
  // Try to convert to numbers if possible, otherwise keep as-is
  const nums = values
    .map((v) => {
      if (typeof v === "number") return v;
      if (typeof v === "string" && v.trim() !== "" && !isNaN(Number(v))) {
        return Number(v);
      }
      return null;
    })
    .filter((v) => v !== null);

  if (nums.length >= values.length / 2) return nums as number[];
  return values;
}

tools["plot"] = async (input: any, ctx: ToolContext): Promise<ToolResult> => {
  const kind: string = input.kind || "histogram";
  const col: string = input.column || ctx.columns[0];

  if (!ctx.columns.includes(col)) {
    return {
      type: "text",
      content: `Cannot plot: column **${col}** not found.`,
    };
  }

  const rawValues = ctx.dataset.map((r) => r[col]);
  const values = numericOrRaw(rawValues);

  if (kind === "histogram") {
    return {
      type: "chart",
      content: {
        type: "histogram",
        column: col,
        values,
      },
    };
  }

  if (kind === "bar") {
    return {
      type: "chart",
      content: {
        type: "bar",
        column: col,
        values,
      },
    };
  }

  if (kind === "line") {
    return {
      type: "chart",
      content: {
        type: "line",
        column: col,
        values,
      },
    };
  }

  return {
    type: "text",
    content: `Unknown plot kind: **${kind}**`,
  };
};

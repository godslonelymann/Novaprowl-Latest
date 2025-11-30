export interface ToolContext {
  dataset: Record<string, any>[];
  columns: string[];
}

export interface ToolResult {
  type: "text" | "chart";
  content: any;
}

export type ToolFunction = (input: any, ctx: ToolContext) => Promise<ToolResult>;

export const tools: Record<string, ToolFunction> = {};
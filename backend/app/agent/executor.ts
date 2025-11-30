import { tools, ToolContext } from "./tools";

export interface ExecutedStep {
  tool: string;
  input: any;
  resultType: string;
  result: any;
}

export async function executePlan(plan: any, ctx: ToolContext): Promise<ExecutedStep[]> {
  const steps: any[] = plan.steps || [];
  const results: ExecutedStep[] = [];

  for (const step of steps) {
    const fn = tools[step.tool];
    if (!fn) continue;

    const input = step.input || {};
    const res = await fn(input, ctx);

    results.push({
      tool: step.tool,
      input,
      resultType: res.type,
      result: res.content,
    });
  }

  return results;
}


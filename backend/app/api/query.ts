
import { Request, Response } from "express";
import { getDataset } from "../utils/dataset";
import { runAgent } from "../agent/orchestrator";

export async function queryAgent(req: Request, res: Response) {
  const ds = getDataset();
  if (!ds) {
    return res.status(400).json({ error: "No dataset uploaded" });
  }

  const prompt = (req.body?.prompt || "").toString();
  if (!prompt.trim()) {
    return res.status(400).json({ error: "Prompt is empty" });
  }

  try {
    const result = await runAgent(prompt, {
      dataset: ds.rows,
      columns: ds.columns,
    });

    return res.json(result);
  } catch (e: any) {
    console.error(e);
    return res.status(500).json({ error: e?.message || "Agent failed" });
  }
}


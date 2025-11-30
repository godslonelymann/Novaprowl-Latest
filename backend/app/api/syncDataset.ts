import { Request, Response } from "express";
import { setDataset } from "../utils/dataset";
import { Dataset } from "../utils/types";

export async function syncDatasetFromClient(req: Request, res: Response) {
  try {
    const { filename, rows, columns } = req.body || {};

    if (!filename || !Array.isArray(rows)) {
      return res.status(400).json({ error: "Invalid payload" });
    }

    const cols =
      Array.isArray(columns) && columns.length
        ? columns
        : rows.length
        ? Object.keys(rows[0])
        : [];

    const dataset: Dataset = {
      filename,
      rows,
      columns: cols,
    };

    setDataset(dataset);

    return res.json({
      message: "Dataset synced from client",
      filename,
      rows: rows.length,
      cols: cols.length,
    });
  } catch (e: any) {
    console.error(e);
    return res.status(500).json({ error: e?.message || "Sync failed" });
  }
}
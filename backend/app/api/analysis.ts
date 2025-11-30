import { Request, Response } from "express";
import { getDataset } from "../utils/dataset";

export function analyzeDataset(_req: Request, res: Response) {
  const ds = getDataset();
  if (!ds) {
    return res.status(400).json({ error: "No dataset uploaded" });
  }

  const rows = ds.rows;
  const columns = ds.columns;

  const sample = rows[0] || {};
  const types: Record<string, string> = {};
  for (const c of columns) {
    const v = sample[c];
    types[c] = v === null || v === undefined ? "unknown" : typeof v;
  }

  const charts: any = {};

  if (columns.length > 0) {
    const c0 = columns[0];
    const values0 = rows.map((r) => r[c0]);

    charts.histogram = {
      type: "histogram",
      column: c0,
      values: values0,
    };

    charts.bar = {
      type: "bar",
      column: c0,
      values: values0,
    };

    charts.line = {
      type: "line",
      column: c0,
      values: values0,
    };
  }

  if (columns.length > 1) {
    const c0 = columns[0];
    const c1 = columns[1];
    charts.scatter = {
      type: "scatter",
      x: rows.map((r) => r[c0]),
      y: rows.map((r) => r[c1]),
    };
  }

  return res.json({
    summary: {
      filename: ds.filename,
      rows: rows.length,
      columns,
      types,
    },
    charts,
  });
}
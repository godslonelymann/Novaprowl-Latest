import { Request, Response } from "express";
import Papa from "papaparse";
import ExcelJS from "exceljs";
import { setDataset } from "../utils/dataset";
import { Dataset } from "../utils/types";

export async function uploadDataset(req: any, res: Response) {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const filename: string = file.originalname;
    const lower = filename.toLowerCase();

    let rows: Record<string, any>[] = [];

    if (lower.endsWith(".csv")) {
      const text = file.buffer.toString("utf8");
      const parsed = Papa.parse(text, { header: true, skipEmptyLines: true,  dynamicTyping: true,  });
      rows = parsed.data as Record<string, any>[];
    } else if (lower.endsWith(".xlsx") || lower.endsWith(".xls")) {
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.load(file.buffer);

      const sheet = workbook.worksheets[0];
      if (!sheet) throw new Error("No sheets found in Excel file.");

      const headerRow = sheet.getRow(1);
      const headers = headerRow.values.slice(1) as string[];

      rows = sheet
        .getSheetValues()
        .slice(2)
        .map((row: any) => {
          if (!row) return null;
          const obj: Record<string, any> = {};
          headers.forEach((h, idx) => {
            obj[h] = row[idx + 1];
          });
          return obj;
        })
        .filter((r) => r !== null) as Record<string, any>[];
    } else {
      return res.status(400).json({ error: "Only CSV, XLSX, XLS allowed." });
    }

    const columns = rows.length ? Object.keys(rows[0]) : [];

    const dataset: Dataset = {
      filename,
      rows,
      columns,
    };

    setDataset(dataset);

    return res.json({
      message: "Dataset uploaded",
      filename,
      rows: rows.length,
      cols: columns.length,
    });
  } catch (e: any) {
    console.error(e);
    return res.status(500).json({ error: e?.message || "Upload failed" });
  }
}


export interface Dataset {
  filename: string;
  rows: Record<string, any>[];
  columns: string[];
}
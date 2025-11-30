import { Dataset } from "./types";

let DATASET: Dataset | null = null;

export function setDataset(ds: Dataset) {
  DATASET = ds;
}

export function getDataset(): Dataset | null {
  return DATASET;
}

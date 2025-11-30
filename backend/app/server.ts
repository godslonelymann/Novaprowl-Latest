// ✅ 1) Load env FIRST
import dotenv from "dotenv";
dotenv.config();

// ✅ 2) Then import everything else
import express from "express";
import cors from "cors";
import { upload } from "./middleware/multer";
import { uploadDataset } from "./api/upload";
import { analyzeDataset } from "./api/analysis";
import { queryAgent } from "./api/query";
import { syncDatasetFromClient } from "./api/syncDataset";

// ensure tools are registered
import "./agent/tools/_register";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/sync-dataset", syncDatasetFromClient);
app.post("/api/upload", upload.single("file"), uploadDataset);
app.post("/api/analysis", analyzeDataset);
app.post("/api/query", queryAgent);

const port = process.env.PORT || 8000;
app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});
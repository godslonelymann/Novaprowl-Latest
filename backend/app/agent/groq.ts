import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.GROQ_API_KEY;

if (!apiKey) {
  console.warn("⚠ GROQ_API_KEY not set. Planner will not work.");
}

export const groq = new Groq({
  apiKey: apiKey || "missing",
});

export const GROQ_MODEL = process.env.GROQ_MODEL || "llama3-8b-8192";
export const GROQ_AVAILABLE = !!apiKey;
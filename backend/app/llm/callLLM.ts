import { Groq } from "groq-sdk";

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

/**
 * LLM Caller — sends a prompt to Groq
 */
export async function callLLM(prompt: string): Promise<string> {
  try {
    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile", // safe & available
      temperature: 0.7,
      max_tokens: 800,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    return (
      response.choices?.[0]?.message?.content ||
      "⚠️ No response from the LLM."
    );
  } catch (error: any) {
    console.error("LLM caller error:", error);
    return "⚠️ LLM request failed: " + (error?.message || "");
  }
}
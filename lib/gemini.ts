import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.GEMINI_API_KEY;
const aiClient = new GoogleGenAI({ apiKey: API_KEY });

export async function askGemini({ content }: { content: string }) {
  const response = await aiClient.models.generateContent({
    model: "gemini-2.5-flash",
    contents: content,
    config: {
      responseMimeType: "application/json",
    },
  });

  return response.text;
}

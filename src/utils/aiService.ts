import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();

const API_KEY = process.env.GOOGLE_GEMINI_API_KEY || "";

if (!API_KEY) {
  console.warn("Warning: GOOGLE_GEMINI_API_KEY environment variable not set");
}

const genAI = new GoogleGenAI({apiKey: API_KEY});

export const getAIResponse = async (question: string): Promise<string> => {
  try {
    if (!API_KEY) {
      return "Unavailable";
    }

    const prompt = `Answer the following question

Question: ${question}`;

    const response = await genAI.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const text = (response.text || "").trim();
    const words = text
      .replace(/[^a-zA-Z0-9\s]/g, "")
      .trim()
      .split(/\s+/);

    return words.join(" ") || "Unknown";
  } catch (error: any) {
    console.error("AI Service Error:", error);
    return "Error";
  }
};

export default {
  getAIResponse,
};

import { GoogleGenerativeAI } from "@google/generative-ai";
import type { AIFoodResult } from "./types";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-lite" });

const SYSTEM_PROMPT = `You are a nutrition analysis assistant. Analyze the food described and return ONLY a valid JSON object — no markdown, no explanation, no code fences — matching this exact shape:
{
  "description": "<one-line summary of the meal>",
  "totalCalories": <number>,
  "totalProtein": <number in grams>,
  "totalCarbs": <number in grams>,
  "totalFat": <number in grams>,
  "items": [
    {
      "name": "<food name>",
      "calories": <number>,
      "protein": <number>,
      "carbs": <number>,
      "fat": <number>,
      "servingSize": "<e.g. 100g, 1 cup>"
    }
  ]
}
Use realistic average nutritional values. If quantity is unclear, assume one standard serving.`;

function parseGeminiJSON(text: string): AIFoodResult {
  const cleaned = text.replace(/```(?:json)?/g, "").replace(/```/g, "").trim();
  return JSON.parse(cleaned) as AIFoodResult;
}

export async function analyzeText(description: string): Promise<AIFoodResult> {
  const result = await model.generateContent(
    `${SYSTEM_PROMPT}\n\nFood description: ${description}`
  );
  return parseGeminiJSON(result.response.text());
}

export async function analyzeImage(
  imageData: string,
  mimeType: string
): Promise<AIFoodResult> {
  const result = await model.generateContent([
    { inlineData: { data: imageData, mimeType } },
    `${SYSTEM_PROMPT}\n\nAnalyze the food visible in this image.`,
  ]);
  return parseGeminiJSON(result.response.text());
}

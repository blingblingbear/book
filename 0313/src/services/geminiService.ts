import { GoogleGenAI, Type } from "@google/genai";
import { Language, MorningReport } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateMorningReport(language: Language): Promise<MorningReport> {
  const date = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD
  const langName = language === 'zh' ? 'Simplified Chinese' : 'English';

  const prompt = `
    Generate a comprehensive daily morning report for ${date} in ${langName}.
    The report must include:
    1. Almanac info: Lunar date, 3 things to 'Suit' (宜), 3 things to 'Avoid' (忌), and a short daily suggestion.
    2. AI Frontiers: 6-10 latest AI news items with title, 1-2 sentence summary, and a credible source URL.
    3. Business & Finance: 6-10 latest business/money news items with title, 1-2 sentence summary, and a credible source URL.
    4. Interesting Facts: 6-10 fun or weird facts with title, 1-2 sentence summary, and a credible source URL.
    5. Unexpected Gossip: 6-10 trending gossip or celebrity news items with title, 1-2 sentence summary, and a credible source URL.

    Use Google Search to find real, current news for today or the last 24 hours.
    Ensure all content is in ${langName}.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          date: { type: Type.STRING },
          almanac: {
            type: Type.OBJECT,
            properties: {
              lunarDate: { type: Type.STRING },
              suit: { type: Type.ARRAY, items: { type: Type.STRING } },
              avoid: { type: Type.ARRAY, items: { type: Type.STRING } },
              suggestion: { type: Type.STRING },
            },
            required: ["lunarDate", "suit", "avoid", "suggestion"]
          },
          aiNews: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                summary: { type: Type.STRING },
                url: { type: Type.STRING },
              },
              required: ["title", "summary", "url"]
            }
          },
          businessNews: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                summary: { type: Type.STRING },
                url: { type: Type.STRING },
              },
              required: ["title", "summary", "url"]
            }
          },
          funFacts: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                summary: { type: Type.STRING },
                url: { type: Type.STRING },
              },
              required: ["title", "summary", "url"]
            }
          },
          gossip: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                summary: { type: Type.STRING },
                url: { type: Type.STRING },
              },
              required: ["title", "summary", "url"]
            }
          }
        },
        required: ["date", "almanac", "aiNews", "businessNews", "funFacts", "gossip"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
}

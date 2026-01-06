
import { GoogleGenAI, Type } from "@google/genai";
import { AIPlanResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePlan = async (userGoal: string): Promise<AIPlanResponse> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `The user goal is: "${userGoal}". Generate a high-performance strategic plan including a summary, 5 strategic steps, and a weekly distribution of focus areas.`,
    config: {
      systemInstruction: "You are Hyena AI, an elite strategic assistant. Provide concise, enterprise-grade planning advice. Focus on efficiency and actionable intelligence.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          strategicSteps: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING }
              },
              required: ["title", "description"]
            }
          },
          weeklyFocus: {
            type: Type.OBJECT,
            properties: {
              monday: { type: Type.STRING },
              tuesday: { type: Type.STRING },
              wednesday: { type: Type.STRING },
              thursday: { type: Type.STRING },
              friday: { type: Type.STRING },
              saturday: { type: Type.STRING },
              sunday: { type: Type.STRING }
            },
            required: ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]
          }
        },
        required: ["summary", "strategicSteps", "weeklyFocus"]
      }
    }
  });

  const jsonStr = response.text;
  if (!jsonStr) {
    throw new Error("Failed to generate plan");
  }
  
  return JSON.parse(jsonStr) as AIPlanResponse;
};

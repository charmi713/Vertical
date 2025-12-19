
import { GoogleGenAI, Type } from "@google/genai";
import { StudioType } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async analyzeVertical(studio: StudioType, prompt: string, fileData?: { base64: string; mimeType: string }) {
    const systemInstructions: Record<StudioType, string> = {
      [StudioType.HEALTHCARE]: "You are a senior medical diagnostic AI. Analyze medical images or case data. Provide clinical observations, confidence scores (0-100), and suggested next steps. Format response as JSON.",
      [StudioType.FINANCE]: "You are a quantitative risk analyst AI. Analyze financial transactions or market data for anomalies, fraud, and risk profiles. Provide risk scores and logic. Format response as JSON.",
      [StudioType.RETAIL]: "You are a retail commerce specialist. Analyze customer behavior data to provide product recommendations and segment trends. Format response as JSON.",
      [StudioType.EDUCATION]: "You are an expert AI tutor and grading assistant. Analyze student work for conceptual understanding, grade quality, and provide personalized feedback. Format response as JSON."
    };

    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        summary: { type: Type.STRING, description: "A concise executive summary of the findings." },
        confidence: { type: Type.NUMBER, description: "Confidence level between 0 and 1." },
        dataPoints: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              label: { type: Type.STRING },
              value: { type: Type.NUMBER }
            },
            required: ["label", "value"]
          }
        },
        recommendations: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      },
      required: ["summary", "confidence", "dataPoints", "recommendations"]
    };

    const contents: any[] = [{ text: prompt }];
    if (fileData) {
      contents.push({
        inlineData: {
          data: fileData.base64,
          mimeType: fileData.mimeType
        }
      });
    }

    const response = await this.ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: { parts: contents },
      config: {
        systemInstruction: systemInstructions[studio],
        responseMimeType: "application/json",
        responseSchema: responseSchema
      }
    });

    return JSON.parse(response.text);
  }
}

export const gemini = new GeminiService();

/* eslint-disable @typescript-eslint/no-explicit-any */
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error("GEMINI_API_KEY is missing. Please set it in the Secrets panel in AI Studio.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || "missing-key" });

export async function analyzeSymptoms(symptoms: string): Promise<AnalysisResult> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following symptoms and suggest potential specialties and next steps: ${symptoms}. 
    Ensure the severity is one of: low, medium, high.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          condition: { type: Type.STRING },
          severity: { type: Type.STRING }, 
          recommendedSpecialties: { 
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          explanation: { type: Type.STRING },
          nextSteps: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["condition", "severity", "recommendedSpecialties", "explanation", "nextSteps"]
      } as any
    }
  });

  const text = response.text;
  if (!text) throw new Error("Empty response from AI");

  try {
    return JSON.parse(text.trim());
  } catch (err) {
    console.error("Failed to parse AI response", text);
    throw new Error("Failed to analyze symptoms", { cause: err });
  }
}

export interface PrescriptionAnalysis {
  patientName?: string;
  medications: {
    name: string;
    dosage: string;
    frequency: string;
    instructions: string;
  }[];
  isValidPrescription: boolean;
  warnings: string[];
}

export async function analyzePrescription(base64Image: string): Promise<PrescriptionAnalysis> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      "Analyze this medical prescription image. Extract all medications, dosages, and instructions clearly. Mention if it looks authentic. Provide warnings if any combinations seem dangerous or need special care.",
      {
        inlineData: {
          mimeType: "image/jpeg",
          data: base64Image
        }
      }
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          patientName: { type: Type.STRING },
          medications: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                dosage: { type: Type.STRING },
                frequency: { type: Type.STRING },
                instructions: { type: Type.STRING }
              },
              required: ["name", "dosage", "frequency", "instructions"]
            }
          },
          isValidPrescription: { type: Type.BOOLEAN },
          warnings: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["medications", "isValidPrescription", "warnings"]
      } as any
    }
  });

  const text = response.text;
  if (!text) throw new Error("Empty response from AI");

  try {
    return JSON.parse(text.trim());
  } catch (err) {
    console.error("Failed to parse prescription", text);
    throw new Error("Failed to analyze prescription. Please ensure the image is clear.", { cause: err });
  }
}

export async function startMedicalChat() {
  return ai.chats.create({
    model: "gemini-3-flash-preview",
    config: {
      systemInstruction: "You are the 'Healthfinder Elite' Medical Concierge. You are a highly professional, empathetic, and knowledgeable AI health assistant. Your goal is to guide users through health questions, explain reports, and provide wellness advice. Always clarify that you are an AI and not a substitute for a human doctor. Focus on clarifying symptoms and recommending appropriate specialists within the Healthfinder network.",
    }
  });
}


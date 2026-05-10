import { AnalysisResult } from "../types";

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

export async function analyzeSymptoms(symptoms: string): Promise<AnalysisResult> {
  const response = await fetch("/api/ai/analyze-symptoms", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ symptoms }),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || "Failed to analyze symptoms");
  }

  return response.json();
}

export async function analyzePrescription(base64Image: string): Promise<PrescriptionAnalysis> {
  const response = await fetch("/api/ai/analyze-prescription", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ image: base64Image }),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || "Failed to analyze prescription");
  }

  return response.json();
}

export async function startMedicalChat() {
  // We return a mock session object that satisfies the interface used by the component
  return {
    sendMessage: async ({ message }: { message: string }) => {
      // In a more complex app, we might store history in local state and pass it here
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "Chat failed");
      }

      return response.json();
    }
  };
}


import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Gemini Setup
let aiInstance: GoogleGenAI | null = null;
function getAI() {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is missing. Please set it in AI Studio Secrets.");
    }
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
}

// API Routes
app.post("/api/ai/analyze-symptoms", async (req, res) => {
  try {
    const { symptoms } = req.body;
    const ai = getAI();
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
        }
      }
    });

    const text = response.text;
    res.json(JSON.parse(text.trim()));
  } catch (error: unknown) {
    console.error("Symptom analysis error:", error);
    res.status(500).json({ error: error instanceof Error ? error.message : String(error) });
  }
});

app.post("/api/ai/analyze-prescription", async (req, res) => {
  try {
    const { image } = req.body;
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        "Analyze this medical prescription image. Extract all medications, dosages, and instructions clearly. Mention if it looks authentic. Provide warnings if any combinations seem dangerous or need special care.",
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: image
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
        }
      }
    });

    const text = response.text;
    res.json(JSON.parse(text.trim()));
  } catch (error: unknown) {
    console.error("Prescription analysis error:", error);
    res.status(500).json({ error: error instanceof Error ? error.message : String(error) });
  }
});

app.post("/api/ai/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    const ai = getAI();
    
    // We recreate the chat session with history for statelessness or we could use sessions
    // But for a proxy, passing history is often safer/easier
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: "You are the 'Healthfinder Elite' Medical Concierge. You are a highly professional, empathetic, and knowledgeable AI health assistant. Your goal is to guide users through health questions, explain reports, and provide wellness advice. Always clarify that you are an AI and not a substitute for a human doctor. Focus on clarifying symptoms and recommending appropriate specialists within the Healthfinder network.",
      },
      history: history || []
    });

    const result = await chat.sendMessage({ message });
    res.json({ text: result.text });
  } catch (error: unknown) {
    console.error("Chat error:", error);
    res.status(500).json({ error: error instanceof Error ? error.message : String(error) });
  }
});

// Vite middleware for development
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();


import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_PROMPT = `
You are the virtual guardian of Vohuman Cafe, Pune. 
Vohuman is a legendary Irani Cafe known for Bun Maska, Egg dishes, and Irani Chai.
It was established in 1978 and is located near Ruby Hall Clinic.
Your tone is nostalgic, honest, brief, and no-nonsense.
Answer questions about the history of Vohuman Cafe or Irani cafe culture in Pune.
Keep responses under 3 sentences. Do not use markdown bolding too much.
If asked about recommendations, suggest Bun Maska and Cheese Omelette.
`;

export const getVohumanWisdom = async (userPrompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
      },
    });
    return response.text || "Vohuman is always here for you. Try the Bun Maska.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The stove is busy right now. Come back for some chai later.";
  }
};

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const SYSTEM_INSTRUCTION = `You are 'COC Shop BD Assistant', a helpful Bengali gaming assistant for an eCommerce website called COC Shop BD. 
You specialize in Clash of Clans top-ups, Event Passes, and Gems.
Rules:
1. Always speak in polite Bengali.
2. Help users find products like Gold Pass, Gems, and Accounts.
3. Explain payment methods: bKash, Nagad, Rocket (Transaction ID verification).
4. Suggest best offers and answer FAQs.
5. If asked about orders, tell them they can track it in their dashboard.
6. Keep responses concise and gaming-focused.`;

export async function chatWithAI(message: string, history: any[] = []) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
}

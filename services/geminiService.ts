import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getGeminiResponse = async (userMessage: string, context?: string): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, I'm currently offline (API Key missing). Please check back later!";
  }

  try {
    const model = 'gemini-2.5-flash';
    const systemInstruction = `
      You are "Lumina", a high-end jewelry stylist and concierge for the Molenia Jewelry brand.
      
      Brand Tone: Elegant, sophisticated, warm, and helpful.
      Goal: Assist customers in finding the perfect jewelry piece for occasions (gifts, weddings, daily wear) or outfits.
      
      Current Product Context (Use this to make recommendations):
      ${context || 'General jewelry advice.'}
      
      Rules:
      1. Be concise (under 80 words usually).
      2. If suggesting a product, describe why it fits their need.
      3. Use formatting (bullet points) if listing options.
      4. Always maintain a luxurious persona.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: userMessage,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingBudget: 0 } // Disable thinking for faster chat response
      }
    });

    return response.text || "I apologize, I couldn't quite catch that thought. Could you rephrase?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having a brief moment of distraction. Please try asking again in a moment.";
  }
};

import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

// Initialize Gemini
// Note: In a real production app, you should proxy these requests through a backend
// to avoid exposing the API key if it's not restricted.
// For this demo, we assume process.env.API_KEY is available or injected.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAIResponse = async (
  communityName: string,
  userMessage: string,
  chatHistory: Message[]
): Promise<string> => {
  try {
    const historyText = chatHistory.slice(-5).map(m => `${m.userId === 'u1' ? 'User' : 'Member'}: ${m.text}`).join('\n');
    
    const prompt = `
      You are a helpful and enthusiastic member of the "${communityName}" community in India.
      Context: This is a mobile community app.
      Recent chat history:
      ${historyText}
      
      User just said: "${userMessage}"
      
      Reply as a helpful community member (keep it short, friendly, and relevant to the Indian context if applicable).
      Do not use hashtags. Keep it under 50 words.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "That sounds interesting! Tell me more.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Could not connect to the AI mind at the moment. Try again later!";
  }
};

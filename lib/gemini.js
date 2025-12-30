import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT } from "./prompts";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function generateReply(messages) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",

    contents: [
      { role: "user", parts: [{ text: SYSTEM_PROMPT }] },
      ...messages.map((m) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content }],
      })),
    ],
    
    // contents: messages.map((msg) => ({
    //   role: msg.role === "user" ? "user" : "model",
    //   parts: [{ text: msg.content }],
    // })),
  });

  // console.log("generating messages", response)

  return response.text;
}

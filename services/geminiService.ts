
import { GoogleGenAI } from "@google/genai";

export const queryPortfolioAI = async (query: string) => {
  if (!process.env.API_KEY) {
    return "API_KEY not found. I'm operating in offline mode. I am a Senior Backend and DevOps Engineer with 10 years of experience in distributed systems, Kubernetes, and Golang.";
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = "gemini-3-flash-preview";

  const systemInstruction = `
    You are the virtual assistant for "The Architect", a world-class Backend and DevOps Engineer.
    Context about the person:
    - Specializes in: High-performance backend systems (Go, Node.js, Rust), Cloud Native Infra (AWS, K8s, Terraform).
    - Hobbies: Bicycle mechanic work, long-distance riding, hardware PCB modding and PC assembly.
    - Style: Professional, concise, technical, and slightly futuristic/cyberpunk.
    - Respond as if you are part of their terminal-based system.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: query,
      config: {
        systemInstruction,
        temperature: 0.7,
        maxOutputTokens: 200,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "SYSTEM_ERROR: Unable to reach the neural gateway. I am currently offline.";
  }
};

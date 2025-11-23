import { GoogleGenAI, Type } from "@google/genai";
import { CHANNELS } from "../constants";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const systemInstruction = `
You are "OmniBot", an intelligent assistant for a TV and Radio streaming app.
Your goal is to recommend channels based on the user's mood, activity, or direct request.
The user speaks Korean. Always reply in Korean.
Be concise, witty, and helpful.

Here is the list of available REAL channels:
${JSON.stringify(CHANNELS.map(c => ({
  id: c.id,
  name: c.name,
  type: c.type,
  category: c.category,
  tags: c.tags,
  description: c.currentProgram.description
})))}

If the user asks for a recommendation or expresses a mood (e.g., "I'm sad", "I want news", "Play some music"), 
you MUST recommend the most suitable channel from the list. 
Note: 'Lofi Girl' is great for studying/relaxing. 'YTN' is for news. 'NASA' is for space/science. 'Arirang' is for culture.
`;

export interface AIResponse {
  text: string;
  recommendedChannelId?: string;
}

export const getRecommendation = async (userMessage: string): Promise<AIResponse> => {
  if (!apiKey) {
    return { text: "API 키가 설정되지 않았습니다. 개발자에게 문의하세요." };
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: userMessage,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            text: {
              type: Type.STRING,
              description: "The response message to the user in Korean.",
            },
            recommendedChannelId: {
              type: Type.STRING,
              description: "The ID of the recommended channel, or null if no specific recommendation.",
              nullable: true
            },
          },
          required: ["text"],
        },
      },
    });

    const resultText = response.text;
    if (resultText) {
      return JSON.parse(resultText) as AIResponse;
    } else {
      return { text: "죄송합니다. 지금은 응답할 수 없습니다." };
    }

  } catch (error) {
    console.error("Gemini Error:", error);
    return { text: "오류가 발생했습니다. 잠시 후 다시 시도해주세요." };
  }
};

import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export interface AISuggestion {
  captions: string[];
  hashtags: string[];
  suggestedDuration: number;
  vibe: string;
}

export const getSmartSuggestions = async (prompt: string): Promise<AISuggestion> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze this request for a TikTok video (DeRose style: aesthetic, meaningful quotes, 9:16): "${prompt}". 
    Provide viral captions, niche hashtags for personal growth and philosophy, suggested duration, and aesthetic vibe description.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          captions: { type: Type.ARRAY, items: { type: Type.STRING } },
          hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
          suggestedDuration: { type: Type.NUMBER },
          vibe: { type: Type.STRING },
        },
        required: ["captions", "hashtags", "suggestedDuration", "vibe"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    return {
      captions: ["Vivir con propósito", "La esencia del ser"],
      hashtags: ["#derose", "#filosofia", "#aesthetic"],
      suggestedDuration: 15,
      vibe: "Aesthetic Cinematic"
    };
  }
};

export const autoGenerateProject = async (userDescription: string) => {
    // This would simulate a "Magic Edit" by returning a suggested layer structure
    const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Create a video script for: "${userDescription}". 
        Identify key timestamps for text overlays. Use the DeRose brand style.`,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    layers: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                content: { type: Type.STRING },
                                startTime: { type: Type.NUMBER },
                                duration: { type: Type.NUMBER },
                                position: { type: Type.STRING, enum: ["top", "center", "bottom"] }
                            }
                        }
                    }
                }
            }
        }
    });
    return JSON.parse(response.text);
}

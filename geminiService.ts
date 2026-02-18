
import { GoogleGenAI, Type } from "@google/genai";
import { Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const extractWordsFromImage = async (base64Image: string, targetLanguage: Language) => {
  const model = 'gemini-3-flash-preview';
  
  const prompt = `
    Analyze this image of study materials. 
    Extract key vocabulary words and their example sentences in ${targetLanguage}.
    Provide the Korean translation for both the word and the sentence.
    Focus on extracting about 5-10 important items.
    If the text is unclear, do your best to infer correct spelling.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        { inlineData: { mimeType: 'image/jpeg', data: base64Image } },
        { text: prompt }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          words: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                original: { type: Type.STRING, description: "The word in the foreign language" },
                translation: { type: Type.STRING, description: "The Korean translation of the word" },
                sentence: { type: Type.STRING, description: "An example sentence using the word" },
                sentenceTranslation: { type: Type.STRING, description: "The Korean translation of the sentence" }
              },
              required: ["original", "translation", "sentence", "sentenceTranslation"]
            }
          }
        },
        required: ["words"]
      }
    }
  });

  const result = JSON.parse(response.text || '{"words": []}');
  return result.words;
};

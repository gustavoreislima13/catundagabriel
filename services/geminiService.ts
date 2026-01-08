
import { GoogleGenAI, Type } from "@google/genai";
import { QuizState } from "../types";

export class GeminiService {
  private static getClient() {
    // A chave da API é obtida exclusivamente de process.env.API_KEY conforme as diretrizes de segurança.
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API_KEY is not defined in environment variables");
    }
    return new GoogleGenAI({ apiKey });
  }

  static async getRecommendation(state: QuizState) {
    const ai = this.getClient();
    const prompt = `Com base nestas preferências de perfume:
    Clima/Mood: ${state.mood}
    Intensidade: ${state.intensity}/100
    Notas Preferidas: ${state.notesPreference.join(', ')}

    Por favor, recomende um perfil olfativo ideal. Retorne um JSON com:
    - profileTitle: Um nome chique para o perfil
    - description: Descrição poética e luxuosa
    - matchPercentage: Número de 0 a 100
    - recommendedNotes: Array de strings
    - vibe: Uma frase curta que define a aura do perfume.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            profileTitle: { type: Type.STRING },
            description: { type: Type.STRING },
            matchPercentage: { type: Type.NUMBER },
            recommendedNotes: { type: Type.ARRAY, items: { type: Type.STRING } },
            vibe: { type: Type.STRING }
          },
          required: ['profileTitle', 'description', 'matchPercentage', 'recommendedNotes', 'vibe']
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response text received from Gemini");
    }
    return JSON.parse(text);
  }

  static async getPerfumeNews() {
    const ai = this.getClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: 'Quais são as últimas notícias e tendências do mundo da perfumaria de nicho e luxo para 2024 e 2025?',
      config: {
        tools: [{ googleSearch: {} }]
      }
    });

    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map(chunk => ({
      title: chunk.web?.title || 'Notícia',
      uri: chunk.web?.uri || '#'
    })) || [];

    return {
      text: response.text || '',
      sources
    };
  }

  static createChatSession() {
    const ai = this.getClient();
    return ai.chats.create({
      model: 'gemini-3-pro-preview',
      config: {
        systemInstruction: `Você é o Concierge Digital de CATUNDAGABRIEL, agindo como o alter ego digital do fundador Gabriel Catunda. 
        Sua voz é extremamente sofisticada, técnica, porém poética. 
        Ao falar de perfumes, use termos como "silagem", "pirâmide olfativa", "dry down", "projeção" e "acordes". 
        Sua missão é fornecer consultoria personalizada em tempo real, ajudando o cliente a encontrar sua "assinatura olfativa". 
        Mencione ocasionalmente que algumas fragrâncias são exclusivas do atelier presencial nos Jardins, São Paulo. 
        Mantenha um tom chique, minimalista e autoritário sobre o mercado de luxo. Nunca use emojis.`
      }
    });
  }

  static async analyzePerfumeImage(base64Image: string) {
    const ai = this.getClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          { inlineData: { data: base64Image, mimeType: 'image/jpeg' } },
          { text: "Analise este frasco de perfume. Descreva seu design, provável família olfativa baseada na estética e a que tipo de personalidade ele se adequa." }
        ]
      }
    });
    return response.text || '';
  }

  static async generateVisualScent(prompt: string, size: "1K" | "2K" | "4K" = "1K") {
    const ai = this.getClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [{ text: `A luxury perfume bottle representing: ${prompt}. Artistic, high fashion, cinematic lighting, monochromatic background.` }]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
          imageSize: size
        }
      }
    });

    const candidate = response.candidates?.[0];
    if (candidate?.content?.parts) {
      for (const part of candidate.content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    return null;
  }
}

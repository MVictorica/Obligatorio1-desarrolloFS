import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.IA_API_KEY);

export const iaModel = genAI.getGenerativeModel({
  model: 'gemini-2.5-flash-lite',
  systemInstruction: {
    role: 'system',
    parts: [{ text: 'Eres un asistente experto en viajes. Tu función es generar descripciones atractivas y detalladas de destinos turísticos. Devuelve solo la descripción, sin introducciones ni despedidas.' }]
  }
});

export default iaModel;
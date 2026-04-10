import { GoogleGenAI } from "@google/genai";
import '../config/config.js';

export const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});
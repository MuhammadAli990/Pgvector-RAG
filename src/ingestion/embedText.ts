import { ai } from "../llm/gemini.js";

export async function embedText(text: string): Promise<number[]> {
  const result = await ai.models.embedContent({
    model: "gemini-embedding-001",
    contents: text,
    config: { outputDimensionality: 768 }
  });

  return result.embeddings[0].values;
}
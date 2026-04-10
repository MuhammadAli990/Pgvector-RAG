import { ai } from "./gemini.js";

export async function generateAnswer(
    query: string,
    context: string
) {
    const prompt = `
    You are a helpful assistant.

    Answer the question using ONLY the context below.
    If the answer is not in the context, say "I don't know".

    Context:
    ${context}

    Question:
    ${query}
    `;

    const result = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
    });

    return result.text;
}
import { search } from "../src/retrieval/search.js";
import { buildContext } from "../src/retrieval/buildContext.js";
import { generateAnswer } from "../src/llm/prompt.js";
import { embedText } from "../src/ingestion/embedText.js";
import { AppError } from "../src/utils/AppError.js";

export async function query(query: string) {
    try{
        const queryEmbedding: number[] = await embedText(query);

        const chunks = await search(queryEmbedding, 3);

        const context = buildContext(chunks);

        const answer = await generateAnswer(query, context);

        console.log("Chunks:", chunks);
        console.log("Context:", context);
        console.log("Answer:", answer);
        return answer;
    } catch (error) {
        console.error("Error occurred while processing query:", error);
        throw new AppError("Error occurred while processing query", 500);
    }
}


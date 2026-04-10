import path from "path";
import fs from "fs";
import { loadTextFile } from "../src/ingestion/loadFile.js";
import { chunkText } from "../src/ingestion/chunkText.js";
import { embedText } from "../src/ingestion/embedText.js";
import { insertDocument } from "../src/db/insertDocument.js";

async function main() {
    try {
        const inputPath = process.argv[2];
        if (!inputPath || typeof inputPath !== 'string') {
            console.error("Usage: npm run ingest <path-to-file>");
            process.exit(1);
        }
        const filePath = path.resolve(inputPath);
        if (!fs.existsSync(filePath) || path.extname(filePath).toLowerCase() !== ".txt") {
            console.error(`Error: Text file (.txt) not found at ${filePath}`);
            process.exit(1);
        }
        const file = loadTextFile(filePath);

        console.log(`Processing: ${file.fileName}`);
        const chunks: string[] = chunkText(file.content);
        for (let i = 0; i < chunks.length; i++) {
            const chunk:string = chunks[i];
            try {
                console.log(`🔹 Chunk ${i}`);
                const embedding:number[] = await embedText(chunk);
                await insertDocument({
                    content: chunk,
                    embedding,
                    source: file.fileName,
                    chunkIndex: i,
            });
            } catch (err) {
                console.error(`Failed chunk ${i}`, err);
            }
        }
        console.log("Ingestion complete");

    } catch (err) {
        console.error("Fatal error in ingestion:", err);
        process.exit(1);
    }
}

main();
import {documents} from "../db/schema.js";
import {cosineDistance, sql, gt, desc} from 'drizzle-orm'
import { db } from "../config/db.js";

export async function search(embedding: number[], topK: number) {
    const similarity = sql<number>`1 - (${cosineDistance(documents.embedding, embedding)})`;

    const similarDocuments = await db
    .select({ content: documents.content, source: documents.source, chunkIndex: documents.chunkIndex, similarity })
    .from(documents)
    .where(gt(similarity, 0.5))
    .orderBy((t) => desc(t.similarity))
    .limit(topK);

    return similarDocuments;
}
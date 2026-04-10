import { db } from "../config/db.js";
import { documents } from "./schema.js";

export async function insertDocument(data: {
  content: string;
  embedding: number[];
  source?: string;
  chunkIndex?: number;
}) {
  return db.insert(documents).values(data);
}
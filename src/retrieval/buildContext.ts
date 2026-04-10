export function buildContext(chunks: any[]) {
  return chunks
    .map((c, i) => `File Name: ${c.source}, Chunk ${c.chunkIndex}:\n${c.content}`)
    .join("\n\n");
}
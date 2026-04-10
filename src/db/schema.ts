import { integer, pgTable, serial, text, vector } from "drizzle-orm/pg-core";


export const documents = pgTable("documents",{
    id: serial().primaryKey(),
    content: text().notNull(),
    embedding: vector({dimensions:768}).notNull(),
    source: text(),
    chunkIndex: integer(),
})
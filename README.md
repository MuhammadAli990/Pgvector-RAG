# Simple RAG Pipeline

A lightweight TypeScript based RAG pipeline using Gemini and PostgreSQL (pgvector)


## Overview:

This project implements a basic Retrieval-Augmented Generation (RAG) pipeline that processes text files, converts them into embeddings, stores them in a vector database and retrieves the most relevant chunks to generate responses using a llm.

It is designed to be simple, modular, and easy to extend.


## Architecture:

<!-- Add Mermaid diagram here -->
```mermaid
flowchart
A[txt file ingest] --> B[load file]
B --> C[chunking fixed size overlap]
C --> D[generate embeddings]
D --> E[store in postgres]

F[ask api queryText] --> G[generate query embedding]
G --> H[cosine similarity search]
H --> I[top 3 chunks]
I --> J[build context]

J --> K[send query & context to llm]
F --> K
K --> L[gemini 2.5 flash]
L --> M[answer to user]
```


## Tech Stack:

* **Language**: TypeScript
* **Embeddings**: Gemini Embedding 001
* **LLM**: Gemini 2.5 Flash
* **Database**: PostgreSQL with pgvector extension
* **ORM**: Drizzle ORM
* **Backend**: Express.js
* **Infrastructure**: Docker + Docker Compose


## Features:

* Text-based document ingestion
* Fixed-size chunking with overlap
* Vector embedding storage using pgvector
* Cosine similarity based retrieval
* Top-K chunk selection (default: 3)
* API endpoint for querying (`/ask`)
* Structured api error handling with global handler


## Project Structure:

```
/scripts             # Ingestion and query scripts
/data                # Sample text files (.txt)
/src                 # Application source code
docker-compose.yml
.env
```


## Setup Instructions:

### 1. Clone the repository

```bash
git clone <repo-url>
cd <repo-name>
```


### 2. Setup environment variables

Create a `.env` file:

```
DATABASE_URL=
GEMINI_API_KEY=
```


### 3. Start PostgreSQL (Docker)

```bash
docker compose up
```


### 4. Install dependencies

```bash
npm install
```


### 5. Setup Database

```bash
npx drizzle-kit generate
npx drizzle-kit migrate
npx drizzle-kit studio
```

In Drizzle SQL console, run:

```sql
CREATE EXTENSION IF NOT EXISTS vector;
```


### 6. Run Ingestion

```bash
npm run ingest <path-to-txt-file>
```

This will:

* Read `.txt` files from `/data`
* Chunk content
* Generate embeddings
* Store in PostgreSQL


### 7. Start API Server

```bash
npm run api:start
```

---

### 8. Query the System

```
POST /ask
```


## Schema Design:

Embeddings are stored with:

* `embedding` (vector)
* `source` (file name)
* `chunkIndex`
* `content` (text chunk)


## Design Decisions:

* **Cosine Similarity over Euclidean Distance**
  Cosine similarity focuses on the *direction* of vectors rather than magnitude, making it more suitable for semantic matching where embeddings may not be normalized.

* **Fixed Chunking Strategy**
  Keeps the implementation simple and predictable while ensuring context continuity through overlap.

* **pgvector Usage**
  Enables efficient similarity search directly within PostgreSQL without needing an external vector database.



## Future Improvements:

* Add semantic chunking
* Implement hybrid search (keyword + vector)
* Introduce re-ranking of retrieved chunks
* Build a simple frontend UI
* Add streaming responses from LLM
* Support multiple file formats


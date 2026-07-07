# RAG Pipeline

## Goal

Use retrieval to ground output in curated design-system and delivery documentation.

## Pipeline steps

### 1. Document ingestion
Load source documents from a local content directory.

Examples:
- component docs
- accessibility rules
- content guidelines
- product patterns
- definition-of-done checklists
- example specs

### 2. Chunking
Split documents into retrieval-friendly chunks.

Guidelines:
- Keep chunks semantically coherent.
- Preserve section titles or metadata.
- Avoid chunks that are too tiny to be useful.

### 3. Embedding
Generate embeddings for each chunk and store them through a provider-agnostic interface.

### 4. Query construction
Build a retrieval query from:
- original feature request
- constraints
- clarification answers

### 5. Retrieval
Return the most relevant chunks with scores and metadata.

### 6. Prompt assembly
Build a generation prompt that includes:
- normalized request data
- clarifications
- retrieved context
- required output schema
- guardrails against unsupported claims

### 7. Generation
Generate a structured spec constrained to the target schema.

### 8. Rendering
Render generated sections separately from retrieved source evidence.

## Important design choices

- Retrieval should be inspectable in the UI.
- The user should be able to see why the app made a recommendation.
- Missing coverage should be visible rather than hidden.

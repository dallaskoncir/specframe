# Technical Architecture

## Recommended stack

- Next.js App Router
- TypeScript
- pnpm
- shadcn/ui
- Tailwind CSS
- Zod
- Lightweight persistence, either SQLite or local Postgres with Prisma
- A single LLM provider and a single embeddings provider for MVP
- A vector-backed retrieval layer, abstracted behind a simple service interface

## High-level layers

### UI layer
Handles pages, components, forms, state, feedback states, and output rendering.

### Application layer
Handles orchestration for intake, clarification, retrieval, generation, export, and history.

### AI layer
Contains prompt templates, output schemas, retrieval pipeline, and provider adapters.

### Data layer
Stores requests, clarifications, docs, chunks, retrieval metadata, and generated specs.

## Architectural principles

- Keep model/provider details isolated from page code.
- Treat prompt inputs and outputs as typed contracts.
- Keep retrieval and generation as separate steps.
- Design so mock mode can drive the UI before full AI integration is complete.
- Favor a clean service boundary over premature micro-packaging.

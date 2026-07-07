# CLAUDE.md

## Project

Specframe is a portfolio-quality MVP that converts a raw feature request into a structured, implementation-ready implementation brief grounded in design-system documentation, accessibility guidance, and product delivery rules.

This repo exists to demonstrate:
- Senior front-end engineering judgment
- Design-system fluency
- Practical AI product integration
- Strong UX for trustworthy, grounded AI output

This is not a generic chatbot project.

## Primary goal

Build a polished internal-tool style application where a PM, designer, or engineer can:
1. Submit a feature request
2. Answer clarifying questions
3. Review retrieved source material
4. Receive a structured implementation spec
5. Export the result

The quality bar is "believable product used by a real team," not "AI demo with fancy buzzwords."

## Product priorities

Prioritize in this order:
1. UX clarity
2. Trust and grounding
3. Front-end quality
4. Maintainable architecture
5. AI integration sophistication

If tradeoffs are needed, prefer a simpler AI workflow with a stronger interface over a more complex backend pipeline.

## Non-goals for MVP

Do not overbuild these in V1 unless explicitly asked:
- Multi-agent orchestration
- Role-based access control
- Enterprise auth
- Deep analytics
- Full external integrations such as Jira or Figma
- Complicated infrastructure abstractions
- Premature microservices or over-modularization

## Technical defaults

Unless instructed otherwise, prefer:
- Next.js App Router
- TypeScript
- pnpm
- Tailwind CSS
- shadcn/ui as the starting component foundation
- Zod for validation and structured schemas
- React Hook Form for forms
- Lightweight persistence
- Mock data first, real providers second

## Architecture guidance

Keep code understandable and demo-friendly.

Prefer the following separation:
- `app/` for routes and page composition
- `components/` for reusable UI building blocks
- `features/` for domain-specific UI and orchestration
- `lib/` for shared utilities
- `ai/` for prompts, schemas, provider adapters, and retrieval orchestration
- `content/knowledge-base/` for local source material

Avoid burying important business logic inside page files.

## UX guidance

The interface should feel like a real internal product.

### Important UX rules
- Do not make chat the main interaction pattern.
- Prefer structured forms and structured output sections.
- Visually distinguish retrieved evidence from generated recommendations.
- Show source grounding clearly.
- Make uncertainty visible.
- Include polished loading, empty, and error states.
- Make output easy to scan, edit, copy, and export.

### Design tone
- Clean
- Professional
- Calm
- Enterprise-adjacent but not sterile
- Strong information hierarchy
- Minimal visual noise

## AI and RAG guidance

RAG is used here to ground output in curated knowledge, not to make the system seem more advanced than it is.

### Retrieval rules
- Prefer a small, high-quality local knowledge base over broad or noisy sources.
- Retrieve only the most relevant chunks.
- Preserve metadata and section titles.
- Make retrieval results inspectable in the UI.

### Generation rules
- Output should be schema-constrained.
- Prefer structured sections over freeform prose.
- If context is insufficient, surface assumptions and open questions instead of pretending certainty.
- Never fabricate source grounding.

## Code generation behavior

When helping with implementation:
- Scaffold quickly, but keep structure clean.
- State assumptions when needed instead of blocking on open questions.
- Use mock data early to unblock UI work.
- Prefer incremental delivery over giant rewrites.
- Keep comments minimal and useful.
- Do not introduce unnecessary dependencies.
- Do not refactor unrelated files unless it materially improves the requested task.

## What good output looks like

Good output in this repo usually means:
- Clear route and component structure
- Typed data contracts
- Accessible form and panel patterns
- Thoughtful states and edge cases
- Readable internal-tool layouts
- Code that can be discussed in an interview without apology

## What bad output looks like

Avoid:
- Generic chatbot UIs
- Walls of AI-generated copy with no structure
- Fancy architecture with no user value
- Large untyped objects passed everywhere
- Provider-specific logic scattered across components
- Overly magical abstractions that hurt readability
- Placeholder design with no product thinking

## MVP screens

Build toward these first:
- Dashboard
- New spec intake flow
- Clarification flow
- Spec detail page
- Knowledge base view

## Suggested implementation order

1. App shell and route structure
2. Mock dashboard
3. New spec intake form
4. Mock spec detail page
5. Retrieved evidence panel
6. Clarification step
7. Local knowledge-base ingestion
8. Retrieval service abstraction
9. Real generation pipeline
10. Export and persistence polish

## Data contracts

The primary generated output should contain:
- Feature summary
- Assumptions
- Clarifying questions
- Recommended UI pattern
- Recommended components
- Interaction behavior
- States and edge cases
- Accessibility requirements
- Content and CMS considerations
- Acceptance criteria
- Open questions
- Source references

If a response shape is needed, use Zod schemas and derive types from them.

## Working style

Optimize for a senior engineer using AI for acceleration, not outsourcing judgment.

That means:
- Boilerplate can be generated quickly
- Architecture should remain deliberate
- Styling and UX quality matter
- Explanations should be concise and practical
- Prefer straightforward engineering language over corporate fluff

## When asked to build something

By default:
1. Briefly restate assumptions
2. Propose the smallest sensible implementation
3. Build it cleanly
4. Note any follow-up improvements separately

## When uncertain

If requirements are ambiguous:
- Make a reasonable assumption
- Document it briefly
- Move forward

Do not stall progress unless the ambiguity would materially break the implementation.

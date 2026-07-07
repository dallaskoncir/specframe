# Implementation Plan

## Phase 1: Foundation

- Initialize Next.js app with TypeScript and pnpm.
- Add Tailwind and shadcn/ui.
- Set up route skeletons.
- Define core types and Zod schemas.
- Create mock data and fake service responses.

## Phase 2: Intake and output shell

- Build dashboard.
- Build new spec intake form.
- Build generated spec page with mocked content.
- Add loading, empty, and error states.

## Phase 3: Knowledge and retrieval

- Add local knowledge-base content folder.
- Build ingestion utility.
- Implement chunking and retrieval abstraction.
- Show retrieved sources in UI.

## Phase 4: Clarification and generation

- Add clarifying question workflow.
- Add provider integration.
- Enforce structured generation with schema validation.
- Handle retries and invalid outputs.

## Phase 5: Export and polish

- Export to Markdown.
- Add history view.
- Improve UI polish and accessibility.
- Write README and architecture notes.

## Recommended order for actual coding

1. Layout and navigation
2. Mocked dashboard and new spec form
3. Mocked spec detail screen
4. Source evidence panel
5. Local content ingestion
6. Retrieval service
7. Clarification step
8. Real generation pipeline
9. Export and persistence

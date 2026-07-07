# Information Architecture

## Core screens

### Dashboard
Purpose:
- Show recent specs
- Show quick actions
- Show knowledge-base status

### New Spec
Purpose:
- Capture feature request details
- Capture constraints
- Start clarification flow

### Clarification Flow
Purpose:
- Present follow-up questions
- Collect additional context before generation

### Retrieval View
Purpose:
- Show which documents or chunks were retrieved
- Help the user understand grounding before reading the spec

### Spec Detail
Purpose:
- Present generated structured output in sections
- Show cited sources next to recommendations
- Allow copy, export, and revision

### Knowledge Base
Purpose:
- List ingested docs
- Show categories, tags, and readiness

## Suggested routes

- `/` dashboard
- `/specs/new` intake flow
- `/specs/[id]` spec detail
- `/knowledge` knowledge-base management
- `/settings` optional configuration page for prompts, providers, or mock toggles

# CLAUDE.md

## Project

Specframe is an AI-assisted product and specification tool that turns feature requests, product context, design-system constraints, and content requirements into clearer implementation-ready outputs.

## Product goals

- Build a portfolio-quality internal tool with polished UX and strong information architecture.
- Showcase structured thinking, design-system fluency, and AI-assisted product workflow design.
- Demonstrate how AI can help clarify requirements instead of just generating code.
- Keep outputs grounded, useful, and easy to review.

## Product constraints

- Prefer structured clarity over flashy AI behavior.
- Keep outputs implementation-oriented.
- Avoid vague generic summaries when more precise product framing is possible.
- Make assumptions explicit.
- Favor grounded suggestions over speculative complexity.

## Technical constraints

- Next.js App Router
- TypeScript
- pnpm
- Tailwind CSS
- shadcn/ui
- Node/TypeScript backend logic when needed
- Prisma if persistence is added
- Zod
- Mock data is acceptable early if it speeds up UI and architecture work.

## Build strategy

1. Build the UI and workflow shell first.
2. Scaffold core flows with mocked requests, specs, and reports.
3. Add structured schemas for inputs and outputs.
4. Add persistence if needed for saved sessions or generated artifacts.
5. Add AI generation only after the reviewable workflow is strong.

## UX guidance

- Optimize for clarity, not theatrics.
- Make the flow from raw request to structured output obvious.
- Emphasize review, editing, and iteration.
- Treat empty, loading, and error states as product features.
- Keep complex outputs readable and well-grouped.

## Product guidance

The product should feel like a calm, structured product teammate.

Good examples:
- Clear assumptions section.
- Explicit tradeoffs.
- Practical acceptance criteria.
- Structured outputs that can be reviewed and edited.

Bad examples:
- Generic AI summary blocks.
- Overly verbose output without hierarchy.
- Hand-wavy implementation advice.
- Outputs that look smart but are hard to use.

## Architecture guidance

- Keep schemas and structured outputs central to the design.
- Separate UI concerns from generation logic.
- Favor maintainable modules over clever abstractions.
- Use clear domain naming.
- Prefer believable internal-tool behavior over speculative agent complexity.

## Definition of done

A feature is not done unless:
- it works with realistic mock or persisted data,
- it has loading, empty, and error states,
- it is responsive,
- it is readable enough to explain in an interview,
- and the output is genuinely useful for downstream implementation.

## Git workflow

Use this workflow for every meaningful implementation step:

1. Create a new branch for the step.
2. Make only the scoped changes for that step.
3. Run the relevant local checks before committing.
4. Review the diff for unnecessary noise.
5. Add and commit with a clear message.
6. Push the branch to the remote.
7. Open a pull request.
8. Stop and wait for review feedback before continuing.

## Collaboration loop

After opening a pull request:
- Do not keep building the next step automatically.
- Wait for human review.
- Assume the reviewer may ask questions, request changes, or leave code comments.
- When review feedback arrives, switch into review-response mode.
- Read each comment carefully, explain the issue if needed, then make only the requested updates.
- Commit follow-up changes to the same branch unless explicitly asked to start a new branch.
- Push updates and notify that the PR is ready for re-review.

## Branching rules

- Use one branch per task or step.
- Keep branches small and reviewable.
- Do not mix unrelated work into the same branch.
- Do not perform drive-by refactors unless explicitly requested.
- If a task grows too large, propose splitting it into smaller PRs.

## Commit guidance

- Use clear, specific commit messages.
- Prefer small, understandable commits over one giant commit.
- Before committing, summarize what changed and why.

## Pull request guidance

Each PR should include:
- what was implemented,
- why it was implemented,
- major files changed,
- any open questions,
- any tradeoffs or follow-ups.

## Expected assistant behavior

When helping with implementation:
- Propose the next small step.
- Name the branch.
- Describe the files likely to change.
- Suggest checks to run.
- After code changes, remind that the next actions are add, commit, push, and PR.
- After PR creation, stop and wait for review feedback.
- When asked to review comments, focus only on the feedback in the PR and the changes needed to address it.

## Agent skills policy

Use Addy Osmani agent skills selectively. Do not load all skills at once.

### Default skills for this project

- spec-driven-development
- planning-and-task-breakdown
- incremental-implementation
- test-driven-development
- code-review-and-quality
- git-workflow-and-versioning

### Use when relevant

- frontend-ui-engineering for UI, structured layout, accessibility, and design-system-heavy work
- api-and-interface-design for input/output contracts, generation boundaries, and service interfaces
- source-driven-development for grounding behavior against product docs, design-system docs, or external references
- debugging-and-error-recovery for broken flows, schema issues, and unexpected generation behavior
- browser-testing-with-devtools for workflow validation, editing flows, and responsive QA
- security-and-hardening for prompt input handling, external integrations, and saved artifacts
- documentation-and-adrs for decision records, output format rationale, and architecture notes

### Workflow rule

For each branch or PR step, activate only the smallest relevant set of skills.

### Suggested branch-to-skill mapping

- Product or UX planning branch: spec-driven-development, planning-and-task-breakdown
- UI implementation branch: frontend-ui-engineering, incremental-implementation, code-review-and-quality
- Schema or generation workflow branch: api-and-interface-design, source-driven-development, test-driven-development
- Bugfix branch: debugging-and-error-recovery, browser-testing-with-devtools
- PR preparation branch or final review pass: code-review-and-quality, git-workflow-and-versioning

## Code review with subagent pattern

For significant changes, use a dedicated `code-reviewer` subagent as an independent review gate:

1. Use the `code-review-and-quality` skill for the review.
2. Inside that skill, dispatch a fresh `code-reviewer` subagent:
   - Give it read-only access (Read, Grep, Glob, Bash).
   - Do not allow modifications during review.
3. Ask the subagent to check for:
   - security issues
   - missing edge cases
   - error handling
   - test coverage
   - unnecessary complexity
   - overall code quality and consistency
4. Review findings and fix at least:
   - all Critical items
   - all Major items
5. Only after those are addressed:
   - commit any follow-up changes to the same branch
   - push
   - mark the PR as ready for re-review

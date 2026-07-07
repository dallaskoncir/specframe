# Suggested Zod Schemas

## Intake schema

```ts
import { z } from "zod";

export const specRequestSchema = z.object({
  title: z.string().min(3),
  problemStatement: z.string().min(20),
  targetUser: z.string().min(2),
  platform: z.enum(["web", "mobile-web", "admin", "dashboard", "unknown"]),
  constraints: z.array(z.string()).default([]),
});
```

## Clarification schema

```ts
export const clarificationQuestionSchema = z.object({
  id: z.string(),
  question: z.string().min(5),
  reason: z.string().min(5),
  order: z.number().int().nonnegative(),
});

export const clarificationAnswerSchema = z.object({
  questionId: z.string(),
  answer: z.string().min(1),
});
```

## Retrieval schema

```ts
export const retrievalResultSchema = z.object({
  documentId: z.string(),
  chunkId: z.string(),
  title: z.string(),
  excerpt: z.string(),
  score: z.number(),
});
```

## Generated spec schema

```ts
export const generatedSpecSchema = z.object({
  featureSummary: z.string(),
  assumptions: z.array(z.string()),
  recommendedUiPattern: z.string(),
  recommendedComponents: z.array(z.string()),
  interactionBehavior: z.array(z.string()),
  statesAndEdgeCases: z.array(z.string()),
  accessibilityRequirements: z.array(z.string()),
  contentConsiderations: z.array(z.string()),
  acceptanceCriteria: z.array(z.string()),
  openQuestions: z.array(z.string()),
  sourceRefs: z.array(
    z.object({
      documentId: z.string(),
      title: z.string(),
      chunkId: z.string(),
    })
  ),
});
```

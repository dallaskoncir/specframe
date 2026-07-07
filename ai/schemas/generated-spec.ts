import { z } from "zod";

export const sourceRefSchema = z.object({
  documentId: z.string(),
  chunkId: z.string(),
  title: z.string(),
});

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
  sourceRefs: z.array(sourceRefSchema),
});

export const specRecordSchema = generatedSpecSchema.extend({
  id: z.string(),
  specRequestId: z.string(),
  createdAt: z.string(),
});

export type SourceRef = z.infer<typeof sourceRefSchema>;
export type GeneratedSpec = z.infer<typeof generatedSpecSchema>;
export type SpecRecord = z.infer<typeof specRecordSchema>;
